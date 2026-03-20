import getVenues from '@/libs/getVenues';
import VenueCatalog from '@/components/VenueCatalog';
import { Suspense } from 'react';

export default function VenuePage() {
   
    const venues = getVenues();

    return (
        <main className="text-center p-5">
            <h1 className="text-3xl font-bold mb-4">Select your venue</h1>
            <Suspense fallback={<p>Loading venues...</p>}>
                <VenueCatalog venuesJson={venues} />
            </Suspense>
        </main>
    );
}