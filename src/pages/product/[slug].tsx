import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import type { GetServerSideProps } from 'next';
import dynamic from 'next/dynamic';
import { ParsedUrlQuery } from 'querystring';
import { ReactElement, useEffect, useRef, useState } from 'react';

import BreadCrumb from '@/components/common/bread-crumb';
import HocHead from '@/components/HOC/HocHead';
import ProductGallary from '@/components/product-detail/gallary';
import Layout from '@/layout/Layout';
import { addCoordinatesToImagePath } from '@/utils/common';
import { generateProductSchemaNew } from '@/utils/schema';
import { useSelector } from 'react-redux';
import he from 'he';
import 'react-toastify/dist/ReactToastify.css';

// const WSInfoSection = dynamic(
//   () => import('@/components/product-detail/ws-info')
// );
const CreateOwnSet = dynamic(
  () => import('@/components/product-detail/create-own-set'),
  { ssr: false }
);
// const Reviews = dynamic(() => import('@/components/product-detail/reviews'), {
//   ssr: false,
// });
import Reviews from '@/components/product-detail/reviews';
const NearestStore = dynamic(
  () => import('@/components/home/mobile/nearest-store-mobile')
);
const OffersMobile = dynamic(
  () => import('@/components/home/mobile/offers-mobile')
);
const WsModal = dynamic(() => import('@/components/common/WsModal'));

const BuyNow = dynamic(
  () => import('@/components/product-detail/mobile/main/buy-now-bottom'),
  { ssr: false }
);
const CitysliderMobile = dynamic(
  () => import('@/components/category/mobile/City-Slider/Cityslider')
);
const CategoryDescription = dynamic(
  () => import('@/components/category/category-description')
);

const ProductSliderSection = dynamic(
  () => import('@/components/common/ProductSliderSection')
);

import ProductMain from '@/components/product-detail/main';
import ProductMainmobile from '@/components/product-detail/mobile/main';
const NeedHelp = dynamic(() => import('@/components/product-detail/need-help'));
const OtherStore = dynamic(
  () => import('@/components/store-details/other-store')
);

import { getProductOff } from '@/hooks/useEnhancedProduct';
import ErrorPage from '@/pages/404';
import { apiService } from '@/services/ApiService';
import { getStoresPincode } from '@/store/features/storeLocationSlice';
// import { extractAndParseSchemas } from '@/utils/categoryHelpers';
import { getDeviceFromHeaders } from '@/utils/getDeviceFromHeaders';
import { saveCustomerJourney } from '@/utils/saveCustomerJourney';
import {
  trackRecentCategory,
  trackRecentProduct,
  useRecentProducts,
} from '@/utils/trackRecentProduct';
import { trackEvent } from '@/utils/webEngage';
import { trackNitroEvent } from '@/utils/nitro';
import WhyWsDifferent from '@/components/product-detail/WhywsDifferent';
import { UIVariantProvider } from '@/providers/UIVariantContext';

const apiBaseURl = process.env.NEXT_PUBLIC_API_BASE_URL;

