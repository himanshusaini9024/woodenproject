import React, { useState } from 'react';
import { useRouter } from 'next/router';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import { gridView, setGridView } from '@/store/features/viewColumnSlice';
import WsStaticImage from '@/components/common/WsStaticImage';
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const SortModal = dynamic(() => import('./sort-modal'));

interface CategoryFooterMobileProps {
  data: any;
  slug: any;
  // data: React.ReactNode[];
}
const CategoryFooterMobile: React.FC<CategoryFooterMobileProps> = ({
  slug,
}) => {
  const router = useRouter();
  const { sort: filterSort, order } = router.query;
  const dispatch = useDispatch();
  const isGridView = useSelector(gridView);
  const [sort, setSort] = useState(false);
  const handleSortOpen = () => {
    setSort(true);
  };
  const handleSortClose = () => {
    setSort(false);
  };

  const handleGridView = () => {
    dispatch(setGridView(!isGridView));
  };

  const handleFilterChange = (value: any) => {
    let sortVal = '';
    let oderVal = '';
    switch (value) {
      case 'best_seller-desc':
        router.push(`/brands/${slug}`);
      case 'price-asc':
        (sortVal = 'price'), (oderVal = 'ASC');
        break;
      case 'price-desc':
        (sortVal = 'price'), (oderVal = 'DESC');
        break;
      case 'product_id-desc':
        (sortVal = 'product_id'), (oderVal = 'DESC');
        break;
    }
    value != 'best_seller-desc' &&
      router.push(`${slug}/?sort=${sortVal}&order=${oderVal}`);
    handleSortClose();
  };

  // const scrollToTop = () => {
  //   window.scrollTo({
  //     top: 0,
  //     behavior: 'smooth',
  //   });
  // };

  return (
    <>
      <div className={styles['filter-links-bottom']}>
        <ul className={`${styles['filter-links']} `}>
          {/* ${styles['view']} */}
          <li
            className={`${styles['filter-list']} ${styles['grid-button']} ${isGridView ? styles['view'] : ''}`}
          >
            {isGridView ? (
              <span
                className={`${styles['gridicon']} ${styles['filter_btn']}`}
                onClick={handleGridView}
              >
                <WsStaticImage
                  src={'/images/category-new/filter-grid-icon.svg'}
                  alt="media"
                  width={22}
                  height={22}
                  quality={75}
                />
                Grid
              </span>
            ) : (
              <span
                className={`${styles['listicon']} ${styles['filter_btn']}`}
                onClick={handleGridView}
              >
                <WsStaticImage
                  src={'/images/category-new/filter-list-mobile.svg'}
                  alt="media"
                  width={22}
                  height={22}
                  quality={75}
                />
                List
              </span>
            )}
          </li>
          <li
            className={`${styles['filter-list']} ${styles['short-filter']}`}
            onClick={handleSortOpen}
          >
            <span className={`${styles['filtertab']} ${styles['filter_btn']}`}>
              <WsStaticImage
                src={'/images/category-new/sort-icon.svg'}
                alt="media"
                width={22}
                height={22}
                quality={75}
              />
              Sort
            </span>
          </li>
        </ul>
      </div>
      <WsModal
        isOpen={sort}
        onClose={handleSortClose}
        noClose
        position="bottom"
      >
        <SortModal
          handleSortClose={handleSortClose}
          handleFilterChange={handleFilterChange}
          sort={filterSort}
          order={order}
        />
      </WsModal>
    </>
  );
};

export default CategoryFooterMobile;
