import React, { ReactElement } from 'react';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import TicketDetailPage from '@/components/ticket-conversation/ticket';
import Layout from '@/layout/Layout';


interface props {
  data: any;
}

const TicketConversation: NextPageWithLayout<props> = (
  {
    /* Destructure props here */
  }
) => {
  // const isMobile = useMediaQuery('only screen and (max-width: 767px)');

  return (
    <>
      <TicketDetailPage />
      {/* {isMobile ? (
        <>
          <div className="cus-story-wrapper">
            <MyOrders />
          </div>
        </>
      ) : (
        <>
          <div className="cus-story-wrapper">
            <TicketDetailPage />
          </div>
        </>
      )} */}
    </>
  );
};

TicketConversation.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default TicketConversation;
