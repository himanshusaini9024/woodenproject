import { throttle } from 'lodash';
import { useRouter } from 'next/router';
import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import Product from '@/components/category/category-products/product';
import WsStaticImage from '@/components/common/WsStaticImage';
import { apiService } from '@/services/ApiService';
import { gridView } from '@/store/features/viewColumnSlice';
import styles from './style.module.scss';

interface CategoryProductsMobProps {
  data?: any;
  slug?: string;
  categoryData?: any;
}

const CategoryProductsMob: React.FC<CategoryProductsMobProps> = ({
  slug,
  categoryData,
}) => {
  const router = useRouter();
  const { sort, order } = router.query;
  const isGridView = useSelector(gridView);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<any>(categoryData.products);

  const cache_product = 20;

  // Calculate maxPages
  const maxPages = Math.ceil(parseInt(categoryData?.count) / cache_product);

  const fetchData = async () => {
    setLoading(true);
    try {
      const result = await apiService.get<any>(
        `/brands/${slug}?sort=${sort || 'best_seller'}&order=${order || 'DESC'}&page=${page}&limit=20`
      );
      const newProducts = result?.data?.products || [];
      if (result?.code === 404 || newProducts.length === 0) {
        setHasMore(false); // No more products
      } else {
        setProducts((prevProducts) => [...prevProducts, ...newProducts]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle scroll event
  const handleScroll = useCallback(
    throttle(() => {
      const productDiv: HTMLElement | null = document.getElementById(
        'ws-category-products'
      );
      if (productDiv) {
        const { scrollTop, clientHeight } = document.documentElement;
        if (
          scrollTop + clientHeight >= productDiv.offsetHeight - 150 &&
          !loading &&
          hasMore
        ) {
          setPage((prev) => (prev + 1 >= maxPages ? maxPages : prev + 1)); // Increment page number, ensuring it doesn't exceed maxPages
          // setPage((prev) => prev + 1); // Load next page when near bottom
        }
      }
    }, 200),
    [loading, hasMore]
  );

  // Set up scroll listener on component mount
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Fetch new data when page changes
  useEffect(() => {
    if (page > 1) {
      fetchData();
    }
  }, [page]);

  // Reset state when category data changes
  useEffect(() => {
    setProducts(categoryData.products);
    setPage(1);
    setHasMore(true);
    setLoading(false);
  }, [categoryData.products, categoryData.slug]);

  return (
    <>
      <section
        id="ws-category-products"
        className={`${styles['fabric-sofas-view-section']} !px-1.5`}
      >
        <div
          className={`wdRow ${isGridView ? 'wdRow-cols-1' : 'wdRow-cols-2'} wdg-1`}
        >
          {products?.map((product: any, inx: any) => (
            <React.Fragment key={'brand-product-' + inx}>
              <Product product={product} />

            </React.Fragment>
          ))}
          <div className={`wdRow`}>
            {loading && (
              <div
                style={{
                  display: 'flex',
                  minHeight: '400px',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <WsStaticImage
                  width={160}
                  height={30}
                  alt="Loading..."
                  src={'/images/30.gif'}
                  quality={75}
                />
              </div>
            )}
            {!hasMore && !loading && (
              <div
                style={{
                  textAlign: 'center',
                  marginTop: '20px',
                  color: '#999',
                }}
              >
                <p>
                  <b>Yay! You have seen it all</b>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default CategoryProductsMob;
