import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
import { useDispatch, useSelector } from 'react-redux';
import { gridView, setGridView } from '@/store/features/viewColumnSlice';
import { hideFilter, showFilter } from '@/store/features/mobileFilterSlice';
import { RootState } from '@/store';
import { useRouter } from 'next/navigation';
import CategoryFilterSideBar from './filter-sidebar';

const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const SortModal = dynamic(() => import('./sort-modal'));
interface CategoryFooterMobileProps {
  setSortBy: (value: string) => void;
  sortBy: string;
  priceRange: any;
  handleSelection: (value: string) => void;
  filtersApi: any;
  searchTerms: any;
  filters: any;
  isChecked: any;
  transformedFilters: any;
}

const CategoryFooterMobile: React.FC<CategoryFooterMobileProps> = ({
  setSortBy,
  sortBy,
  priceRange,
  handleSelection,
  filtersApi,
  searchTerms,
  filters,
  isChecked,
  transformedFilters,
}) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const isGridView = useSelector(gridView);
  const [sort, setSort] = useState(false);
  const { visible } = useSelector((state: RootState) => state.mobileFilter);

  const handleGridView = () => {
    dispatch(setGridView(!isGridView));
  };

  const handleSortOpen = () => {
    setSort(true);
  };
  const handleSortClose = () => {
    setSort(false);
  };

  const handleFilterOpen = () => {
    dispatch(showFilter({ index: 1 }));
  };

  const handleClearAll = () => {
    router.refresh();
  };
  const handleFilterClose = () => {
    dispatch(hideFilter());
  };
  const listTocolmun = [
    {
      condition: isGridView,
      onClick: handleGridView,
      iconSrc: isGridView
        ? '/images/category-new/filter-grid-icon.svg'
        : '/images/category-new/filter-list-mobile.svg',
      label: isGridView ? 'Grid' : 'List',
      extraClass: styles['grid-button'],
    },
    {
      onClick: handleSortOpen,
      iconSrc: '/images/category-new/sort-icon.svg',
      label: 'Sort',
      extraClass: styles['short-filter'],
    },
    {
      onClick: handleFilterOpen,
      iconSrc: '/images/category-new/filter-icon-mo.svg',
      label: 'Filter',
      extraClass: styles['filter-slide'],
    },
  ];

  return (
    <>
      <div className={styles['filter-links-bottom']}>
        <ul className={styles['filter-links']}>
          {listTocolmun.map(
            (
              { condition = true, onClick, iconSrc, label, extraClass },
              index
            ) => (
              <li
                key={index}
                className={`${styles['filter-list']} ${extraClass} ${condition ? styles['view'] : ''}`}
                onClick={onClick}
              >
                <span className={styles['filter_btn']}>
                  <WsStaticImage
                    src={iconSrc}
                    key={iconSrc}
                    alt="media"
                    width={22}
                    height={22}
                  />
                  {label == "Sort" && <span className={`${styles['toptool']}`} />}
                  {label == "Filter" && Object.values(isChecked).some(val => val && val !== '[]') && <span className={`${styles['toptool']}`} />}
                  {label}
                </span>
              </li>
            )
          )}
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
          setSortBy={setSortBy}
          sortBy={sortBy}
        />
      </WsModal>
      <WsSidebar
        title="Filter"
        isOpen={visible}
        onClose={handleFilterClose}
        mainSideBarClass="filter-mobile-sidebar"
        isClear={true}
        isClearClass="filter-clear"
        handleClear={handleClearAll}
      >
        <CategoryFilterSideBar
          handleClose={handleFilterClose}
          priceRange={priceRange}
          handleSelection={handleSelection}
          handleClearAll={handleClearAll}
          filtersApi={filtersApi}
          searchTerms={searchTerms}
          filters={filters}
          isChecked={isChecked}
          transformedFilters={transformedFilters}
        />
      </WsSidebar>
    </>
  );
};

export default CategoryFooterMobile;
