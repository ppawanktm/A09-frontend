// @ts-ignore
if (typeof fetch === 'undefined') {
  // @ts-ignore
  global.fetch = require('node-fetch');
}

export default async function getVenues() {
    
    const response = await fetch('https://a08-venue-explorer-backend-3.vercel.app/api/v1/venues');
    
    if (!response.ok) {
        throw new Error("Failed to fetch venues");
    }
    
    return await response.json();
}