import { setCookie } from "cookies-next";
import { getCookie } from "./common";

// utils/getDeviceFromHeaders.ts
export const getDeviceFromHeaders = (headers: Record<string, any>) => {
    const cookies = headers.cookie || '';
    const deviceCookie = cookies.match(/device=(\w+)/)?.[1];
    return deviceCookie == 'mobile';
};
export const getPincodeFromHeaders = (headers: Record<string, any>) => {
    try {
        const cookies = headers?.cookie || '';
        const pincode = cookies.match(/pincode=([^;]+)/)?.[1]; // safer regex: captures till ;
        return pincode || null;
    } catch (err) {
        console.error('Error parsing pincode from headers:', err);
        return null;
    }
};

export const getCityFromHeaders = (headers: Record<string, any>) => {
    try {
        const cookies = headers?.cookie || '';
        const city = cookies.match(/city=([^;]+)/)?.[1];
        return city || null;
    } catch (err) {
        console.error('Error parsing city from headers:', err);
        return null;
    }
};

export const isMobileCookie = () => {
    const cookies = getCookie('device');
    const deviceCookie = cookies == 'mobile';
    return deviceCookie;
};

interface LocationData {
    city?: string;
    postal?: string;
    region?: string;
    country?: string;
    [key: string]: any;
}

export const getUserLocation = async (): Promise<LocationData | null> => {
    try {
        const cookieCity = getCookie('city');
        const cookiePincode = getCookie('pincode');

        if (cookieCity && cookiePincode) {
            return null;
        }

        let ipAddress = getCookie('remoteIp');
        if (ipAddress === '::1' || ipAddress === '127.0.0.1') {
            ipAddress = '103.180.255.2';
        }

        if (!ipAddress || typeof ipAddress !== 'string') {
            console.warn('IP address cookie not found.');
            return null;
        }

        const GEO_API_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}/getLocationFromIp?ipAddress=${ipAddress}`;

        const res = await fetch(GEO_API_URL);

        if (!res.ok) {
            console.error("Geo API failed:", res.statusText);
            return null;
        }

        const data: LocationData = await res.json();

        if (data?.city) {
            setCookie('locationInfo', JSON.stringify(data));
            if (data.city) setCookie('city', data.city);
            if (data.postal) setCookie('pincode', data.postal);
            if (data.region) setCookie('state', data.region);
        }

        return data;
    } catch (err) {
        console.error("Error fetching user location:", err);
        return null;
    }
};