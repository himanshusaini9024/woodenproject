import React, { ReactElement } from 'react';
import { GetServerSideProps } from 'next';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import Layout from '@/layout/Layout';
import AccountMobile from '@/components/account';
import HocHead from '@/components/HOC/HocHead';
interface props {
  data: any;
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const userAgent = ctx.req
    ? ctx.req.headers['user-agent']
    : navigator.userAgent;
  const isMobile = /mobile|tablet|iPad|Android/i.test(userAgent || '');
  if (!isMobile) {
    return {
      redirect: {
        permanent: true,
        destination: '/account-edit',
      },
    };
  }
  return {
    props: { isMobile },
  };
};

const AccountPage: NextPageWithLayout<props> = (
  {
    /* Destructure props here */
  }
) => {
  const hocHeadData = {
    meta: {
      title: 'Wooden Street Account',
      description:
        'Access your account details, manage orders, and track deliveries easily with your Wooden Street account.',
    },
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      <div className="my-account bg-gray">
        <div className="container-fluid md:flex block">
          <AccountMobile />
        </div>
      </div>
    </>
  );
};

AccountPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default AccountPage;
