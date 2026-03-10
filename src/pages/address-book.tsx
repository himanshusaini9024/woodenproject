import HocHead from '@/components/HOC/HocHead';
import ProfileLeft from '@/components/profile/left';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { GetServerSideProps } from 'next';
import { ReactElement } from 'react';

import AddressBook from '@/components/profile/address-book';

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
        destination: '/account',
      },
    };
  }
  return {
    props: { isMobile },
  };
};
const AddressPage: NextPageWithLayout<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const hocHeadData = {
    meta: {
      title: `Address Book`,
      description:
        'Update your personal details, address, and contact information easily in your Wooden Street account.',
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />

      <div className="my-account bg-gray">
        {/* {isMobile ? (<div className="container-1200 flex container-ws"><div className="row-ws"><div className="col4 col-ws">
        <MobileProfileLeft /></div><div className="col8 col-ws"><AddressBookMobile /></div></div></div>) : ()}  */}
        <div className="container-fluid">
          <div className="row-ws">
            <div className="col4 col-ws">
              <ProfileLeft />
            </div>
            <div className="col8 col-ws">
              <AddressBook />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

AddressPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default AddressPage;
