'use server';

import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { sendOtpEmail } from '@/lib/email';

export async function login(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  
  if (!email || !password) return { error: 'Missing fields' };
  
  const user = await prisma.user.findUnique({ where: { email } });
  
  if (!user || user.password !== password) {
    return { error: 'Invalid credentials' };
  }
  
  cookies().set('userId', user.id, { httpOnly: true, path: '/' });
  redirect('/browse');
}

export async function register(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const name = formData.get('name') as string;
  const phone = formData.get('phone') as string | null;
  
  if (!email || !password || !name) return { error: 'Missing fields' };
  
  // Enforce VIT Bhopal email domain (Keeping this for security)
  if (!email.endsWith('@vitbhopal.ac.in')) {
    return { error: 'Only VIT Bhopal email addresses (@vitbhopal.ac.in) are allowed.' };
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) return { error: 'User already exists' };
  
  try {
    const user = await prisma.user.create({
      data: { 
        email, 
        password, 
        name,
        phone,
        isVerified: true // Auto-verify for now
      }
    });
    
    cookies().set('userId', user.id, { httpOnly: true, path: '/' });
    redirect('/browse');
  } catch (error: any) {
    if (error.message === 'NEXT_REDIRECT') throw error;
    return { error: 'Something went wrong. Please try again.' };
  }
}


export async function verifyOtp(formData: FormData) {
  const email = cookies().get('verifyEmail')?.value;
  const otp = formData.get('otp') as string;

  if (!email || !otp) return { error: 'Verification expired. Please try again.' };

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return { error: 'User not found.' };

  if (user.otp !== otp) return { error: 'Invalid verification code.' };
  if (user.otpExpiry && new Date() > user.otpExpiry) return { error: 'Verification code has expired.' };

  await prisma.user.update({
    where: { email },
    data: { 
      isVerified: true,
      otp: null,
      otpExpiry: null
    }
  });

  cookies().delete('verifyEmail');
  cookies().set('userId', user.id, { httpOnly: true, path: '/' });
  redirect('/browse');
}

export async function resendOtp() {
  const email = cookies().get('verifyEmail')?.value;
  if (!email) return { error: 'No email found to resend OTP.' };

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

  await prisma.user.update({
    where: { email },
    data: { otp, otpExpiry }
  });

  await sendOtpEmail(email, otp);
  return { success: 'New code sent to your email.' };
}

export async function logout() {
  cookies().delete('userId');
  redirect('/');
}

