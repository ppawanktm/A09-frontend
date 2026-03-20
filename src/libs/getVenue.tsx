// @ts-ignore
if (typeof fetch === 'undefined') {
  // @ts-ignore
  global.fetch = require('node-fetch');
}

export default async function getVenue(id: string) {
    const response = await fetch(`https://a08-venue-explorer-backend-3.vercel.app/api/v1/venues/${id}`);
    
    if (!response.ok) {
        
        throw new Error(`Failed to fetch venue! สาเหตุ: ID=[${id}], HTTP Status=[${response.status}]`);
    }
    
    return await response.json();
}