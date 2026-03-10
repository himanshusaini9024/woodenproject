// pages/api/review-summary.ts

import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Only POST requests allowed' });
  }

  // const productName =
  //   req.body.productName || 'WoodenStreet Adolph Bed Without Storage';
  // const userMessage = req.body.message;

  // Temporary static reviews — you can replace this with web scraping or real data
  const reviews = `
    "The finish is perfect and exactly as shown on the website." - Ramesh K.
    "Very sturdy bed and beautiful honey finish. Loved it!" - Priya M.
    "Easy to assemble and looks premium in my bedroom." - Neha D.
  `;

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4', // or 'gpt-3.5-turbo' if quota is an issue
        messages: [
          {
            role: 'system',
            content:
              "You are a helpful assistant that specializes in providing detailed information about products from Wooden Street, a popular furniture store. You should be able to answer questions about product features, quality, materials, dimensions, delivery options, return policies, and availability. Be specific and concise, and if you're unsure about a particular product, suggest that the customer contact support or visit the website for more details.",
          },

          {
            role: 'user',
            content: reviews,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const summary = response.data.choices[0].message.content;
    res.status(200).json({ summary });
  } catch (err: any) {
    res
      .status(500)
      .json({ error: err?.response?.data || 'Something went wrong' });
  }
}
