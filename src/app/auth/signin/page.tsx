// src/app/auth/signin/page.tsx
"use client";

import React, { useState } from 'react';
import { TextField, Button, Alert } from '@mui/material';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function CustomSignInPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // เก็บค่า input
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');


  const callbackUrl = searchParams.get('callbackUrl') || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');


    const res = await signIn('credentials', {
      redirect: false, 
      email: email,
      password: password,
      callbackUrl: callbackUrl,
    });

    setLoading(false);

    if (res?.error) {
      
      setErrorMessage('Invalid email or password. Please try again.');
    } else if (res?.ok) {
   
      router.push(callbackUrl);
      router.refresh(); 
    }
  };

  return (

    <main className="min-h-screen bg-[#FDFBFB] pt-28 pb-10 px-10 flex flex-col items-center">
      

      <h1 className="text-3xl font-bold text-[#704F54] font-serif mb-8">Sign In</h1>
      

      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-8 rounded-lg shadow-md space-y-6">
 
        {errorMessage && (
          <Alert severity="error" className="mb-4">{errorMessage}</Alert>
        )}

        <TextField 
          variant="standard" 
          name="email" 
          label="Email Address" 
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          fullWidth 
          required
        />

        <TextField 
          variant="standard" 
          name="password" 
          label="Password" 
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth 
          required
        />


        <Button 
          variant="contained" 
          type="submit"
          disabled={loading}
          className="bg-[#704F54] hover:bg-[#5a3f43] text-white w-full mt-6 py-2.5 normal-case"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </Button>

      </form>
    </main>
  );
}