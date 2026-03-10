// src/utils/leadUtils.ts
import { getCookie } from 'cookies-next';
import store from '@/store';
import { getUserLocation } from './getDeviceFromHeaders';

export const prepareLeadPost = async (params: any) => {
    const post = { ...params };
    await getUserLocation();
    // Token logic
    const token = !getCookie('woodenstreetUserAuthToken');
    if (token) post.token = token;

    // Device type
    const isMobile = store.getState()?.crm?.isMobile;
    post.deviceType = isMobile ? 'mobile' : 'desktop';

    // Page source
    if (typeof window !== 'undefined') {
        const path = window.location.href.split('http') ?? ' ';
        post.pageSource = 'http' + path[path.length - 1];
    }

    // City fallback
    if (!post.city) {
        const cityCookie = getCookie('city');
        if (cityCookie) post.city = cityCookie;
    }

    // City fallback
    if (!post.pincode) {
        const pincodeCookie = getCookie('pincode');
        if (pincodeCookie) post.pincode = pincodeCookie;
    }

     if (!post.state) {
        const stateCookie = getCookie('state');
        if (stateCookie) post.state = stateCookie;
    }
    return { post, token };
};
