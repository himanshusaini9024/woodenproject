// lib/fetchUnbxd.ts
import { getCookie } from 'cookies-next';

type PageType = 'HOME' | 'CATEGORY' | 'PRODUCT' | 'CART' | 'BRAND';

interface FetchUnbxdOptions {
    pageType: PageType;
    id?: string[]; // for PRODUCT or CART
    brand?: string;
    categoryLevels?: {
        catlevel1Name?: string;
        catlevel2Name?: string;
        catlevel3Name?: string;
        catlevel4Name?: string;
    };
}

export const fetchUnbxd = async ({ pageType, id, brand, categoryLevels }: FetchUnbxdOptions) => {
    const uid = getCookie('unbxd.userId') || '';

    const params = new URLSearchParams({ pageType, uid: String(uid) });

    if (id?.length) {
        id.forEach((pid) => params.append('id', pid));
    }

    if (brand) {
        params.append('brand', brand);
    }

    if (categoryLevels) {
        Object.entries(categoryLevels).forEach(([key, value]) => {
            if (value) params.append(key, value);
        });
    }

    const res = await fetch(`/api/unbxd?${params.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch Unbxd data');
    return res.json();
};