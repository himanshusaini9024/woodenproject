import CategoryDescription from '@/components/category/category-description';
import CategoryProducts from '@/components/category/category-products';

import CategoryDetail from '@/components/category/detail';
// import FindYouLookingFor from '@/components/category/find-you-looking-for';
import CategoryFooterMobile from '@/components/category/mobile/category-filter';
import EmiPage from '@/components/category/mobile/emi';
import NearestStore from '@/components/category/mobile/nearest-store';
import PopularCategory from '@/components/category/mobile/popular-category';
import ReviewBlock from '@/components/category/reviews';
import TopProducts from '@/components/category/top-products';
import BreadCrumb from '@/components/common/bread-crumb';
import HocHead from '@/components/HOC/HocHead';
import JsonLdRenderer from '@/components/JsonLdRenderer';
import OtherStore from '@/components/store-details/other-store';
import { apiService } from '@/services/ApiService';
import { getStoresPincode } from '@/store/features/storeLocationSlice';
import { buildHocHeadData } from '@/utils/categoryHelpers';
import { saveCustomerJourney } from '@/utils/saveCustomerJourney';
import { useRouter } from 'next/router';
import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import 'react-toastify/dist/ReactToastify.css';
import ChildCategory from './child-category';
import FrequentlyBlockV2 from '@/components/common/FrequentlyBlockV2';

import { trackRecentCategory } from '@/utils/trackRecentProduct';
import { trackEvent } from '@/utils/webEngage';
import ScrollToTopButton from '../common/ScrollTop';
import WsImage from '../common/WsImage';
import OffersMobile from './mobile/offers';
import styles from './style.module.scss';
import CategoryType from './CategoryType';
import BlogCategory from './BlogCategory';
import { trackNitroEvent } from '@/utils/nitro';
//import StoreVideo from './mobile/StoreVideo';

interface CategoryProps {
  slug?: string;
  data?: any;
  id?: string;
  type?: string;
  isMobile?: boolean;
  initQuery?: any;
  filters?: any;
  filterData?: any;
}

