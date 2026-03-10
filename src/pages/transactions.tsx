import { GetServerSideProps } from 'next';
import { ReactElement } from 'react';

import HocHead from '@/components/HOC/HocHead';
import ProfileLeft from '@/components/profile/left';
import Wallet from '@/components/profile/wallet';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';

interface Props {
  isMobile: boolean;
}
export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const userAgent = ctx.req
    ? ctx.req.headers['user-agent']
    : navigator.userAgent;
  const isMobile = /mobile|tablet|iPad|Android/i.test(userAgent || '');
  if (isMobile) {
    return {
      props: { isMobile },
      redirect: {
        permanent: true,
        destination: '/account?type=wallet',
      },
    };
  }
  return {
    props: {
      isMobile,
    },
  };
};
const WishlistPage: NextPageWithLayout<Props> = () => {
  const hocHeadData = {
    meta: {
      title: 'Your Transactions',
      description:
        'Secure and easy payment for your order. Complete your purchase safely with multiple payment options at Wooden Street.',
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      <div className="my-account bg-gray">
        <div className="container-fluid">
          <div className="row-ws">
            <div className="col4 col-ws">
              <ProfileLeft />
            </div>
            <div className="col8 col-ws">
              <Wallet />
            </div>
          </div>
        </div>
        {/* )} */}
      </div>
    </>
  );
};

WishlistPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default WishlistPage;
