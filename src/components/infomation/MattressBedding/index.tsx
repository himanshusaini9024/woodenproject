import React from 'react';
// import dynamic from 'next/dynamic';
// import SeatingEssential from '@/components/categories/seating-essential';
import MattressBanner from './MattressBanner';
// import MattressSize from './MattressSize';
import MattressComfort from './MattressComfort';
import MidIcon from './MattressTypeSuitsBest';
// import TopSelling from '../top-selling';
import ShopByBrand from './ShopByBrand';
import MattressMidBanner from './MattressMidBanner';
import CategoryDescription from './category-description';
import TopSelling from './top-selling';
import MattressSize from './MattressSize';
import MattressAccessories from './mattress-accessories';
import ExperienceStores from './experience-store';
import CategoryText from './category-text';

// const CategoryText = dynamic(
//   () => import('@/components/categories/category-text')
// );

interface MattressBeddingProps {
  data?: any;
  isMobile?: any;
  slug?: any;
}

const MattressBedding: React.FC<MattressBeddingProps> = (
  {
    // data,
    // isMobile,
    // slug,
  }
) => {
  return (
    <>
      <MattressBanner />
      <CategoryDescription />
      <TopSelling />
      <MattressSize />
      <MidIcon />
      <ShopByBrand />
      <MattressComfort />
      <MattressAccessories />
      <MattressMidBanner />
      <ExperienceStores />
      <CategoryText />
    </>
  );
};

export default MattressBedding;
