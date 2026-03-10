import WsStaticImage from '@/components/common/WsStaticImage';
import { apiService } from '@/services/ApiService';
import { throttle } from 'lodash';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useState } from 'react';
import styles from './style.module.scss';
import ViewAs from '@/components/category/filter/view-as';
import Product from '@/components/category/category-products/product';
import { RootState } from '@/store';
import { useSelector } from 'react-redux';

interface BrandProductsProps {
  slug?: string;
  categoryData?: any;
  loading?: boolean;
  hasMore?: boolean;
  data?: any;
  isMobile?: boolean;
  onLoadMore?: () => void;
}

const BrandProducts: React.FC<BrandProductsProps> = ({
  categoryData,
  slug,
  data,
  loading: parentLoading = false,
  hasMore: parentHasMore = true,
  onLoadMore,
  isMobile = false
}) => {
  const router = useRouter();
  const { sort, order } = router.query;

  const [products, setProducts] = useState<any>(categoryData?.products || []);
  const [loading, setLoading] = useState(false);
  const [filterLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [initialLoad, setInitialLoad] = useState(true);
  const cache_product = 20;
  const section_display = categoryData?.category_description?.section_display;

  // Calculate maxPages
  const maxPages = Math.ceil(parseInt(categoryData?.count) / cache_product);
  const fetchData = async (newPage: number) => {
    if (onLoadMore) return; // If parent provides onLoadMore, don't fetch internally

    setLoading(true);
    if (hasMore) {
      try {
        const result = await apiService.get<any>(
          `/brands/${slug}?sort=${sort || 'brand_order'}&order=${order || 'DESC'}&page=${newPage}&limit=${20}`
        );

        if (result?.data?.products?.length === 0) {
          setHasMore(false);
        } else {
          setProducts((prev: any) => [...prev, ...result?.data?.products]);
          setInitialLoad(false);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
        setInitialLoad(false);
      }
    }
  };

  const handleScroll = useCallback(
    throttle(() => {
      const productDiv: HTMLElement | null = document.getElementById(
        'ws-category-products'
      );
      if (productDiv) {
        const { scrollTop, /* scrollHeight, */ clientHeight } =
          document.documentElement;
        if (
          scrollTop + clientHeight >= productDiv.offsetHeight - 350 &&
          !loading &&
          hasMore
        ) {
          setPage((prev) => (prev + 1 >= maxPages ? maxPages : prev + 1)); // Increment page number, ensuring it doesn't exceed maxPages
        }
      }
    }, 200),
    [loading, hasMore]
  );

  const resetState = () => {
    setPage(1);
    setHasMore(true);
    setLoading(false);
    setProducts(categoryData?.products || []);
    // setInitialLoad(true);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (!onLoadMore && page > 1) {
      fetchData(page);
    }
  }, [page, onLoadMore]);

  useEffect(() => {
    setProducts(categoryData?.products || []);
    setInitialLoad(false);
  }, [categoryData?.products]);

  useEffect(() => {
    resetState();
  }, [slug]);

  const viewCol =
    useSelector((state: RootState) => state.viewColumn.value) ||
    (section_display ? (section_display === 4 ? 4 : section_display + 1) : 4);

  const isLoading = filterLoading || loading || parentLoading;
  const noMoreItems = onLoadMore ? !parentHasMore : !hasMore;

  return (
    <div className="category-main" id="ws-brand-products">
      <section id="ws-category-products" className="pt-3 bg-lightgrayColor">
        <div className="container-fluid">
          <div className="block ">
            {/* <div className="hidden lg:block w-[300px]">
              <StickyBox offsetTop={50} offsetBottom={20} className='bg-white shadow-md rounded-radius4'>
                <CategoryFilter
                  data={data}
                  slug={slug}
                  initialFilters={filters}
                  filterData={filterData}
                  isDataLoaded={isDataLoaded}
                />
                <Fastdelivery />
              </StickyBox>
            </div> */}
            <div className="w-full">
              {!isMobile &&
                <div className="flex top-filters items-center justify-end bg-white px-6 py-4 border-b">
                  {/* <div className="w-1/2">
                    <SortByFilter slug={slug} />
                  </div> */}
                  <ViewAs cols={data?.category_description?.section_display} />
                </div>
              }
              <div className={styles['fabric-sofas-view-content']}>
                {filterLoading ? (
                  <div className="wdRow">
                    <div className={styles.loadingContainer}>
                      <WsStaticImage
                        width={160}
                        height={30}
                        alt="Loading..."
                        src={'/images/30.gif'}
                        quality={75}
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <div
                      className={`wdRow wdg-3 wdRow-cols-${viewCol} mt-0 ml-0 pt-3 mr-0 px-2 bg-white`}
                    >
                      {products?.map((product: any, inx: number) => (
                        <Product
                          product={product}
                          key={`${product.id}-${inx}`}
                        />
                      ))}
                    </div>

                    {(isLoading || initialLoad) && (
                      <div className="wdRow">
                        <div className={styles.loadingContainer}>
                          <WsStaticImage
                            width={160}
                            height={30}
                            alt="Loading..."
                            src={'/images/loader.gif'}
                            quality={75}
                          />
                        </div>
                      </div>
                    )}

                    {noMoreItems && products.length > 0 && (
                      <div className="wdRow">
                        <p style={{ textAlign: 'center', padding: '20px' }}>
                          <b>Yay! You have seen it all</b>
                        </p>
                      </div>
                    )}
                  </>
                )}

                {products.length === 0 && !isLoading && (
                  <div className="wdRow">
                    <div className={styles['category-common']}>
                      <div
                        className="col_main FilterResult"
                        id="category-three"
                      >
                        <article id="article" className={styles['not-found']}>
                          <figure>
                            <WsStaticImage
                              className="lazy loaded"
                              src={'/images/not-found-category.svg'}
                              alt="No products found"
                            />
                          </figure>
                          <p>
                            We don't have any items that match your filters.
                          </p>
                        </article>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BrandProducts;