interface ProductDetailProps {
  data: any;
  slug: null;
  error: string | null;
  isMobile: boolean;
  uiVariant: string | null;
}
interface Params extends ParsedUrlQuery {
  slug: string;
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const { slug } = ctx.params as Params;
  const isMobile = getDeviceFromHeaders(ctx.req.headers);
  try {
    const aliasRes: any = await apiService.get(
      `${apiBaseURl}/urlAlias/${slug}`
    );
    if (aliasRes.code !== 200) {
      return { notFound: true };
    }

    const newUrl = aliasRes.data?.new_url;

    if (newUrl) {
      return {
        redirect: {
          permanent: true,
          destination: `/product/${newUrl}`,
        },
      };
    }

    const productRes: any = await apiService.get(
      `${apiBaseURl}/product-detail/${slug}`,
      '',
      '',
      true
    );
    if (productRes.code !== 200) {
      return { notFound: true };
    }

    const productData = productRes.data;

    let reviews: any[] = [];
    if (productData?.rating > 0) {
      try {
        const reviewRes: any = await apiService.get(
          `${apiBaseURl}/allProductReview/${slug}?page=1&limit=5`
        );
        if (reviewRes.code === 200) {
          reviews = reviewRes.data?.reviews || [];
        }
      } catch {
        reviews = [];
      }
    }

    let youtubeSchema: any[] = [];
    if (productData?.isbn && productData?.schema_gtm == '') {
      try {
        const ytRes: any = await apiService.get(
          `${apiBaseURl}/product/youtube-schema/${productData.product_id}/${encodeURIComponent(productData.isbn.split(',')[0])}`
        );
        if (ytRes.code === 200) {
          youtubeSchema = ytRes.data;
        }
      } catch {
        youtubeSchema = productData?.schema_gtm;
      }
    } else {
      try {
        let schemaStr = productData?.schema_gtm || '';
        schemaStr = he.decode(schemaStr);
        youtubeSchema = schemaStr ? JSON.parse(schemaStr) : [];
      } catch (err) {
        console.error(
          'Invalid JSON in schema_gtm:',
          productData?.schema_gtm,
          err
        );
        youtubeSchema = []; // fallback
      }
    }
    return {
      props: {
        data: { ...productData, review: reviews, youtubeSchema: youtubeSchema },
        slug,
        error: null,
        isMobile,
        uiVariant: productData?.uiVariant || null,
      },
    };
  } catch (error: any) {
    console.log('error', error?.message);
    return {
      notFound: true,
    };
  }
};

interface ProductSliderData {
  setProductData: any[];
  similarProductDetails: any[];
  frequentlyBoughtTogetherResult: any[];
}

