import { /* debounce, */ throttle } from 'lodash';
import dynamic from 'next/dynamic';
import React, { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import WsStaticImage from '@/components/common/WsStaticImage';
import { RootState } from '@/store';
import styles from './style.module.scss';
const Product = dynamic(() => import('./product'));
const CategoryFilter = dynamic(() => import('../filter'));

interface BrandProductsProps {
  // slug?: string;
  isLoading: boolean;
  categoryData?: any;
  brands: any;
  categories: any;
}
const BrandProducts: React.FC<BrandProductsProps> = ({
  categoryData,
  isLoading,
  brands,
  categories,
}) => {
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [filterLoading, setFilerLoading] = useState(false);
  const [products, setProducts] = useState<any>(categoryData?.products);
  const [products2, setProducts2] = useState<any>(categoryData?.products);
  const viewCol = useSelector((state: RootState) => state.viewColumn.value);
  useEffect(() => {
    setLoading(isLoading);
  }, [isLoading]);
  // const fetchData = async () => {
  //   setLoading(true);
  //   let result: any = {};
  //   result = await apiService.get<any>(
  //     `/brands/${slug}?sort=${sort || 'best_seller'}&order=${order || 'DESC'}&page=${page}&limit=${60}`
  //   );

  //   if (result?.data.products.length === 0) {
  //     setHasMore(false);
  //     setLoading(false);
  //     return;
  //   }
  //   setProducts([...products, ...result?.data.products]);
  //   setLoading(false);
  // };

  // const handleFilterProducts = async () => {
  //   resetState();
  //   let result: any = {};
  //   result = await apiService.get<any>(
  //     `/brands/${slug}?sort=${sort || 'best_seller'}&order=${order || 'DESC'}`
  //   );
  //   setProducts(result?.data.products);
  // };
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
    setPage(1);
  }, [page]);

  useEffect(() => {
    setProducts(categoryData.products);
    setProducts2(categoryData.products);
  }, [categoryData.products]);

  const resetState = async () => {
    setPage(page + 1);
    setHasMore(true);
    setLoading(false);
    setProducts(products2);
  };

  // useEffect(() => {
  //   resetState();
  // }, [slug]);

  const handleFilterChange = (value: any) => {
    window.scrollY > 400 && window.scrollTo({ top: 0, behavior: 'smooth' });
    setFilerLoading(true);
    setPage(page + 1);
    // let sortVal = '';
    // let oderVal = '';
    switch (value) {
      case 'best_seller-desc':
        resetState();
      // router.push(`/brands/${slug}`);
      case 'price-asc':
        // (sortVal = 'price'), (oderVal = 'ASC');
        const low = products?.sort(
          (a: any, b: any) => a.special_price - b.special_price
        );
        setProducts(low);
        break;
      case 'price-desc':
        const high = products?.sort(
          (a: any, b: any) => b.special_price - a.special_price
        );
        setProducts(high);
        // (sortVal = 'price'), (oderVal = 'DESC');
        break;
      case 'product_id-desc':
        // (sortVal = 'product_id'), (oderVal = 'DESC');
        break;
    }
    setFilerLoading(false); // value != 'best_seller-desc' &&router.push(`${slug}/?sort=${sortVal}&order=${oderVal}`).then(() => setFilerLoading(false));
  };

  return (
    <div className="category-main" id="ws-brand-products">
      {!isLoading && (
        <CategoryFilter
          brands={brands}
          data={categoryData}
          categories={categories}
          handleFilterChange={handleFilterChange}
          // sort={sort}
          // order={order}
        />
      )}
      <section
        id="ws-category-products"
        className={`${styles['fabric-sofas-view-section']}`}
      >
        <div className="container-fluid">
          <div className={styles['fabric-sofas-view-content']}>
            {filterLoading || loading ? (
              <div className={`wdRow`}>
                <div
                  style={{
                    display: 'flex',
                    minHeight: '200px',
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
              </div>
            ) : (
              <div className={`wdRow wdg-3 wdRow-cols-${viewCol}`}>
                {products?.map((product: any, inx: any) => {
                  return (
                    <React.Fragment key={inx}>
                      <Product index={inx} product={product} />
                    </React.Fragment>
                  );
                })}
              </div>
            )}
            {/* <div className={`wdRow`}>
                {products?.length == 0 && (
                  <div className={styles['category-common']}>
                    <div className="col_main FilterResult" id="category-three">
                      <article id="article" className={styles['not-found']}>
                        <figure>
                          <WsStaticImage
                            className="lazy loaded"
                            src="/images/not-found-category.svg"
                            alt=""
                          />
                        </figure>
                        <p>We don't have any items that match your filters.</p>
                      </article>
                    </div>
                  </div>
                )}
              </div> */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BrandProducts;
