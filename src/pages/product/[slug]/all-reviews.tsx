import React, { ReactElement } from 'react';
import type { GetServerSideProps } from 'next';
import { NextPageWithLayout } from '@/types/NextPageWithLayout';
import { ParsedUrlQuery } from 'querystring';
import styles from './style.module.scss';
import { apiService } from '@/services/ApiService';
import { addCoordinatesToImagePath } from '@/utils/common';
import LeftReview from '@/components/product-detail/all-review/left';
import RightReview from '@/components/product-detail/all-review/right';
import HocHead from '@/components/HOC/HocHead';
import Layout from '@/layout/Layout';
// import { generateProductSchemaReview } from '@/utils/schema';

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

interface ProductDetailProps {
  data: any;
  slug: null;
  error: string | null;
  infoData: any;
  isMobile: boolean;
}
interface Params extends ParsedUrlQuery {
  slug: string;
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const { slug } = ctx.params as Params;

  const userAgent = ctx.req
    ? ctx.req.headers['user-agent']
    : navigator.userAgent;
  const isMobile = /mobile|tablet|iPad|Android/i.test(userAgent || '');

  if (process.env.NEXT_PUBLIC_CACHE_PAGES) {
    ctx.res.setHeader(
      'Cache-Control',
      'public, s-maxage=1800, stale-while-revalidate=59'
    );
  }

  try {
    const apiResData = await apiService.get(
      `${baseUrl}/product-detail/${slug}`,
      '',
      '',
      true
    );

    // const result = await apiService.get<any>(
    //   `allProductReview/${slug}?page=${1}&limit=${5}`
    // );
    const infoData = await apiService.get(`${baseUrl}/information/203`);

    if (![apiResData.code, infoData.code].includes(200)) {
      return {
        notFound: true,
      };
    }

    const data = {
      product: apiResData.data,
      // reviews: result.data.reviews
    };

    return {
      props: {
        data,
        infoData,
        slug,
        error: null,
        isMobile,
      },
    };
  } catch (error) {
    console.error('Error fetching product:', error);
    return {
      props: {
        data: null,
        infoData: null,
        slug: '',
        error: 'Failed to fetch product',
        isMobile,
      },
    };
  }
};

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const ProductReviews: NextPageWithLayout<ProductDetailProps> = ({
  data,
  slug,
  error,
}) => {
  const { product } = data;

  const perOff = (
    ((product.price - (product.special_price - product.flat_off || 0)) /
      product.price) *
    100
  ).toFixed(0);

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!product) {
    return <div>Product not found</div>;
  }

  const categoryName = product?.breadcrumbs?.[product.breadcrumbs?.length - 1]?.text;
  const metaDesc = `Buy ${product.name} Online at ${perOff}% OFF from Wooden Street. Explore our wide range of ${categoryName} Online in India at best prices. ✔Latest Designs ✔Easy EMI ✔Free Shipping Across India`;
  const robots = product.quantity == 0 ? 'NOINDEX, NOFOLLOW' : 'INDEX, FOLLOW';
  // const productSchema = generateProductSchemaReview(product, metaDesc, reviews);

  const hocHeadData = {
    meta: {
      title: `Buy ${product.name} at ${perOff}% OFF Online | Wooden Street`,
      robots: robots,
      keyword: `${product.name}, Buy ${product.name}, Buy ${product.name} Online, Buy ${product.name} Online India, Shop ${product.name}, Shop ${product.name} Online, ${product.name} at Best Price`,
      description: metaDesc,
      image: `${imageBaseUrl}${addCoordinatesToImagePath(product.image, 750, 650)}`,
    },
  };

  return (
    <>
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

      <div className={styles['cust-reviews-section']} id="reviewViewerDiv">
        <div className="container-1240">
          <div className={styles['flexSection']}>
            {/* Left Side */}
            <div className={styles['leftReviews']}>
              <LeftReview product={product} />
            </div>

            {/* Right Side */}
            <div className={styles['rightReviews']}>
              <RightReview product={product} slug={slug} />
            </div>
          </div>
        </div>
      </div>
      {/* {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productSchema,
          }}
        />
      )} */}
    </>
  );
};

ProductReviews.getLayout = function getLayout(page: ReactElement) {
  return <Layout>{page}</Layout>;
};

export default ProductReviews;
