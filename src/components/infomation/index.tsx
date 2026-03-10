import { extractAndParseSchemas } from '@/utils/categoryHelpers';
import { generateFurnitureStoreSchema } from '@/utils/schema';
import { trackEvent } from '@/utils/webEngage';
import dynamic from 'next/dynamic';
import { ComponentType, useEffect, useMemo } from 'react';
import BreadCrumb from '../common/bread-crumb';
import ScrollToTopButton from '../common/ScrollTop';
import CustomerTestimonial from './CustomerTestimonial/CustomerTestimonial';
import InteriorDesignCityPage from './InteriorDesignCityPage';
import FrequentlyBlockV2 from '@/components/common/FrequentlyBlockV2';

// Dynamic imports for less frequently used or heavy components
const HocHead = dynamic(() => import('../HOC/HocHead'), { ssr: true });
const Franchise = dynamic(() => import('../franchise'), { ssr: true });
const WardrobePage = dynamic(() => import('../wardrobe'), { ssr: true });
const Grievance = dynamic(() => import('./grievance-redressal'), { ssr: true });
const StoreInfo = dynamic(() => import('./furniture-store'), { ssr: true });
const ModularKitchenPage = dynamic(() => import('../modular-kitchen'), {
  ssr: true,
});
const HotelFurniturePage = dynamic(
  () => import('../hotel-furniture/HotelFurniture'),
  {
    ssr: true,
  }
);
const SellOnWoodenStreet = dynamic(() => import('./SellOnWoodenStreet'), {
  ssr: true,
});
const FurnitureStoreCity = dynamic(() => import('./furniture-store-city'), {
  ssr: true,
});
const CategoryInformationNew = dynamic(
  () => import('./CategoryInformationNew'),
  { ssr: true }
);
const MattressBedding = dynamic(() => import('./MattressBedding'), {
  ssr: true,
});
const DynamicContent = dynamic(() => import('./DynamicContent'), { ssr: true });

interface InformationProps {
  slug: string;
  data: any;
  id: string;
  type: string;
  isMobile: boolean;
  stores?: any;
}

export const isModularKitchen = (slug?: string) => {
  return (
    slug?.includes('modular-kitchen') ||
    slug?.includes('kitchen-island-design') ||
    slug?.includes('simple-kitchen-planner') ||
    slug?.includes('kitchen-interior-design') ||
    slug?.includes('kitchen-designs')
  );
};
// Predefined page types for faster lookup
const PAGE_TYPES: Record<string, ComponentType<any>> = {
  'furniture-store-long': StoreInfo,
  'lightstreet-lights-store': StoreInfo,
  'furniture-store-city': FurnitureStoreCity,
  'grievance-redressal': Grievance,
  'furniture-franchise': Franchise,
  'modular-kitchen': ModularKitchenPage,
  'kitchen-island-design': ModularKitchenPage,
  'hotel-furniture': HotelFurniturePage,
  'wardrobe-designs': WardrobePage,
  'hinged-wardrobes': WardrobePage,
  'walk-in-wardrobes': WardrobePage,
  'sell-on-woodenstreet': SellOnWoodenStreet,
  'mattress-and-bedding': MattressBedding,
  'interior-design-city-page': InteriorDesignCityPage,
};

const metaLinks: { [key: string]: string } = {
  'compare-woods': '/css/compare-wood.css',
  'mattress-and-bedding': '/css/matters-new.css',
  'sell-on-woodenstreet': '/css/sell-on-woodenstreet',
  'furniture-exporters': '/css/furniture-exporters.css',
  'custom-furniture': '/css/custom-furniture.css',
  furniture: '/css/furniture-new.css?v-1.1',
  'coupon-partners': '/css/coupon-partner.css',
  'office-furniture': '/css/office-furniture.css',
  'investor-relations': '/css/write-to-us.css',
  'adarsh-palm-retreat-interior-design': '/css/interior-society.css',

  'how-it-works': '/css/how-it-works.css',
  'simple-kitchen-planner': '/css/modular-kitchen.css',
  'industrial-furniture': '/css/category-all.css',
  'interior-designs': '/css/interior-design.css',
  '2-5-bhk-furniture': '/css/full-house-detail.css',
  '2-bhk-furniture': '/css/full-house-detail.css',
  '3-bhk-furniture': '/css/full-house-detail.css',
  'full-house-design': '/css/full-house.css',
  'interior-design-portfolio': '/css/interior-porfolio.css',
  'interior-design-bangalore': '/css/interior-porfolio.css',
  'interior-design-mumbai': '/css/interior-porfolio.css',
  'classic-furniture-package': '/css/furniture-package-details.css',
  'deluxe-furniture-package': '/css/furniture-package-details.css',
  'furniture-packages': '/css/furniture-package-details.css',
  'superior-furniture-package': '/css/furniture-package-details.css',
  'luxury-furniture-package': '/css/furniture-package-details.css',
  'alchemy-urban-forest-interior-design': '/css/interior-society.css',
  'prestige-shantiniketan-interior-design': '/css/interior-society.css',
  'prestige-ferns-residency-interior-design': '/css/interior-society.css',
  'interior-design-service-brigade-cosmopolis': '/css/interior-society.css',
  'salarpuria-greenage-interior-design': '/css/interior-society.css',
  'interior-design-ahmedabad': '/css/interior-society.css',
  'interior-design-jaipur': '/css/interior-society.css',
  'interior-design-noida': '/css/interior-society.css',
  'interior-design-gurgaon': '/css/interior-society.css',
  'interior-design-hyderabad': '/css/interior-society.css',
  'interior-design-pune': '/css/interior-society.css',
  'interior-design-chennai': '/css/interior-society.css',
  'sheesham-wood-furniture': '/css/solidwoodfurniture.css',
  'solid-wood-furniture': '/css/solidwoodfurniture.css',
  'virtual-stores': '/css/touchwood.css',
  'hostel-furniture': '/css/hotel.css',
  'all-gifts': 'css/gift.css',
  'beds-buying-guide': 'css/perfect-sofa.css',
  'mattress-buying-guide': 'css/perfect-sofa.css',
  'sofa-buying-guide': 'css/perfect-sofa.css',
  career: 'css/career.css',
  'penguin-mattress': 'css/penguin-mattress.css',
};

