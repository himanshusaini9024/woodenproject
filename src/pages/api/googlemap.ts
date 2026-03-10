// // pages/api/woodenStreetData.ts

// import type { NextApiRequest, NextApiResponse } from 'next';

// export default async function handler(
//   req: NextApiRequest,
//   res: NextApiResponse
// ) {
//   try {
//     // const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;

//     // Making the request to the WoodenStreet API
//     const response = await fetch(
//       'http://testing.woodenstreet.com/index.php?route=checkout/cart/getplace&key=313001%20chetan'
//     );

//     // Check if the response is OK
//     if (!response.ok) {
//       throw new Error('Failed to fetch data from WoodenStreet API');
//     }

//     // Parse the JSON data from the response
//     const data = await response.json();

//     // Return the data to the frontend
//     res.status(200).json(data);
//   } catch (error) {
//     // Return error if the request fails
//     res
//       .status(500)
//       .json({ message: 'Error fetching data', error: error.message });
//   }
// }

import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    // Extract pincode and query from the query parameters
    const { pincode, query } = req.query;

    if (!pincode || !query) {
      return res
        .status(400)
        .json({ message: 'Pincode and query are required' });
    }
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;

    const input = `${pincode} ${query}`;

    const apiUrl = `https://maps.googleapis.com/maps/api/place/autocomplete/json?key=${apiKey}&input=${encodeURIComponent(input)}`;

    // Make the request to the WoodenStreet API
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error('Failed to fetch data from WoodenStreet API');
    }

    // Parse the JSON data from the response
    const data = await response.json();

    // Return the data to the frontend
    res.status(200).json(data);
  } catch (error) {
    // Return error if the request fails
    res
      .status(500)
      .json({ message: 'Error fetching data', error: error.message });
  }
}
