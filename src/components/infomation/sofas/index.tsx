import React from 'react';
import dynamic from 'next/dynamic';

// Dynamically imported components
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
// const Category = dynamic(() => import('@/components/categories/sofa-banner'));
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
  const pageJson = data ? JSON.parse(data.response_data) : [];

  // Helper function to get the component data
  const getComponentData = (key: string) => {
    const componentData = pageJson.find(
      (val: any) => val.component === key || val.title === key
    );
    return componentData ? componentData : null; // Return full component data if found, else null
  };

  // Mapping the components dynamically based on the type of each component
  const componentMap: any = {
    'top-banner-image': (data: any) => (
      <PageBanner topBannerData={data?.items[0]} />
    ),
    'mid-banner-image': (data: any) => (
      <MidBanner midBannerData={data?.items[0]} />
    ),
    'category-description': (data: any) => <SofaSet data={data} />,
    'popular-picks': (data: any) => <PopularSofa data={data} />,
    'Popular-category': (data: any) => <PopularSofa data={data} />,
    seating_essential: (data: any) => <ShopSofasize data={data} />,
    'Shop Sofa Set By Size': (data: any) => <ShopSofasize data={data} />,
    'Shop Sofas By Material': (data: any) => <ShopSofamaterial data={data} />,
    'Explore Sofa Set by Color': (data: any) => (
      <ExploreSofaColor data={data} />
    ),
    'sofa-set-budget': () => <SofasetBudget />,
    'Top-Selling': (data: any) => <ShopSofasize data={data} />,
    'new-Arrivel': (data: any) => <NewArrivals data={data} />,
    large_decorating: (data: any) => <AccessorizeSofa data={data} />,
    'Accessorize Your Sofa Sets': (data: any) => (
      <AccessorizeSofa data={data} />
    ),
    'category-info': (data: any) => <CategoryText data={data} />,
    'customer-stories': () => <CustomerStories />,
    'nearest-store': () => isMobile && <NearestStore />,
    'offers-mobile': () => isMobile && <OffersMobile />,
  };

  return (
    <>
      {pageJson.length > 0 &&
        pageJson.map((block: any, index: number) => {
          const { component, items } = block;
          const componentData = getComponentData(component);

          const RenderedComponent = componentMap[component];
          // if (component === 'seating_essential') { if (!title?.includes('Accessorize'))
          //     RenderedComponent = () => <ShopSofasize data={block} />; else RenderedComponent = () => <AccessorizeSofa data={data} />;}
          if (RenderedComponent && componentData) {
            return (
              <div key={index}>{RenderedComponent(componentData || items)}</div>
            );
          }
          return null; // If no valid component found, return null
        })}
    </>
  );
};

export default SofaSets;
