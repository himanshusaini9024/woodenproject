import { GetServerSideProps } from 'next';
import { ReactElement } from 'react';

import { NextPageWithLayout } from '@/types/NextPageWithLayout';

import HocHead from '@/components/HOC/HocHead';
import AccountEdit from '@/components/profile/account-edit';
import ProfileLeft from '@/components/profile/left';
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
        destination: '/account?type=address',
      },
    };
  }
  return {
    props: { isMobile },
  };
};
const ProfilePage: NextPageWithLayout<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const hocHeadData = {
    meta: {
      title: `My Account Information`,
      description:
        'Update your personal details, address, and contact information easily in your Wooden Street account.',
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
              <AccountEdit />
            </div>
          </div>
        </div>
        {/* )} */}
      </div>
    </>
  );
};

ProfilePage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default ProfilePage;
