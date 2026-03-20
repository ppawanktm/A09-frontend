import React from 'react';
import { TextField, Select, MenuItem, Button } from '@mui/material';
import DateReserve from '../../components/DateReserve';
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import getUserProfile from "@/libs/getUserProfile";

export default async function Booking() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user.token) {
    return (
      <main className="min-h-screen bg-[#FDFBFB] pt-28 pb-10 px-10 flex flex-col items-center">
        <h1 className="text-3xl font-bold text-[#704F54] font-serif mb-8">Venue Booking</h1>
        <div className="text-xl text-red-500 font-bold p-10 bg-white rounded-lg shadow-md border border-red-100">
          Please Sign-In to Book a Venue
        </div>
      </main>
    );
  }

  const profile = await getUserProfile(session.user.token);

  return (
    <main className="min-h-screen bg-[#FDFBFB] pt-28 pb-10 px-10 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-[#704F54] font-serif mb-8">Venue Booking</h1>
      
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md space-y-6">
        
        <div className="bg-[#fcfaf5] p-5 rounded-md border border-[#e2dfd3] text-sm text-gray-700 mb-6">
          <h2 className="font-bold text-lg mb-3 text-[#704F54] border-b border-[#e2dfd3] pb-2">User Profile</h2>
          <div className="space-y-1">
            <p><span className="font-semibold w-24 inline-block">Name:</span> {profile.data.name}</p>
            <p><span className="font-semibold w-24 inline-block">Email:</span> {profile.data.email}</p>
            <p><span className="font-semibold w-24 inline-block">Tel:</span> {profile.data.telephone}</p>
            <p><span className="font-semibold w-24 inline-block">Member Since:</span> {new Date(profile.data.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <TextField 
          variant="standard" 
          name="Name-Lastname" 
          label="Name-Lastname" 
          fullWidth 
        />

        <TextField 
          variant="standard" 
          name="Contact-Number" 
          label="Contact-Number" 
          fullWidth 
        />

        <Select 
          variant="standard" 
          id="venue" 
          name="venue"
          defaultValue="Bloom"
          fullWidth
        >
          <MenuItem value="Bloom">The Bloom Pavilion</MenuItem>
          <MenuItem value="Spark">Spark Space</MenuItem>
          <MenuItem value="GrandTable">The Grand Table</MenuItem>
        </Select>

        <div className="pt-2">
          <DateReserve />
        </div>

        <Button 
          variant="contained" 
          name="Book Venue"
          className="bg-[#704F54] hover:bg-[#5a3f43] text-white w-full mt-4"
        >
          Book Venue
        </Button>

      </div>
    </main>
  );
}