const Category: React.FC<CategoryProps> = ({
  slug,
  data,
  id,
  isMobile,
  initQuery,
  filters,
  filterData: initialFilterData,
}) => {
  const pincode = useSelector(getStoresPincode);
  const hocHeadData = buildHocHeadData(data);
  const router = useRouter();
  const { query } = router;
  const [filterData, setFilterData] = useState(initialFilterData || []);
  const { pricerange, filter, brand, order, sort } = router.query;
  const [hasMorePrdocuts, setHasMorePrdocuts] = useState(true);
  const productsSectionRef = useRef<HTMLDivElement | null>(null);
  const breadcrumbs = data?.breadcrumb ? JSON.parse(data.breadcrumb) : [];
  const isFilterActive = filterData && Object.keys(filterData).length !== 0;
  useEffect(() => {
    const fetchFilteredProducts = async () => {
      // Construct payload based on query
      let filterProducts: any = null;
      const { pricerange, filter, brand, order, sort, discount } = query;

      const shouldCallApi =
        query.type !== 'search' ||
        pricerange ||
        filter ||
        brand ||
        order ||
        discount ||
        sort;

      if (
        Object.keys(query).length > 1 &&
        shouldCallApi &&
        ((filter && filter.length > 0) ||
          (brand && brand.length > 0) ||
          (sort && sort != 'p.best_seller') ||
          (pricerange && pricerange !== '') ||
          (discount && discount.length > 0))
      ) {
        const requestPayload: any = {
          filter,
          brand,
          order,
          sort,
          discount,
        };
        //alert(filter.length)
        // 🔁 Transform pricerange from string (e.g., "0-49999") to [{min: "0", value: "49999"}]
        if (pricerange) {
          const priceRangesArray = pricerange
            ?.split(',')
            .map((range: string) => {
              const [min, max] = range.split('-');
              return {
                min: min || '',
                value: max || '',
              };
            });

          requestPayload.pricerange = priceRangesArray;
        }

        try {
          // Make API call to get the filtered products
          const apiResData: any = await apiService.post(
            `applyFilter?category_id=${id}`,
            requestPayload
          );
          // Now properly assign the products data from the API response
          if (apiResData?.data?.products?.rows) {
            filterProducts = apiResData.data.products.rows; // Assign fetched data from 'rows'
          }

          // Ensure filterData is populated correctly from filterProducts
          if (
            filterProducts &&
            Array.isArray(filterProducts) &&
            filterProducts.length > 0
          ) {
            setFilterData(apiResData?.data);
          } else {
            filterProducts = apiResData.data.products.rows; // Assign fetched data from 'rows'
            setFilterData(apiResData?.data);

            console.error('filterProducts is not an array or is empty');
          }

          if (productsSectionRef.current) {
            const elementTop =
              productsSectionRef.current.getBoundingClientRect().top;
            const scrollTop =
              window.pageYOffset || document.documentElement.scrollTop;

            window.scrollTo({
              top: elementTop + scrollTop - 100, // subtract 100px for offset
              behavior: 'smooth',
            });
          }
          setHasMorePrdocuts(false);
        } catch (error) {
          console.error('Error while fetching products:', error);
        }
      } else {
        // alert(0)
        if (
          data &&
          data?.products?.length > 0 &&
          sort &&
          sort?.trim() == 'p.best_seller'
        ) {
          data.filterStatus = 1;
          if (productsSectionRef.current) {
            const elementTop =
              productsSectionRef.current.getBoundingClientRect().top;
            const scrollTop =
              window.pageYOffset || document.documentElement.scrollTop;

            window.scrollTo({
              top: elementTop + scrollTop - 100, // subtract 100px for offset
              behavior: 'instant',
            });
          }
        }
      }
    };

    fetchFilteredProducts();
  }, [query]); // Add dependencies to re-run when `query` changes

  // fbq + dataLayer tracking
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }

    if (typeof window.webengage !== 'undefined' && window.webengage) {
      const webengageData = {
        category_id: data?.category_id,
        keyword: data?.keyword,
        name: data?.name,
        parent_category: data?.parent_name,
        product_count: data?.product_count,
      };
      trackEvent('Category Viewed', webengageData);
    }
    if (typeof window.nitro !== 'undefined' && window.nitro) {
      const nitroData = {
        category_id: data?.category_id,
        keyword: data?.keyword,
        name: data?.name,
        parent_category: data?.parent_name,
        product_count: data?.product_count,
        url: window.location.href,
        domain: window.location.hostname,
      };

      trackNitroEvent('category_view', {
        ...nitroData,
      });
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: 'pageview',
        page: `${process.env.NEXT_PUBLIC_BASE_URL}/${slug}`,
      });
    }
  }, [slug]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const breadcrumbString = breadcrumbs
        ?.map((item: any) => item?.text)
        .filter(Boolean)
        .join(' > ');

      // Initialize only if not already initialized
      if (
        typeof window.UnbxdAnalyticsConf !== 'object' ||
        window.UnbxdAnalyticsConf === null
      ) {
        window.UnbxdAnalyticsConf = {};
      }

      window.UnbxdAnalyticsConf.page = breadcrumbString;
      window.UnbxdAnalyticsConf.page_type = 'BOOLEAN';

      //console.log("Unbxd analytics setup Done", breadcrumbString);
    } catch (err) {
      console.error('Unbxd analytics setup failed', err);
    }
  }, [slug]);

  useEffect(() => {
    if (data?.category_id) {
      trackRecentCategory(data.category_id);
      saveCustomerJourney(data.category_id.toString(), 'category');
    }
  }, [data?.category_id]);

  const isBestSellerRoute =
    pricerange === '' &&
    filter === '' &&
    brand === '' &&
    order === 'DESC' &&
    sort === 'p.best_seller';
  const [productCount, setProductCount] = useState<number | undefined>(
    data?.product_count
  );

  useEffect(() => {
    const { pricerange, filter, brand, order, sort } = router.query;

    const hasFilters = pricerange || filter || brand || order || sort;
    if (isBestSellerRoute) {
      setProductCount(data?.product_count);
    } else if (hasFilters && filterData?.products?.rows?.length) {
      setProductCount(filterData.products.rows.length);
    } else {
      setProductCount(data?.product_count);
    }
  }, [isBestSellerRoute, filterData, data, router.query]);

  const cateImagem = {
    13: "sofa-banner-m.jpg",
    108: "sofa-banner-m.jpg",
    5425: "mobile.png"
  };
  const cateImaged = {
    13: "sofa-banner.jpg",
    108: "sofa-banner.jpg",
    5425: "mega-christmas-sale.jpg"
  };
  return (
    <>
      <HocHead seo={hocHeadData} />
      {isMobile ? (
        <div className={styles['category-wrapper']}>
          <BreadCrumb addHome data={{ breadcrumbs }} />
          {id == '13' || id == '108' || id == '5425' ? (
            <div className="flex justify-center">
              <WsImage
                src={`data/ws-nextjs/homenew-production/weekendsale/${cateImagem[id]}?v=1`}
                alt="weekend deal"
                title="weekend deal"
                quality={75}
                width="1400"
                height="700"
              />
            </div>
          ) : null}
          <EmiPage />
          <CategoryDetail
            data={data}
            isFilter={isFilterActive}
            productCount={productCount}
          />
          {/* <StoreVideo /> */}
          <div className="category-main">
            <ChildCategory data={data} isMobile={isMobile} />
            {/* <CategoryProductsMob categoryData={data} slug={slug} categoryId={id} initQuery={initQuery} initialFilters={filters} /> */}
            <CategoryProducts
              categoryData={data}
              categoryId={id}
              slug={slug}
              initQuery={initQuery}
              filters={filters}
              data={data}
              filterData={filterData}
              isDataLoaded={true}
              isMobile={true}
            />
            {id == '91' && <CategoryType />}
            {id == '91' && <BlogCategory />}

            {/* <Test categoryId={id} /> */}
          </div>
          {/* <RecentlyViewed /> */}
          <div className="content-common">
            <CategoryDescription content={data.category_description} />
            <TopProducts data={data} categoryId={id} />
            {/* <Faq data={data.category_faq} /> */}
          </div>
          <FrequentlyBlockV2 data={data.category_faq} />
          <PopularCategory />
          <ReviewBlock reviews={data.topProductReview} category={data.name} />
          {pincode ? <OtherStore /> : <NearestStore />}
          <OffersMobile />
          <CategoryFooterMobile
            data={data}
            slug={slug}
            initialFilters={filters}
            filterData={filterData}
            isDataLoaded={true}
          />
        </div>
      ) : (
        <>
          {/* {isLoading && <CategorySkeleton />} */}

          {/* <div
            className={`${styles['category-summery-wrapper']} ${styles[isLoading ? 'd-none' : 'visible']}`}
          > */}
          <div
            className={`${styles['category-summery-wrapper']} ${styles['visible']}`}
          >
            <BreadCrumb addHome data={{ breadcrumbs }} />
            {id == '13' || id == '108' || id=='5425' ? (
              <div className="flex justify-center container-fluid">
                <WsImage
                  src={`data/ws-nextjs/homenew-production/weekendsale/${cateImaged[id]}?v=2`}
                  alt="weekend deal"
                  title="weekend deal"
                  quality={75}
                  width="1400"
                  height="700"
                />
              </div>
            ) : null}
            <section
              className={styles.fabricsofasection}
              style={{
                minHeight: data?.categoryList?.length > 0 ? '315px' : 'auto',
              }}
            >
              <div className="container-fluid">
                <CategoryDetail
                  data={data}
                  isFilter={isFilterActive}
                  productCount={productCount}
                />
                <ChildCategory data={data} />
              </div>
            </section>
          </div>
          <div className="category-main" ref={productsSectionRef}>
            <CategoryProducts
              categoryData={data}
              categoryId={id}
              slug={slug}
              initQuery={initQuery}
              filters={filters}
              data={data}
              filterData={filterData}
              isDataLoaded={true}
              isMobile={false}
              hasMorePrdocuts={hasMorePrdocuts}
            />

            {/* <RecentlyViewed /> */}
            {/* <FindYouLookingFor data={data} categoryId={id} /> */}
            {id == '91' && <CategoryType />}
            {id == '91' && <BlogCategory />}

            <div
              className="content-common py-5 md:py-12"
              style={{
                minHeight: data?.category_description?.description
                  ? '440px'
                  : 'auto',
              }}
            >
              <div className='container-fluid'>
                <TopProducts data={data} categoryId={id} />
                <CategoryDescription content={data.category_description} />

              </div>
            </div>
            <FrequentlyBlockV2 data={data.category_faq} />
            <ReviewBlock reviews={data.topProductReview} category={data.name} />
            <OtherStore />
            <ScrollToTopButton />
          </div>
        </>
      )}
      <JsonLdRenderer jsonLdData={hocHeadData?.jsonLdData} />
    </>
  );
};

export default Category;
