import React, { ReactElement } from 'react';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import Breadcrumb from '@/components/common/bread-crumb';
import PrivacyPolicy from '@/components/privacy-policy';

const PrivacyPolicyPage: NextPageWithLayout = () => {
  return (
    <div
      className="register-accountmain"
      style={{ borderBottom: '1px solid #e5e5e5' }}
    >
      <Breadcrumb isSetPath />
      <div
        className="container"
        style={{ margin: '0 auto', textAlign: 'center' }}
      >
        <PrivacyPolicy />
      </div>
    </div>
  );
};

PrivacyPolicyPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default PrivacyPolicyPage;
