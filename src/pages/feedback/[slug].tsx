import React from 'react';
import { useRouter } from 'next/router';
import dynamic from 'next/dynamic';
import HocHead from '@/components/HOC/HocHead';

const MarketPlace = dynamic(() => import('@/components/feedback/MarketPlace'));
const NpsDelivery = dynamic(() => import('@/components/feedback/NpsDelivery'));

import { ReactElement } from 'react';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';


const FeedbackSlugPage: NextPageWithLayout = () => {
  const router = useRouter();
  const { slug } = router.query;

  if (!slug) return null;

  // Ensure slug is a string
  const slugValue = Array.isArray(slug) ? slug[0] : slug;

  let Content: React.ReactNode = null;
  let metaTitle = 'Feedback | Wooden Street';
  let metaDescription = 'Share your valuable feedback with Wooden Street.';

  switch (slugValue) {
    case 'marketplace':
      Content = <MarketPlace />;
      metaTitle = 'Marketplace Feedback | Wooden Street';
      metaDescription =
        'Tell us about your marketplace experience with Wooden Street. Your feedback helps us improve our services.';
      break;

    case 'nps-delivery':
      Content = <NpsDelivery />;
      metaTitle = 'NPS Delivery Feedback | Wooden Street';
      metaDescription =
        'Share your delivery experience with Wooden Street. Your feedback ensures we deliver better every time.';
      break;

    default:
      Content = <div>404 — Feedback page not found</div>;
      metaTitle = 'Page Not Found | Wooden Street';
      metaDescription = 'The page you are looking for does not exist.';
  }

  const hocHeadData = {
    meta: {
      title: metaTitle,
      description: metaDescription,
    },
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      {Content}
    </>
  );
};

FeedbackSlugPage.getLayout = function getLayout(page: ReactElement) {
  return page;
};

export default FeedbackSlugPage;
