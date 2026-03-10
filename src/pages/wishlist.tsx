import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { GetServerSideProps } from 'next';
import { ReactElement } from 'react';

import HocHead from '@/components/HOC/HocHead';
import ProfileLeft from '@/components/profile/left';
import WishList from '@/components/profile/wish-list';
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
        destination: '/account?type=wishlist',
      },
    };
  }
  return {
    props: { isMobile },
  };
};
const WishlistPage: NextPageWithLayout<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const hocHeadData = {
    meta: {
      title:
        'Wish List | Keep Your Favorite Furniture in Bucket | Wooden Street',
      description:
        'Find your favorite products in wish lists. Keeping track of furniture & home decors products you want like price drop, offers, availability etc | Wooden Street',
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
              <WishListMobile />
            </div>
          </div>
        </div>
      ) : ( */}
        <div className="container-fluid">
          <div className="row-ws">
            <div className="col4 col-ws">
              <ProfileLeft />
            </div>
            <div className="col8 col-ws">
              <WishList />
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
