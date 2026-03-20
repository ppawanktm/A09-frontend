import Link from 'next/link';
import Card from './Card';
import { VenueItem, VenueJson } from '../../interface'; 

export default async function VenueCatalog({ venuesJson }: { venuesJson: Promise<VenueJson> }) {
  const venueJsonReady = await venuesJson;
  
  return (
    <div className="flex flex-wrap justify-center gap-10 p-10">
      {venueJsonReady.data.map((venueItem: VenueItem | any) => {
        const venueId = venueItem.id || venueItem._id;

        
        let localSrc = "";
        if (venueItem.name === "The Bloom Pavilion") localSrc = "/img/bloom.jpg";
        else if (venueItem.name === "Spark Space") localSrc = "/img/sparkspace.jpg";
        else if (venueItem.name === "The Grand Table") localSrc = "/img/grandtable.jpg";
        else localSrc = venueItem.picture; 

        return (
            <Link key={venueId} href={`/venue/${venueId}`} className="no-underline text-black">
              <Card 
                  venueName={venueItem.name} 
                  imgSrc={localSrc} 
              />
            </Link>
        );
      })}
    </div>
  );
}