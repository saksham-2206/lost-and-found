import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import NavbarClient from './NavbarClient';

export default async function Navbar() {
  const userId = cookies().get('userId')?.value;
  let user = null;
  let isAdmin = false;

  if (userId) {
    user = await prisma.user.findUnique({ where: { id: userId } });
    isAdmin = user?.email === 'admin@vitbhopal.ac.in';
  }

  return (
    <NavbarClient 
      isLoggedIn={!!userId} 
      isAdmin={isAdmin} 
      userName={user?.name || null} 
    />
  );
}
