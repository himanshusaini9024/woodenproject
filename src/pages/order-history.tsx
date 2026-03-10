import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { GetServerSideProps } from 'next';
import { ReactElement } from 'react';
// import { ZendeskProvider } from 'react-use-zendesk';

import HocHead from '@/components/HOC/HocHead';
import ProfileLeft from '@/components/profile/left';
import AccountMain from '@/components/profile/order';
import Layout from '@/layout/Layout';
interface Props {
  // Define the props for your component here
}
export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const userAgent = ctx.req
    ? ctx.req.headers['user-agent']
    : navigator.userAgent;
  const isMobile = /mobile|tablet|iPad|Android/i.test(userAgent || '');
  if (isMobile) {
    return {
      redirect: {
        permanent: true,
        destination: '/account?type=order',
      },
    };
  }
  return {
    props: { isMobile },
  };
};
const AccountPage: NextPageWithLayout<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const hocHeadData = {
    meta: {
      title: 'Order History',
      description:
        'View your past orders and track current ones in your Wooden Street account. Stay updated on your furniture purchases.',
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      <div className="my-account bg-gray">
        {/* {isMobile ? (
        <div className="container-1200 flex container-ws">
          <div className="row-ws">
            <div className="col4 col-ws">
              <MobileProfileLeft />
            </div>
            <div className="col8 col-ws">
              <AccountMainMobile />
            </div>
          </div>
        </div>
      ) : ( */}
        <div className="container-fluid ">
          <div className="row-ws flex mx-auto">
            <div className="col4 col-ws">
              <ProfileLeft />
            </div>
            <div className="col8 col-ws">
              {/* <ZendeskProvider
                apiKey={process.env.NEXT_PUBLIC_ZENDESK_API_KEY || ''}
              > */}
                <AccountMain />
              {/* </ZendeskProvider> */}
            </div>
          </div>
        </div>
        {/* )} */}
      </div>
    </>
  );
};

AccountPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default AccountPage;
