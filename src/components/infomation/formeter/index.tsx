// import React from 'react';
// import dynamic from 'next/dynamic';
// const NearestStore = dynamic(
//   () => import('@/components/home/mobile/nearest-store-mobile')
// );
// const OffersMobile = dynamic(
//   () => import('@/components/home/mobile/offers-mobile')
// );
// const CustomerStories = dynamic(
//   () => import('@/components/categories/customer-stories')
// );
// const AccessorizeSofa = dynamic(
//   () => import('@/components/categories/accessorize-sofa')
// );
// const CategoryText = dynamic(
//   () => import('@/components/categories/category-text')
// );
// const Category = dynamic(() => import('@/components/categories/sofa-banner'));
// const SofaSet = dynamic(() => import('@/components/categories/sofa-set'));
// const PopularSofa = dynamic(
//   () => import('@/components/categories/popular-sofa-set')
// );
// const ShopSofasize = dynamic(
//   () => import('@/components/categories/shop-sofa-size')
// );
// const ShopSofamaterial = dynamic(
//   () => import('@/components/categories/shop-sofa-material')
// );
// const ExploreSofaColor = dynamic(
//   () => import('@/components/categories/explore-sofa')
// );
// const SofasetBudget = dynamic(
//   () => import('@/components/categories/sofa-set-budget')
// );
// const NewArrivals = dynamic(
//   () => import('@/components/categories/new-arrivals')
// );

// interface SofaSetsProps {
//   data: any;
//   isMobile: any;
// }
// const SofaSets: React.FC<SofaSetsProps> = ({ data, isMobile }) => {
//   const pageJson = JSON.parse(data.response_data);
//   const getComponentData = (key: string) => {
//     return pageJson.find((val: any) => val.component == key);
//   };

//   return (
//     <>
//       <Category
//         topBannerData={getComponentData('top-banner-image')?.items}
//         midBannerData={getComponentData('mid-banner-image')?.items}
//       />
//       <SofaSet data={getComponentData('category-description')} />
//       <PopularSofa data={getComponentData('popular-picks')} />{' '}
//       {/* static for now */}
//       <ShopSofasize data={getComponentData('Shop Sofa Set By Size')} />
//       <ShopSofamaterial data={getComponentData('Shop Sofas By Material')} />
//       <ExploreSofaColor data={getComponentData('Explore Sofa Set by Color')} />
//       <SofasetBudget />
//       {/* static for now */}
//       <NewArrivals data={getComponentData('new-Arrivel')} />
//       <AccessorizeSofa data={getComponentData('Accessorize Your Sofa Sets')} />
//       <CategoryText data={getComponentData('category-info')} />
//       <CustomerStories /> {/* static for now */}
//       {isMobile && (
//         <>
//           <NearestStore />
//           <OffersMobile />
//         </>
//       )}
//     </>
//   );
// };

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
const Category = dynamic(() => import('@/components/categories/sofa-banner'));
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

  // Helper function to get the component data
  const getComponentData = (key: string) => {
    const componentData = pageJson.find((val: any) => val.component === key);
    return componentData ? componentData.items : null; // Return items if found, else null
  };

  // Mapping the components dynamically based on the type of each component
  const componentMap: any = {
    'top-banner-image': (items: any) => (
      <Category
        topBannerData={items[0]?.items}
        midBannerData={items[1]?.items}
      />
    ),
    'category-description': (data: any) => <SofaSet data={data} />,
    'popular-picks': (data: any) => <PopularSofa data={data} />,
    'Shop Sofa Set By Size': (data: any) => <ShopSofasize data={data} />,
    'Shop Sofas By Material': (data: any) => <ShopSofamaterial data={data} />,
    'Explore Sofa Set by Color': (data: any) => (
      <ExploreSofaColor data={data} />
    ),
    'sofa-set-budget': () => <SofasetBudget />,
    'new-Arrivel': (data: any) => <NewArrivals data={data} />,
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

          // If there is a corresponding component in the map, render it
          if (RenderedComponent) {
            // Pass the items or data to the component dynamically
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
