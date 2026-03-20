import Banner from "@/components/Banner";
import VenueCatalog from "@/components/VenueCatalog"; 
import getVenues from "@/libs/getVenues"; 
import { Suspense } from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import getUserProfile from "@/libs/getUserProfile";

export default async function Home() {
  const venues = getVenues();
  

  const session = await getServerSession(authOptions);
  let profile = null;

  if (session && session.user.token) {
    try {
      profile = await getUserProfile(session.user.token);
    } catch (error) {
      console.log("Error fetching profile: ", error);
    }
  }

  return (
    <main className="min-h-screen bg-[#FDFBFB] pb-16 pt-16">
      {profile && profile.data ? (
        <div className="bg-[#e2dfd3] py-3 text-center text-gray-800 text-lg font-semibold shadow-sm">
          Welcome, {profile.data.name}!
        </div>
      ) : null}

      <Banner />
      
      <div className="max-w-7xl mx-auto px-6 mt-10">
        <Suspense fallback={<p className="text-center">Loading venues...</p>}>
          <VenueCatalog venuesJson={venues} />
        </Suspense>
      </div>
    </main>
  );
}