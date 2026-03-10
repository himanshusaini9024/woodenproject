import React, { ReactElement } from 'react';
import dynamic from 'next/dynamic';
import { useMediaQuery } from '@react-hook/media-query';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';

// const Layout = dynamic(() => import('@/layout/Layout'));
const HocHead = dynamic(() => import('@/components/HOC/HocHead'));
// const Tickets = dynamic(() => import('@/components/help-center/tickets'));
import Tickets from '@/components/help-center/tickets';
import Layout from '@/layout/Layout';
interface Props {
  // Define the props for your component here
}

const TicketPage: NextPageWithLayout<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const isMobile = useMediaQuery('(max-width: 768px)');

  const hocHeadData = {
    meta: {
      title: 'Wooden Street Help-center Tickets',
      description: 'Wooden Street Help-center Tickets',
    },
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      <section className="tickets">
        <div className="container-fluid md:py-5 py-1">
          <Tickets isMobile={isMobile} />
        </div>
      </section>
    </>
  );
};
TicketPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default TicketPage;
