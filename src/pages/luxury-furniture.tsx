import ScrollToTopButton from '@/components/common/ScrollTop';
import HocHead from '@/components/HOC/HocHead';
import HeroSwiper from '@/components/luxury-furniture/HeroSwiper';
import Layout from '@/layout/Layout';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { GetServerSideProps } from 'next';
import React, { ReactElement, useEffect } from 'react';
import { apiService } from '@/services/ApiService';
import { extractAndParseSchemas } from '@/utils/categoryHelpers';
import { getDeviceFromHeaders } from '@/utils/getDeviceFromHeaders';
import MediaPartners from '@/components/homenew/MediaPartners';
import { useRecentProducts } from '@/utils/trackRecentProduct';
import ProductSliderSection from '@/components/common/ProductSliderSection';
import StoresInIndia from '@/components/homenew/stores';
import MidBanner from '@/components/luxury-furniture/MidBanner';
import Usps from '@/components/luxury-furniture/usps/Usps';
import Shopbycollection from '@/components/luxury-furniture/Shopbycollection';
import Luxuryshowcase from '@/components/luxury-furniture/LuxuryShowcase';
import ShopByCategories from '@/components/luxury-furniture/ShopByCat';
import VideoProduct from '@/components/luxury-furniture/VideoProduct';
import ProductCarousel from '@/components/luxury-furniture/ProductCarousel';
import ProductVideoCarousel from '@/components/luxury-furniture/ProductVideoCarousel';
import ContentCms from '@/components/luxury-furniture/ContentCms';
import FrequentlyBlock from '@/components/luxury-furniture/FrequentlyBlock';
import JsonLdRenderer from '@/components/JsonLdRenderer';




// type Props = {
//   data: any;
//   isMobile: boolean;
// };

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const isMobile = getDeviceFromHeaders(ctx.req.headers);
  try {
    const data: any = await apiService.post(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/landingpage/313`,
      {}
    );
    if (data.code !== 200) {
      return { notFound: true };
    }
    return {
      props: {
        data: data?.data,
        isMobile,
      },
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
};

interface luxuryPageProps {
  isMobile: boolean;
  data: any;
}

const LuxuryPage: NextPageWithLayout<luxuryPageProps> = ({
  isMobile,
  data,
}) => {
  const schemaGtm = extractAndParseSchemas(data?.seo?.jsonLdData, 202);
  const currentData = isMobile ? data?.mobile : data?.desktop;
  const recentProducts = useRecentProducts();

  const getObjectByComponent = (componentName: string) => {
    const jsonData = data?.react_data ? JSON.parse(data?.react_data) : [];
    return jsonData?.find((item: any) => item.component === componentName)?.section || null;
  };

  const currentComponentMap: any = {
    'hero-swiper': HeroSwiper,
    'usp-strip': Usps,
    'shop-by-categories': ShopByCategories,
    'mid-banners': MidBanner,
    'luxury-showcase': Luxuryshowcase,
    'product-carousel-lux': ProductCarousel,
    VideoProduct: () => <VideoProduct />,
    'experience-stores': StoresInIndia,
    'product-carousel-luxnew': ProductCarousel,
    'luxury-video-carousel': ProductVideoCarousel,
    'shop-by-collection': Shopbycollection,
    'media-partners': MediaPartners,
    // 'customer-reviews': HappyWords,

    'recently-viewed': (props: any) => (
      <>

        <ContentCms
          data={getObjectByComponent('category-info')}
          key={'cms' + data?.id}
        />

        <FrequentlyBlock data={data?.faq} />
        <ProductSliderSection
          {...props}
          title="Recently Viewed Products"
          products={recentProducts}
        />
      </>
    ),
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
        window.fbq?.('track', 'PageView');
      }
    }, 1000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      <HocHead seo={data?.seo} />
      <div className="Luxury-collection">
        {currentData?.map((section: any, index: number) => {
          const Component = currentComponentMap[section.component];
          if (Component) {
            if (section.component === 'shop-by-categories') {
              // ✅ Explicitly pass showTab={true}
              return (
                <Component
                  key={index}
                  items={section.section}
                  isMobile={isMobile}
                  showTab={false}
                />
              );
            }
            return typeof Component === 'function' ? (
              <Component
                key={index}
                items={section.section}
                isMobile={isMobile}
              />
            ) : (
              React.cloneElement(Component, {
                key: index,
                items: section.section,
                isMobile,
              })
            );
          }
          return null;
        })}
        <JsonLdRenderer jsonLdData={data?.jsonLdData} />
        {!isMobile && <ScrollToTopButton />}
      </div>
      {schemaGtm.length > 0 &&
        schemaGtm.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema, null, 2),
            }}
          />
        ))}
    </>
  );
};

LuxuryPage.getLayout = function getLayout(page: ReactElement, data: any) {
  const isMobile = data?.isMobile ?? false;
  const currentData = isMobile ? data?.data?.mobile : data?.data?.desktop;
  const categoryInfo = currentData?.find(
    (item: any) => item.component === 'category-info-footer'
  );
  return (
    <Layout data={{ infoData: categoryInfo, isMobile: isMobile }}>
      {page}
    </Layout>
  );
};

export default LuxuryPage;