const metaLinksMobile: { [key: string]: string } = {
  'compare-woods': '/css/compare-wood.css',
  'mattress-and-bedding': '/css/matters-new.css',
  'sell-on-woodenstreet': '/css/sell-on-woodenstreet',
  'furniture-exporters': '/css/furniture-exporters.css',
  'custom-furniture': '/css/mobile/custom-furniture.css',
  furniture: '/css/furniture-new.css',
  'coupon-partners': '/css/coupon-partner.css',
  'office-furniture': '/css/office-furniture.css',
  'investor-relations': '/css/write-to-us.css',
  'adarsh-palm-retreat-interior-design': '/css/mobile/interior-society.css',

  'how-it-works': '/css/mobile/how-it-works.css',
  'simple-kitchen-planner': '/css/modular-kitchen.css',
  'industrial-furniture': '/css/mobile/category-all.css',
  'interior-designs': '/css/mobile/interior-design.css',
  '2-5-bhk-furniture': '/css/mobile/full-house-detail.css',
  '2-bhk-furniture': '/css/mobile/full-house-detail.css',
  '3-bhk-furniture': '/css/mobile/full-house-detail.css',
  'full-house-design': '/css/mobile/full-house.css',
  'interior-design-portfolio': '/css/mobile/porfolio.css',
  'interior-design-bangalore': '/css/mobile/interior-designer.css',
  'interior-design-mumbai': '/css/mobile/interior-designer.css',
  'classic-furniture-package': '/css/mobile/furniture-package-details.css',
  'deluxe-furniture-package': '/css/mobile/furniture-package-details.css',
  'furniture-packages': '/css/mobile/furniture-package-details.css',
  'superior-furniture-package': '/css/mobile/furniture-package-details.css',
  'luxury-furniture-package': '/css/mobile/furniture-package-details.css',
  'alchemy-urban-forest-interior-design': '/css/mobile/interior-society.css',
  'prestige-shantiniketan-interior-design': '/css/mobile/interior-society.css',
  'prestige-ferns-residency-interior-design':
    '/css/mobile/interior-society.css',
  'interior-design-service-brigade-cosmopolis':
    '/css/mobile/interior-society.css',
  'salarpuria-greenage-interior-design': '/css/mobile/interior-society.css',
  'interior-design-ahmedabad': '/css/mobile/interior-designer.css',
  'interior-design-jaipur': '/css/mobile/interior-designer.css',
  'interior-design-noida': '/css/mobile/interior-designer.css',
  'interior-design-gurgaon': '/css/mobile/interior-designer.css',
  'interior-design-hyderabad': '/css/mobile/interior-designer.css',
  'interior-design-pune': '/css/mobile/interior-designer.css',
  'interior-design-chennai': '/css/interior-society.css',
  'sheesham-wood-furniture': '/css/solidwoodfurniture.css',
  'solid-wood-furniture': '/css/solidwoodfurniture.css',
  'virtual-stores': '/css/touchwood.css',
  'hostel-furniture': '/css/hotel.css',
  'all-gifts': 'css/mobile/gift.css',
  'beds-buying-guide': 'css/perfect-sofa.css',
  'mattress-buying-guide': 'css/perfect-sofa.css',
  'sofa-buying-guide': 'css/perfect-sofa.css',
  career: 'css/mobile/career.css',
  'penguin-mattress': 'css/mobile/penguin-mattress.css',
};

