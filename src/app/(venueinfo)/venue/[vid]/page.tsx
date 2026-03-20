import getVenue from '@/libs/getVenue';

export default async function VenueDetailPage({ params }: { params: Promise<{ vid: string }> }) {
    const { vid } = await params;
    
    const venueDetail = await getVenue(vid);
    const venue = venueDetail.data;

    let localSrc = "";
    if (venue.name === "The Bloom Pavilion") localSrc = "/img/bloom.jpg";
    else if (venue.name === "Spark Space") localSrc = "/img/sparkspace.jpg";
    else if (venue.name === "The Grand Table") localSrc = "/img/grandtable.jpg";
    else localSrc = venue.picture; 

    return (
        <main className="p-20 flex flex-col items-center">
            <h1 className="text-4xl font-bold mb-6 text-center">{venue.name}</h1>
            <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                <img 
                    src={localSrc} 
                    alt={venue.name} 
                    className="w-full md:w-[400px] h-[300px] object-cover rounded-xl shadow-lg" 
                />
                <div className="text-lg text-gray-700 bg-white p-6 rounded-lg shadow-md w-full md:w-[400px]">
                    <p><strong>Name:</strong> {venue.name}</p>
                    <p><strong>Address:</strong> {venue.address}</p>
                    <p><strong>District:</strong> {venue.district}</p>
                    <p><strong>Province:</strong> {venue.province}</p>
                    <p><strong>Postal Code:</strong> {venue.postalcode}</p>
                    <p><strong>Tel:</strong> {venue.tel}</p>
                    <p><strong>Daily Rate:</strong> {venue.dailyrate.toLocaleString()} THB</p>
                </div>
            </div>
        </main>
    );
}