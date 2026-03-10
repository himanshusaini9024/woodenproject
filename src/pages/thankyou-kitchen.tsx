
import PopularCategory from '@/components/category/mobile/popular-category';
import HocHead from '@/components/HOC/HocHead';
import ThankyouKitchen from "@/components/thankyou-kitchen";
import TopPicks from '@/components/top-picks';
import Layout from '@/layout/Layout';
import { useMediaQuery } from '@react-hook/media-query';
import { ReactElement, useEffect } from 'react';

const ThankYouPage = () => {
    const isMobile = useMediaQuery('(max-width: 768px)');
    const hocHeadData = {
        meta: {
            title: 'Thank You Kitchen | Wooden Street',
            description: 'Thank you Kitchen for your action! We have received your submission and will get back to you shortly.',
        },
    };

      useEffect(() => {
        if (typeof window === 'undefined') return;
    
        if (typeof window.fbq === 'function') {
          window.fbq('track', 'PageView');
        }
    
        if (Array.isArray(window.dataLayer)) {
          window.dataLayer.push({
            event: 'pageview',
            page: `${process.env.NEXT_PUBLIC_BASE_URL}/thank-you-kitchen`,
        });
        }
      }, []);
    return (
        <>
            <HocHead seo={hocHeadData} />
            <ThankyouKitchen />
            {isMobile ? <PopularCategory /> : <TopPicks />}
        </>
    );
};



ThankYouPage.getLayout = function getLayout(page: ReactElement) {
    return <Layout>{page}</Layout>;
};

export default ThankYouPage;