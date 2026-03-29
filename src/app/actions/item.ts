'use server';

import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { writeFile, unlink } from 'fs/promises';
import { join } from 'path';

export async function createItem(formData: FormData) {
  const userId = cookies().get('userId')?.value;
  if (!userId) return { error: 'You must be logged in to report an item.' };

  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const category = formData.get('category') as string;
  const status = formData.get('status') as string;
  const location = formData.get('location') as string;
  const lat = parseFloat(formData.get('lat') as string) || null;
  const lng = parseFloat(formData.get('lng') as string) || null;
  const image = formData.get('image') as File | null;

  if (!title || !description || !category || !status || !location) {
    return { error: 'All primary fields are required.' };
  }

  let imageUrl = null;

  if (image && image.size > 0) {
    const MAX_SIZE = 10 * 1024 * 1024; // 10MB limit
    if (image.size > MAX_SIZE) {
      return { error: 'Image file size exceeds the 10MB limit.' };
    }

    try {
      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Create a unique filename specifically for this image
      const uniqueFilename = `${Date.now()}-${image.name.replace(/[^a-zA-Z0-9.]/g, '')}`;
      const uploadPath = join(process.cwd(), 'public/uploads', uniqueFilename);
      
      await writeFile(uploadPath, buffer);
      
      // Save the relative public path exactly as the Next.js `<img>` tag expects
      imageUrl = `/uploads/${uniqueFilename}`;
    } catch (e) {
      console.error('Error saving image file:', e);
      return { error: 'An error occurred while uploading the image.' };
    }
  }

  await prisma.item.create({
    data: {
      title,
      description,
      category,
      status, 
      location,
      lat,
      lng,
      imageUrl, // This aligns with our Prisma schema!
      userId
    }
  });

  revalidatePath('/browse');
  revalidatePath('/profile');
  revalidatePath('/admin');
  redirect('/browse');
}

export async function deleteItem(itemId: string) {
  const userId = cookies().get('userId')?.value;
  if (!userId) return { error: 'Unauthorized.' };

  const user = await prisma.user.findUnique({ where: { id: userId } });
  const item = await prisma.item.findUnique({ where: { id: itemId } });
  
  const isAdmin = user?.email === 'admin@vitbhopal.ac.in';
  
  if (!item || (item.userId !== userId && !isAdmin)) return { error: 'Unauthorized delete attempt.' };

  // If there is a local image, delete it from disk
  if (item.imageUrl) {
    try {
      const filePath = join(process.cwd(), 'public', item.imageUrl);
      await unlink(filePath);
    } catch (e) {
      console.error('Error deleting image file during item deletion:', e);
    }
  }

  await prisma.item.delete({ where: { id: itemId } });
  
  // Refresh the data on all relevant pages without manual redirects
  revalidatePath('/browse');
  revalidatePath('/profile');
  revalidatePath('/admin');
}


