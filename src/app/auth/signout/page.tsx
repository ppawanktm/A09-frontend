// src/app/auth/signout/page.tsx
"use client";

import React, { useState } from 'react';
import { Button } from '@mui/material';
import { signOut } from 'next-auth/react';

export default function CustomSignOutPage() {
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    setLoading(true);
   
    await signOut({ callbackUrl: '/' });
  };

  return (

    <main className="min-h-screen bg-[#FDFBFB] pt-28 pb-10 px-10 flex flex-col items-center">
      

      <h1 className="text-3xl font-bold text-[#704F54] font-serif mb-8">Sign Out</h1>

      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md text-center">
        <p className="text-lg text-gray-700 mb-8 font-medium">Are you sure you want to sign out from Bloom Pavilion?</p>
        
       
        <Button 
          variant="contained" 
          onClick={handleSignOut}
          disabled={loading}
          className="bg-[#704F54] hover:bg-[#5a3f43] text-white w-full py-2.5 normal-case"
        >
          {loading ? 'Signing out...' : 'Yes, Sign Out'}
        </Button>
      </div>
    </main>
  );
}