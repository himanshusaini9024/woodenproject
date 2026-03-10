import React, { ReactElement, useEffect } from 'react';
import { getCookie } from 'cookies-next';
import { useRouter } from 'next/router';
import { useSelector } from 'react-redux';

import Layout from '@/layout/Layout';
import Breadcrumb from '@/components/common/bread-crumb';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import ForgotPasswordForm from '@/components/Auth/ForgotPasswordForm';
import { getIsUserAuthorized } from '@/store/features/userSlice';
import HocHead from '@/components/HOC/HocHead';

const ForgotPasswordPage: NextPageWithLayout = () => {
  const router = useRouter();
  const isUserAuthorized = useSelector(getIsUserAuthorized);
  useEffect(() => {
    if (getCookie('isUserAuthenticated')) router.push('/'); //|| localStorage.customerDetails
  }, [isUserAuthorized]);

  const hocHeadData = {
    meta: {
      title: 'Forgotten Password | Change OR Reset Password | Wooden Street',
      description:
        "Forgot Your Password! Don't Worry, to reset password, just enter your email ID. Wooden Street will send the password reset instructions to the email",
    },
  };

  return (
    <>
      <HocHead seo={hocHeadData} />
      <div
        className="register-accountmain"
        style={{ background: '#f7f7f8', borderBottom: '1px solid #e5e5e5' }}
      >
        <Breadcrumb isSetPath />
        <div
          className="container"
          style={{ margin: '0 auto', textAlign: 'center' }}
        >
          <ForgotPasswordForm />
        </div>
      </div>
    </>
  );
};

ForgotPasswordPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default ForgotPasswordPage;
