import React, { ReactElement } from 'react';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import ReferAFriend from '@/components/static-pages/ReferAFriend';
import BreadCrumb from '@/components/common/bread-crumb';

const ReferAFriendPage: NextPageWithLayout = () => {
  return (
    <div className="referafriend" style={{ borderBottom: '1px solid #e5e5e5' }}>
      <BreadCrumb isSetPath />
      <div className="">
        <ReferAFriend />
      </div>
    </div>
  );
};

ReferAFriendPage.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default ReferAFriendPage;
