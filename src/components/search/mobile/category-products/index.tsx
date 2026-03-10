import React, { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { useSelector } from 'react-redux';
import { /* debounce,  */ throttle } from 'lodash';

import styles from './style.module.scss';
const Product = dynamic(() => import('./product'));
import { apiService } from '@/services/ApiService';
import { gridView } from '@/store/features/viewColumnSlice';
import WsStaticImage from '@/components/common/WsStaticImage';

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
  const [page, setPage] = useState(1);
  const { sort, order } = router.query;
  const isGridView = useSelector(gridView);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<any>(categoryData.products);
  // const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    let result: any = {};

    result = await apiService.get<any>(
      `/brands/${slug}?sort=${sort || 'best_seller'}&order=${order || 'DESC'}&page=${page}&limit=${60}`
    );

    const resultedProducts = result?.data?.products;

    if (resultedProducts.length === 0) {
      setHasMore(false);
      setLoading(false);
      return;
    }

    setProducts([...products, ...resultedProducts]);
    setLoading(false);
  };

  // const handleScroll = useCallback(
  //   debounce(() => {
  //     const productDiv: HTMLElement | null = document.getElementById(
  //       'ws-category-products'
  //     );
  //     if (productDiv) {
  //       if (
  //         window.innerHeight + window.scrollY >= productDiv?.offsetHeight - 2 &&
  //         !loading &&
  //         hasMore
  //       ) {
  //         setPage((prev) => prev + 1);
  //       }
  //     }
  //   }, 200),
  //   [loading, hasMore]
  // );

  const handleScroll = useCallback(
    throttle(() => {
      const productDiv: HTMLElement | null = document.getElementById(
        'ws-category-products'
      );
      if (productDiv) {
        const { scrollTop, /* scrollHeight, */ clientHeight } =
          document.documentElement;
        if (
          scrollTop + clientHeight >= productDiv.offsetHeight - 150 &&
          !loading &&
          hasMore
        ) {
          setPage((prev) => prev + 1);
        }
      }
    }),
    [loading, hasMore]
  );

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (page > 1) {
      fetchData();
    }
  }, [page]);

  useEffect(() => {
    setProducts(categoryData.products);
  }, [categoryData.products]);

  useEffect(() => {
    resetState();
  }, []);

  const resetState = async () => {
    setPage(1);
    setHasMore(true);
    setLoading(false);
    setProducts(categoryData.products);
    // setFresh(true);
  };

  useEffect(() => {
    resetState();
  }, [slug]);

  return (
    <>
      <section
        id="ws-category-products"
        className={styles['fabric-sofas-view-section']}
      >
        <div
          className={`wdRow ${isGridView ? 'wdRow-cols-1' : 'wdRow-cols-2'} wdg-1`}
        >
          {products?.map((product: any, inx: any) => {
            return (
              <React.Fragment key={inx}>
                <Product index={inx} product={product} />
              </React.Fragment>
            );
          })}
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
                  // loading="lazy"
                />
              </div>
            )}
            {/* {!hasMore && <p style={{ textAlign: 'center' }}><b>Yay! You have seen it all</b></p>} */}
          </div>
        </div>
      </section>
    </>
  );
};

export default CategoryProductsMob;
