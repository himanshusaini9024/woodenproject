import React from 'react';
import dynamic from 'next/dynamic';
const NearestStore = dynamic(
  () => import('@/components/home/mobile/nearest-store-mobile')
);
const OffersMobile = dynamic(
  () => import('@/components/home/mobile/offers-mobile')
);
const CustomerStories = dynamic(
  () => import('@/components/categories/customer-stories')
);
const AccessorizeSofa = dynamic(
  () => import('@/components/categories/accessorize-sofa')
);
const CategoryText = dynamic(
  () => import('@/components/categories/category-text')
);
const PageBanner = dynamic(() => import('@/components/categories/page-banner'));
const MidBanner = dynamic(() => import('@/components/categories/mid-banner'));
const SofaSet = dynamic(() => import('@/components/categories/sofa-set'));
const PopularSofa = dynamic(
  () => import('@/components/categories/popular-sofa-set')
);
const ShopSofasize = dynamic(
  () => import('@/components/categories/shop-sofa-size')
);
const ShopSofamaterial = dynamic(
  () => import('@/components/categories/shop-sofa-material')
);
const ExploreSofaColor = dynamic(
  () => import('@/components/categories/explore-sofa')
);
const SofasetBudget = dynamic(
  () => import('@/components/categories/sofa-set-budget')
);
const NewArrivals = dynamic(
  () => import('@/components/categories/new-arrivals')
);

interface SofaSetsProps {
  data: any;
  isMobile: any;
}
const SofaSets: React.FC<SofaSetsProps> = ({ data, isMobile }) => {
  const pageJson = JSON.parse(data.response_data);
  const getComponentData = (key: string) => {
    const componentData = pageJson.find(
      (val: any) => val.component === key || val.title === key
    );
    return componentData ? componentData : null;
  };

  return (
    <>
      <PageBanner
        topBannerData={getComponentData('top-banner-image')?.items?.[0]}
      />
      <MidBanner
        midBannerData={getComponentData('mid-banner-image')?.items?.[0]}
      />
      <SofaSet data={getComponentData('category-description')} />
      <PopularSofa data={getComponentData('Popular-category')} />{' '}
      {/* static for now */}
      <ShopSofasize data={getComponentData('Shop Sofa Set By Size')} />
      <ShopSofamaterial data={getComponentData('Shop Sofas By Material')} />
      <ExploreSofaColor data={getComponentData('Explore Sofa Set by Color')} />
      <SofasetBudget />
      {/* static for now */}
      <NewArrivals data={getComponentData('new-Arrivel')} />
      <AccessorizeSofa data={getComponentData('Accessorize Your Sofa Sets')} />
      <CategoryText data={getComponentData('category-info')} />
      <CustomerStories /> {/* static for now */}
      {isMobile && (
        <>
          <NearestStore />
          <OffersMobile />
        </>
      )}
    </>
  );
};

export default SofaSets;
