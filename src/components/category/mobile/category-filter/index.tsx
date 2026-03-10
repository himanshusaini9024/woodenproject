import WsStaticImage from '@/components/common/WsStaticImage';
import {
  useMobileFilterPopState,
  usePopStateModal,
} from '@/hooks/useMobileFilter';
import { RootState } from '@/store';
import {
  getApplyMobileFilter,
  // getFilterProducts,
  // getIsClearAllFilter,
  // getActiveFilter,
  getSelectedFilters,
  setActiveFilter,
  setApplyMobileFilter,
  setIsClearAllFilter,
  // setPriceRange,
  setSelectedFilters,
} from '@/store/features/filterSlice';
import { hideFilter, showFilter } from '@/store/features/mobileFilterSlice';
import { gridView, setGridView } from '@/store/features/viewColumnSlice';
import { removeEmptyObjects } from '@/utils/common';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './style.module.scss';
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const FastModal = dynamic(
  () => import('@/layout/components/mobile/HeaderMobile/fast-delivery-modal'),
  { ssr: false }
);
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
const SortModal = dynamic(() => import('./sort-modal'));
const WsPopup = dynamic(() => import('@/components/common/WsPopup'));
const CategoryFilterSideBar = dynamic(() => import('./filter-sidebar'));

interface CategoryFooterMobileProps {
  data: any;
  slug: any;
  initialFilters?: any;
  filterData?: any;
  isDataLoaded?: any;
  // data: React.ReactNode[];
}
const CategoryFooterMobile: React.FC<CategoryFooterMobileProps> = ({
  data = {},
  slug = '',
  filterData,
  initialFilters,
  isDataLoaded,
}) => {
  const router = useRouter();
  const { query } = router;
  const dispatch = useDispatch();
  const isGridView = useSelector(gridView);
  const [sort, setSort] = useState(false);
  const [count, setCount] = useState(0);
  const [isModalOpen, setShowModal] = useState(false);
  const [isModalLoad, setShowModalLoad] = useState(false);
  const applyMobileFilter = useSelector(getApplyMobileFilter);
  const selectedFilters = useSelector(getSelectedFilters);
  const handleSortOpen = () => {
    setSort(true);
  };

  const intialFilter = removeEmptyObjects(data.filters) || {
    'fast delivery': '',
    'PRICE RANGE': [],
    'MORE FILTER': [],
  };
  const [filters, setfilters] = useState(intialFilter);

  useEffect(() => {
    const handleTouchStart = () => {
      setShowModalLoad(true);
      document.removeEventListener('touchstart', handleTouchStart); // remove after first touch
    };

    document.addEventListener('touchstart', handleTouchStart);

    // Cleanup just in case
    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
    };
  }, []);
  const filterProducts = initialFilters;
  const handleSortClose = () => {
    setSort(false);
  };

  const handleGridView = () => {
    dispatch(setGridView(!isGridView));
  };

  const handleFilterOpen = () => {
    dispatch(showFilter({ index: 0 }));
  };
  const handleFilterClose = () => {
    dispatch(hideFilter());
    if (!applyMobileFilter) {
      handleClearAll();
    }
  };
  useEffect(() => {
    const filter = selectedFilters?.filter;
    let count = filter?.length > 0 ? filter.split(',')?.length : 0;
    count += selectedFilters?.brand && selectedFilters.brand !== '' ? 1 : 0;
    count +=
      selectedFilters?.discount && selectedFilters.discount !== '' ? 1 : 0;
    count +=
      selectedFilters?.pricerange && selectedFilters.pricerange !== '' ? 1 : 0;
    setCount(count);
  }, [selectedFilters]);
  const handleClearAll = () => {
    // dispatch(setIsClearAllFilter(true));
    // dispatch(setApplyMobileFilter(false));
    // dispatch(
    //   setSelectedFilters({
    //     pricerange: '',
    //     filter: '',
    //     brand: '',
    //     order: 'DESC',
    //     sort: 'p.best_seller',
    //   })
    // );
    // dispatch(setPriceRange({ minValue: 0, maxValue: 0 }));
    dispatch(hideFilter());
    dispatch(setIsClearAllFilter(true));
    const queryVal: any = {
      ...selectedFilters,
    };
    const sort = queryVal.best_seller;

    // router.push(`${query.slug}`);
    delete queryVal.slug;

    delete queryVal.slug;

    delete queryVal.sort;
    delete queryVal.order;

    delete queryVal.discount;
    delete queryVal.filter;
    // pricerange =&
    delete queryVal.pricerange;
    delete queryVal.brand;
    delete queryVal.discount;
    // dispatch(setActiveFilter('Sort By'));
    // sort = p.best_seller
    queryVal.sort = sort;
    dispatch(setIsClearAllFilter(true));
    dispatch(setSelectedFilters(queryVal));
    // router.push(
    //   {
    //     pathname: `/${query.slug}`,
    //     query: queryVal,
    //   },
    //   undefined,
    //   { shallow: true }
    // );

    window.location.href = `/${query.slug}`;
  };

  const handleApply = () => {
    dispatch(hideFilter());
    dispatch(setApplyMobileFilter(true));
    // router.push({
    //   pathname: `${query.slug}`,
    //   query: selectedFilters,
    // });
    router.push(
      {
        pathname: `/${query.slug}`,
        query: selectedFilters,
      },
      undefined,
      { shallow: true }
    );
    window.scrollTo(0, 0);
  };

  // useEffect(() => {
  //   return () => {
  //     handleClearAll();
  //   };
  // }, [slug]);

  const [selectedGroupss, setSelectedGroupss] = useState<{
    [key: string]: number;
  }>();
  const combinedMap: { [key: string]: number } = {};

  const getCountFromFilters = (filterGroup: string, filterId: string) => {
    // Check for the specific filter group and find the filter count
    const filterGroupData = filterProducts?.data?.filterCount[filterGroup];
    const count = filterGroupData?.[filterId] || 0; // Look up by filter_id
    return count;
  };
  const handleFilterChange = (
    opt: string,
    key: string,
    value?: string,
    isChecked?: boolean,
    priceType?: string
  ) => {
    // dispatch(setIsClearAllFilter(false));

    dispatch(setActiveFilter(key || 'Sort By'));
    let sort = selectedFilters.sort || '';
    let order = selectedFilters.order || '';
    let arr: any = [];
    let discount = selectedFilters.discount || '';

    if (opt == 'sort') {
      switch (value) {
        case 'best_seller-desc':
          ((sort = 'p.best_seller'), (order = 'DESC'));
          break;
        case 'price-asc':
          ((sort = 'p.price_low'), (order = 'ASC'));
          break;
        case 'price-desc':
          ((sort = 'p.price_high'), (order = 'DESC'));
          break;
        case 'product_id-desc':
          ((sort = 'p.latest_true'), (order = 'DESC'));
          break;
        case 'speed_shipping-desc':
          ((sort = 'p.fastShipping_true'), (order = 'DESC'));
      }
    } else if (opt === 'discount') {
      discount = value;
    } else {
      const oldQuery: any = selectedFilters[opt] || null;
      arr = oldQuery
        ? oldQuery.includes(',')
          ? oldQuery.split(',')
          : [oldQuery]
        : [];

      if (opt === 'pricerange') {
        arr = value && isChecked ? [value] : [];
      } else {
        if (priceType == 'customPriceRange') {
          arr = arr.filter((val: any) => {
            const isExist = filters['PRICE RANGE'].some((option: any) => {
              const priceValue = option?.filter_id
                .replaceAll(option?.filter_group_id, '')
                .replaceAll('-', '');
              return priceValue == val;
            });
            return isExist;
          });
        }

        if (!arr.includes(value) && isChecked) {
          arr.push(value);
        } else if (arr.includes(value) && !isChecked) {
          arr = arr.filter((a: any) => a !== value);
        }
      }
    }

    interface queryVal {
      slug?: string;
      sort?: any;
      order?: any;
      discount?: string;
      pricerange?: string;
    }
    const queryVal: any = {
      ...selectedFilters,
      [opt]: `${arr.join(',')}`,
      sort,
      order,
      discount,
    };
    delete queryVal.slug;

    if (!sort) {
      delete queryVal.sort;
      delete queryVal.order;
    }
    if (!discount) {
      delete queryVal.discount;
    }
    if (queryVal?.pricerange) {
      delete queryVal.discount;
    }

    dispatch(setSelectedFilters(queryVal));

    if (opt !== 'sort' && opt !== 'discount' && value?.includes('-')) {
      const groupIds = arr
        .map((val: string) => val.split('-')[0])
        .filter(Boolean);
      const uniqueGroups = Array.from(new Set(groupIds));

      // const matchedFilters: any[] = [];

      // filter_id -> product_count

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      Object.entries(filters).forEach(([_key, filter]: any) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        Object.entries(filter).forEach(([_key1, filter1]: any) => {
          const groupIdStr = filter1.filter_group_id?.toString();

          if (uniqueGroups.includes(groupIdStr)) {
            const index11 = uniqueGroups.indexOf(groupIdStr);
            // matchedFilters.push(filter1);
            if (!filter1.originalId) {
              filter1.originalId = filter1.filter_id.split('-')[1];
            }
            if (index11 == 0) {
              // alert(index11)

              combinedMap[filter1.originalId] = filter1.product_count;
            } else if (index11 == 1 && !combinedMap[filter1.originalId]) {
              const id = filter1.originalId;

              // Check if the ID is already present in selectedGroupss or combinedMap
              const isInState =
                selectedGroupss && selectedGroupss[id] !== undefined;
              const isInCombinedMap =
                combinedMap && combinedMap[id] !== undefined;

              if (!isInCombinedMap) {
                const count = getCountFromFilters('filter', id);
                combinedMap[id] = count;
              } else if (isInState && !isInCombinedMap) {
                // If it's in selectedGroupss but not in combinedMap, we update it
                combinedMap[id] = selectedGroupss[id];
              }
            } else {
              // if (!combinedMap[filter1.originalId]) {
              //   const count = getCountFromFilters('filter', filter1.originalId);
              //   combinedMap[filter1.originalId] = count
              // }
              const id = filter1.originalId;
              const isInState =
                selectedGroupss && selectedGroupss[id] !== undefined;
              const isInCombinedMap =
                combinedMap && combinedMap[id] !== undefined;

              if (!isInCombinedMap) {
                const count = getCountFromFilters('filter', id);
                combinedMap[id] = count;
              } else if (isInState && !isInCombinedMap) {
                // If it's in selectedGroupss but not in combinedMap, update combinedMap
                combinedMap[id] = selectedGroupss[id];
              }
            }
          }
        });
      });

      setSelectedGroupss(combinedMap);
    }
    // router.push(
    //   {
    //     pathname: `/${query.slug}`,
    //     query: queryVal,
    //   },
    //   undefined,
    //   { shallow: true }
    // );
    dispatch(setSelectedFilters(queryVal));
    if (opt == 'sort') {
      handleSortClose();
      router.push({
        pathname: `${query.slug}`,
        query: queryVal,
      });
    }
  };

  const fetchData = async () => {
    // let result;
    // if (data.filterStatus == 0) {
    //   try {
    //     result = await apiService.get<any>(
    //       `category/filters?categoryId=${data.category_id}&remove=${data.remove_filter}&filter_status=${data.filterStatus}`
    //     );
    //     if (!result) {
    //       return;
    //     }
    //     setfilters(removeEmptyObjects(result.data.filters));
    //   } catch (error) {
    //     console.error('fetchData ~ error:', error);
    //   }
    // } else {
    //   setfilters(removeEmptyObjects(data.filters));
    //   dispatch(setIsClearAllFilter(true));
    // }
    setfilters(removeEmptyObjects(data.filters));
    dispatch(setIsClearAllFilter(true));
  };
  if (!intialFilter.hasOwnProperty('fast delivery')) {
    intialFilter['fast delivery'] = '';
  }

  useEffect(() => {
    if (isDataLoaded) {
      fetchData();
    }
  }, [isDataLoaded, data.category_id]);
  useEffect(() => {
    const { pricerange, filter, brand, order, sort } = router.query;
    if (sort === 'p.best_seller') {
      if (
        pricerange === '' &&
        filter === '' &&
        brand === '' &&
        order === 'DESC' &&
        sort === 'p.best_seller'
      ) {
        dispatch(setIsClearAllFilter(true));
      } else {
        dispatch(setIsClearAllFilter(false));
      }
    }
  }, [router.query, dispatch]);
  // const scrollToTop = () => {
  //   window.scrollTo({
  //     top: 0,
  //     behavior: 'smooth',
  //   });
  // };
  const { visible } = useSelector((state: RootState) => state.mobileFilter);
  const handleToggle = () => {
    setShowModal(!isModalOpen);
  };

  useMobileFilterPopState();
  usePopStateModal({
    isOpen: sort,
    onClose: handleSortClose,
  });
  return (
    <>
      <div className={styles['filter-links-bottom']}>
        <ul className={`${styles['filter-links']} `}>
          {/* ${styles['view']} */}
          <li
            className={`${styles['filter-list']} ${styles['grid-button']} ${isGridView ? styles['view'] : ''}`}
          >
            <span
              className={`${styles[isGridView ? 'gridicon' : 'listicon']} ${styles['filter_btn']}`}
              onClick={handleGridView}
            >
              <WsStaticImage
                key={isGridView ? 'grid' : 'list'}
                src={
                  isGridView
                    ? '/images/category-new/filter-grid-icon.svg'
                    : '/images/category-new/filter-list-mobile.svg'
                }
                alt="media"
                width={22}
                height={22}
              />
              {isGridView ? 'Grid' : 'List'}
            </span>
          </li>
          <li
            className={`${styles['filter-list']} ${styles['short-filter']}`}
            onClick={handleSortOpen}
          >
            <span
              className={`${styles['filtertab']} ${styles['filter_btn']} sortbtn`}
            >
              <WsStaticImage
                src={'/images/category-new/sort-icon.svg'}
                alt="media"
                width={22}
                height={22}
              />
              Sort
              <span className={`${styles['toptool']} toptool`}></span>
            </span>
          </li>
          <li
            className={`${styles['filter-list']} ${styles['filter-slide']}`}
            onClick={handleFilterOpen}
          >
            <span
              className={`${styles['filter-call']} ${styles['filter_btn']}`}
            >
              <WsStaticImage
                src={'/images/category-new/filter-icon-mo.svg'}
                alt="media"
                width={22}
                height={22}
              />
              Filter
              {count ? (
                <span className={`${styles['toptool']}`}>{count ?? 0}</span>
              ) : null}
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
        />
      </WsModal>
      <WsSidebar
        title="Filter"
        isOpen={visible}
        onClose={handleFilterClose}
        mainSideBarClass="filter-mobile-sidebar"
        // className={styles['']}
        isClear={true}
        isClearClass="filter-clear"
        handleClear={handleClearAll}
      >
        <CategoryFilterSideBar
          data={data}
          slug={slug}
          isModalOpen={isModalOpen}
          handleFilterChange={handleFilterChange}
          handleClose={() => dispatch(hideFilter())}
          handleApply={handleApply}
          handleClearAll={handleClearAll}
          initialFilters={initialFilters}
          filterData={filterData}
          isDataLoaded={isDataLoaded}
          handleOpen={handleToggle}
          selectedGroupss={selectedGroupss}
        />
        {/* <CategoryFilter
          data={data}
          slug={slug}
          initialFilters={initialFilters}
          filterData={filterData}
          isDataLoaded={isDataLoaded}
        /> */}
      </WsSidebar>
      {isModalLoad && (
        <WsPopup isOpen={isModalOpen} onClose={handleToggle}>
          <FastModal handleFastClose={handleToggle} isOpen={isModalOpen} />
        </WsPopup>
      )}
    </>
  );
};

export default CategoryFooterMobile;
