import React, { ReactElement } from 'react';
import dynamic from 'next/dynamic';
const Layout = dynamic(() => import('@/layout/Layout'));
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
// const HotelFurniturePage = dynamic(
//   () => import('@/components/hotel-furniture/index11')
// );
// import "../styles/globals.css";

interface props {
  data: any;
}

const HotelFurniture: NextPageWithLayout<props> = (
  {
    /* Destructure props here */
  }
) => {
  return (
    <div className="modular-kitchenn bg-gray">
      <div className=" ">
        {/* <HotelPage /> */}
      </div>
    </div>
  );
};

HotelFurniture.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default HotelFurniture;