const ProductDetail: NextPageWithLayout<ProductDetailProps> = ({
  data,
  slug,
  error,
  isMobile,
  uiVariant,
}) => {
  const hasScrolledRef = useRef(false);
  const [openMobileCustomSet, setOpenMobileCustomSet] = useState(false);
  const [locations, setLocations] = useState<[]>();
  const [completeProductDetails, setCompleteProductDetails] =
    useState<ProductSliderData | null>(null);
  const stores = useSelector(getStoresPincode);

  const product = data;

  const recentProducts = useRecentProducts();
  const perOff = getProductOff(product);

  useEffect(() => {
    const storedLocation = localStorage?.location;
    if (!storedLocation) {
      setLocations([]);
      return;
    }

    try {
      setLocations(JSON.parse(storedLocation));
    } catch (error) {
      console.error('Failed to parse localStorage.location:', error);
      setLocations([]);
    }
  }, [stores]);

  useEffect(() => {
    if (data?.product_id) {
      trackRecentProduct(data);
      trackRecentCategory(data.category_id);
      saveCustomerJourney(data.product_id.toString(), 'product');
    }
  }, [data?.product_id]);

  useEffect(() => {
    const fetchCompleteProductDetails = async () => {
      const baseUrl = `${apiBaseURl}/product/complete-product-details/${product?.product_id}`;
      try {
        const response = await fetch(baseUrl);
        if (!response.ok) throw new Error('Failed to fetch ProductSilder');
        const data = await response.json();
        setCompleteProductDetails(data?.data);
      } catch (error: any) {
        console.error(
          'Error fetching ProductSilder Product data:',
          error.message
        );
      }
    };

    fetchCompleteProductDetails();
  }, [slug]);
  let checkTag = 0;
  useEffect(() => {
    if (data?.product_id) {
      const viewItemGtag = {
        event: 'view_item',
        currency: 'INR',
        value: product?.special_price,
        ecommerce: {
          items: [
            {
              item_id: product?.product_id,
              item_name: product?.name,
              affiliation: 'woodenstreet',
              coupon: '',
              discount: perOff,
              index: 0,
              item_brand: product?.brand,
              location_id: '',
              price: product?.special_price,
              quantity: 1,
              item_variant: '',
              item_list_name: product?.primary_category,
            },
          ],
        },
      };

      const fbqData = {
        type: 'track',
        event: 'ViewContent',
        data: {
          content_name: product?.name,
          content_category: product?.primary_category,
          content_ids: product?.sku,
          value: product?.special_price - product?.flat_off,
          currency: 'INR',
          brand_name: 'Wooden Street',
        },
      };
      const color =
        product?.name?.match(/\((?:.*?,\s*)(.*?)\)/)?.[1]?.trim() || '';

      const imageBaseUrl =
        process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;
      const webengageData = {
        'Product ID': String(product?.product_id),
        'Product Name': product?.name,
        Currency: 'INR',
        'Brand Name': product?.brand || '',
        'List Price': Number(product?.special_price || 0),
        MRP: Number(product?.price || 0),
        'List Discount': Number(perOff || 0),
        price: Number(product?.price || 0),
        Availability:
          typeof product?.quantity === 'number'
            ? product.quantity > 0
            : !!product.quantity,
        isBundle: product?.isBundle ?? false,
        isSample: product?.isSample ?? false,
        Rating: product?.rating || 0,
        'Total Reviews': product?.total_review || 0,
        Image: imageBaseUrl ? `${imageBaseUrl}${product.image}` : product.image,
        'Page URL': window?.location?.href,
        Source: 'Website',
        Colour: color || '',
        source: 'Web',
      };

      setTimeout(() => {
        if (typeof window.fbq === 'function' && checkTag == 0) {
          window.fbq(fbqData.type, fbqData.event, fbqData.data);
        }

        if (
          typeof window !== 'undefined' &&
          Array.isArray(window.dataLayer) &&
          checkTag == 0
        ) {
          window.dataLayer.push(viewItemGtag);
        }
        if (typeof window.webengage !== 'undefined' && window.webengage) {
          trackEvent('product_view', webengageData); // Product Viewed -> product_view
        }
        if (typeof window.nitro !== 'undefined' && window.nitro) {
          const url = window.location.href;
          const domain = window.location.hostname;

          trackNitroEvent('product_view', {
            page: url,
            resource_id: product.id,
            resource: 'product',
            domain: domain,
            price: Number(product?.price || 0),
            h: domain,
            'Product ID': String(product?.product_id),
            title: product?.name, // Product Name -> title
            Currency: 'INR',
            'Brand Name': product?.brand || '',
            'List Price': Number(product?.special_price || 0),
            MRP: Number(product?.price || 0),
            'List Discount': Number(perOff || 0),
            Availability:
              typeof product?.quantity === 'number'
                ? product.quantity > 0
                : !!product.quantity,
            isBundle: product?.isBundle ?? false,
            isSample: product?.isSample ?? false,
            Rating: product?.rating || 0,
            'Total Reviews': product?.total_review || 0,
            image: product.images[0]?.imagelarge,
            'Page URL': window?.location?.href,
            Source: 'Website',
            Colour: color || '',
            source: 'Web',
          });
        }
        checkTag = 1;
      }, 300);
    }
  }, [data?.product_id]);
  /// for 1st time render
  useEffect(() => {
    if (window.innerWidth <= 768 && !hasScrolledRef.current) {
      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        hasScrolledRef.current = true;
      });
    }
  }, []);

  const metaDesc =
    product?.meta_description?.trim() ||
    `Buy ${product.name} Online at ${perOff}% OFF from Wooden Street. Explore our wide range of ${product?.primary_category} Online in India at best prices. ✔Latest Designs ✔Easy EMI ✔Free Shipping Across India`;

  const productSchema = generateProductSchemaNew(
    product,
    metaDesc,
    product?.review
  );
  // const schemaGtm = extractAndParseSchemas(
  //   product?.schema_gtm,
  //   product?.product_id
  // );
  //Check here is schemaGTM have
  const robots = product.quantity == 0 ? 'NOINDEX, NOFOLLOW' : 'INDEX, FOLLOW';
  const hocHeadData = {
    meta: {
      title:
        product?.meta_title?.trim() ||
        `Buy ${product.name} @${perOff}% OFF Online | Wooden Street`,
      robots: robots,
      keyword: `${product.name}, Buy ${product.name}, Buy ${product.name} Online, Buy ${product.name} Online India, Shop ${product.name}, Shop ${product.name} Online, ${product.name} at Best Price`,
      description: metaDesc,
      image: `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${addCoordinatesToImagePath(product.image, 750, 650)}`,
    },
  };

  if (error == '404' || !data) {
    return <ErrorPage />;
  }

  return (
    <UIVariantProvider uiVariant={uiVariant}>
      <HocHead seo={hocHeadData}>
        <meta property="product:brand" content="woodenstreet" />
        <meta
          property="product:availability"
          content={robots === 'NOINDEX, NOFOLLOW' ? 'out of stock' : 'in stock'}
        />
        <meta property="product:condition" content="new" />
        <meta
          property="product:price:amount"
          content={(product.special_price - product.flat_off).toFixed(2)}
        />
        <meta property="product:price:currency" content="INR" />
        <meta property="product:retailer_item_id" content={product.sku} />
      </HocHead>

      {isMobile ? (
        <>
          <section
            className="main-product-section"
            data-productid={product.product_id}
          >
            <ProductMainmobile
              product={product}
              completeProductDetails={completeProductDetails}
            />
            <CreateOwnSet data={product} />
            <ProductGallary product={product} isMobile={isMobile} />
            <WhyWsDifferent />
            <Reviews product={product} />
            {/* <WSInfoSection /> */}

            <ProductSliderSection
              title={`Recently Viewed Products`}
              products={recentProducts}
            />
            {locations?.length ? <CitysliderMobile /> : <NearestStore />}
            <OffersMobile />

            <BuyNow product={product} />

            <WsModal
              isOpen={openMobileCustomSet}
              onClose={() => setOpenMobileCustomSet(false)}
              position="bottom"
              mainClass="create-your-own-modal"
            >
              <CreateOwnSet data={product} />
            </WsModal>
          </section>
        </>
      ) : (
        <>
          <BreadCrumb data={data} addHome />
          <section className="main-product-section">
            <div
              className="container-fluid"
              data-productid={product.product_id}
            >
              <ProductMain
                product={product}
                completeProductDetails={completeProductDetails}
              />
              <NeedHelp />
            </div>
          </section>
          <CreateOwnSet data={product} />
          <ProductSliderSection
            products={completeProductDetails?.setProductData}
          />
          <ProductSliderSection
            title={`Visually Similar ${product.primary_category}`}
            products={completeProductDetails?.similarProductDetails}
          />
          <ProductSliderSection
            title={`People Who Purchased This Also Bought`}
            products={completeProductDetails?.frequentlyBoughtTogetherResult}
          />

          <ProductGallary product={product} />
          <WhyWsDifferent />

          <Reviews product={product} />

          {/* <WSInfoSection /> */}

          <ProductSliderSection
            title={`Recently Viewed Products`}
            products={recentProducts}
          />

          {product?.seo_description.trim() && (
            <div className="content-common min-h-[440px] px-[12rem] py-6">
              <CategoryDescription
                content={{ description: product?.seo_description }}
              />
            </div>
          )}
          <OtherStore />
        </>
      )}

      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: productSchema }}
        />
      )}

      {Array.isArray(product?.youtubeSchema) &&
        product?.youtubeSchema?.length > 0 &&
        product.youtubeSchema.map((schema: any, i: number) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema),
            }}
          />
        ))}
      {/* {schemaGtm.length > 0 &&
        schemaGtm.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema, null, 2),
            }}
          />
        ))} */}
    </UIVariantProvider>
  );
};

ProductDetail.getLayout = function getLayout(page: ReactElement, data: any) {
  return <Layout data={data}>{page}</Layout>;
};

export default ProductDetail;
