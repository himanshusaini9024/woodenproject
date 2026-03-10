import React, { ReactElement, useEffect } from 'react';
import { useRouter } from 'next/router';
import { getCookie } from 'cookies-next';
import { useSelector } from 'react-redux';

// const Layout = dynamic(() => import('@/layout/Layout'));
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { getIsUserAuthorized } from '@/store/features/userSlice';
import HocHead from '@/components/HOC/HocHead';
import BreadCrumb from '@/components/common/bread-crumb';
import RegisterForm from '@/components/Auth/RegisterForm';
import Layout from '@/layout/Layout';
import StoreOfferStrip from '@/components/strips/StoreOfferStrip';

const RegisterPage: NextPageWithLayout = () => {
  const router = useRouter();
  const isUserAuthorized = useSelector(getIsUserAuthorized);
  useEffect(() => {
    if (getCookie('isUserAuthenticated')) router.push('/'); //|| localStorage.customerDetails
  }, [isUserAuthorized]);
  const hocHeadData = {
    meta: {
      title: 'Register Account',
      description:
        'Register Your Account at Wooden Street : Shop exclusive, stylish, modern and classic furniture online at Wooden Street',
    },
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      <div
        className="register-accountmain"
        style={{ background: '#f7f7f8', borderBottom: '1px solid #e5e5e5' }}
      >
        <BreadCrumb
          addHome
          data={{ breadcrumbs: [{ label: 'Sign Up', url: '/register' }] }}
        />

        <div
          className="container mx-auto"
        >
          <StoreOfferStrip />
          <RegisterForm />
        </div>
      </div>
    </>
  );
};

RegisterPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default RegisterPage;
