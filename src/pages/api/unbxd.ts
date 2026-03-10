// pages/api/unbxd.ts
import type { NextApiRequest, NextApiResponse } from 'next';

const BASE_URL = 'https://recommendations.unbxd.io/v3.0/96c8ba8dd5ccd3e38fd603caf1d68047/ss-unbxd-aapac-woodenstreet-prod62311738059313/recommendation';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const {
            pageType,
            uid = '',
            id,
            brand,
            catlevel1Name,
            catlevel2Name,
            catlevel3Name,
            catlevel4Name,
        } = req.query;

        if (!pageType) {
            return res.status(400).json({ error: 'Missing pageType' });
        }

        const url = new URL(BASE_URL);
        url.searchParams.append('pageType', pageType as string);

        if (Array.isArray(id)) {
            id.forEach((pid) => url.searchParams.append('id', pid));
        } else if (id) {
            url.searchParams.append('id', id as string);
        }

        if (uid) url.searchParams.append('uid', uid as string);

        if (pageType === 'CATEGORY') {
            if (catlevel1Name) url.searchParams.append('catlevel1Name', decodeURIComponent(catlevel1Name as string));
            if (catlevel2Name) url.searchParams.append('catlevel2Name', decodeURIComponent(catlevel2Name as string));
            if (catlevel3Name) url.searchParams.append('catlevel3Name', decodeURIComponent(catlevel3Name as string));
            if (catlevel4Name) url.searchParams.append('catlevel4Name', decodeURIComponent(catlevel4Name as string));
        }


        if (pageType === 'BRAND' && brand) {
            url.searchParams.append('brand', brand as string);
        }

        const response = await fetch(url.toString());
        const data = await response.json();

        return res.status(200).json(data);
    } catch (error: any) {
        console.error('UNBXD API ERROR:', error.message);
        return res.status(500).json({ error: 'Internal server error' });
    }
}