const Information: React.FC<InformationProps> = ({
  slug,
  data,
  type,
  isMobile,
  stores,
}) => {
  const metaInfo = useMemo(() => data.description, [data.description]);
  const schemaGtm = extractAndParseSchemas(
    data?.description?.schema_gtm,
    data?.inforamtion_id
  );
  const furnitureStoreSchema = generateFurnitureStoreSchema(data);

  const validDesc = useMemo(
    () =>
      isMobile
        ? data?.description?.description_mobile
        : data?.description?.description_new || data?.description?.description,
    [isMobile, data?.description]
  );

  const validMetaLinks = useMemo(
    () => (isMobile ? metaLinksMobile : metaLinks),
    [isMobile]
  );
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
        window.fbq?.('track', 'PageView');
      }
    }, 1000);

    // Cleanup the timeout on unmount
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (typeof window.webengage !== 'undefined' && window.webengage) {
      const webengageData = {
        information_id: data?.information_id,
        category_id: data?.catagory_id,
        url: data?.slug,
      };
      trackEvent('Information Page Viewed', webengageData);
    }
  });

  const matchingMetaLink = useMemo(() => {
    const key = Object.keys(validMetaLinks).find((k) => slug?.includes(k));
    return key ? validMetaLinks[key] : null;
  }, [slug, validMetaLinks]);

  const hocHeadData = {
    meta: {
      title: metaInfo?.main_title,
      description: metaInfo?.meta_description,
      keyword: metaInfo?.meta_keyword,
    },
  };

  const renderDefaultContent = () => (
    <div className="locations-wrapper">
      {/* <div className="locations-breadcrumb"> */}
      <BreadCrumb addHome data={{ breadcrumbs: data?.breadcrumb }} />
      {/* </div> */}
      <DynamicContent rawContent={validDesc} isMobile={isMobile} />
      <FrequentlyBlockV2 data={data?.faq} />
      <CustomerTestimonial items={data?.customerTestimonial} />
    </div>
  );

  const PageComponent: any = useMemo(() => {
    if (data?.react_data && !isModularKitchen(slug)) {
      return CategoryInformationNew;
    }

    const slugParts = slug?.split('-') || [];
    const isFurnitureStoreLong =
      slug?.includes('furniture-') && slugParts.length > 3;
    const isLightstreetStore =
      slug?.includes('lightstreet-lights-store-vaishali-nagar-jaipur') ||
      slug?.includes('lightstreet-lights-store-andheri-east-mumbai');

    const isFurnitureStoreCity =
      slug?.includes('furniture-store') && slugParts.length > 2;

    if (isFurnitureStoreLong || isLightstreetStore)
      return PAGE_TYPES['furniture-store-long'];
    if (isFurnitureStoreCity) return PAGE_TYPES['furniture-store-city'];
    if (slug?.includes('grievance-redressal'))
      return PAGE_TYPES['grievance-redressal'];
    if (slug?.includes('furniture-franchise'))
      return PAGE_TYPES['furniture-franchise'];
    if (isModularKitchen(slug)) return PAGE_TYPES['modular-kitchen'];
    if (slug?.includes('hotel-furniture')) return PAGE_TYPES['hotel-furniture'];
    if (slug?.includes('interior-design-') || slug?.includes('home-interiors')) return PAGE_TYPES['interior-design-city-page'];
    if (
      slug?.includes('wardrobe-designs') ||
      slug?.includes('hinged-wardrobes') ||
      slug?.includes('walk-in-wardrobes')
    )
      return PAGE_TYPES['wardrobe-designs'];
    if (slug?.includes('sell-on-woodenstreet'))
      return PAGE_TYPES['sell-on-woodenstreet'];
    if (slug?.includes('mattress-and-bedding'))
      return PAGE_TYPES['mattress-and-bedding'];

    return null;
  }, [slug, data?.react_data]);

  if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: 'pageview',
      page: `${process.env.NEXT_PUBLIC_BASE_URL}/${slug}`,
    });
  }
  return (
    <>
      <HocHead seo={hocHeadData}>
        {matchingMetaLink && (
          <link rel="stylesheet" type="text/css" href={matchingMetaLink} />
        )}
        {schemaGtm.length > 0 &&
          schemaGtm.map((schema, index) => (
            <script
              key={index}
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(schema, null, 2),
              }}
            />
          ))}

        {furnitureStoreSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: furnitureStoreSchema,
            }}
          />
        )}
      </HocHead>
      {PageComponent ? (
        <PageComponent
          slug={slug}
          data={
            PageComponent === CategoryInformationNew
              ? data.react_data && JSON.parse(data.react_data)
              : data
          }
          allData={data}
          type={type}
          isMobile={isMobile}
          stores={PageComponent === FurnitureStoreCity ? stores : undefined}
          storesData={PageComponent === FurnitureStoreCity ? stores : undefined}
          breadcrumb={PageComponent === StoreInfo ? data.breadcrumb : undefined}
          react_datanew={
            PageComponent === CategoryInformationNew
              ? data.react_datanew
              : undefined
          }
          short_desc={
            PageComponent === CategoryInformationNew ? data.short_desc : null
          }
        />
      ) : (
        renderDefaultContent()
      )}
      {!isMobile && <ScrollToTopButton />}
    </>
  );
};

export default Information;
