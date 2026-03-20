import React from 'react';
import TopMenuItem from './TopMenuItem';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/authOptions';

export default async function TopMenu() {
  const session = await getServerSession(authOptions);

  return (
    <div className="h-16 bg-[#F3EFE0] fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 shadow-md">
      
      {session ? (
        <TopMenuItem title="Sign-Out" pageRef="/api/auth/signout" />
      ) : (
        <TopMenuItem title="Sign-In" pageRef="/api/auth/signin" />
      )}
      

     <div className="flex items-center space-x-6">
        <TopMenuItem title="Booking" pageRef="/booking" />
        <img 
          src="/img/logo.png" 
          className="h-10 w-auto object-contain" 
          alt="logo" 
        />
      </div>
    </div>
  );
}