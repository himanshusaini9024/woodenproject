// import React, { useEffect, useState } from 'react';
// // import styles from './style.module.scss';
// import { useDispatch, useSelector } from 'react-redux';
// import { gridView, setGridView } from '@/store/features/viewColumnSlice';
// // const WsModal = dynamic(() => import('@/components/common/WsModal'));
// const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
// // const SortModal = dynamic(() => import('./sort-modal'));
// const CategoryFilterSideBar = dynamic(() => import('./filter-sidebar'));
// import {
//   getApplyMobileFilter,
//   // getFilterProducts,
//   // getIsClearAllFilter,
//   // getActiveFilter,
//   getSelectedFilters,
//   setActiveFilter,
//   setApplyMobileFilter,
//   setIsClearAllFilter,
//   // setPriceRange,
//   setSelectedFilters,
// } from '@/store/features/filterSlice';
// import { RootState } from '@/store';
// import { showFilter, hideFilter } from '@/store/features/mobileFilterSlice';
// import { useRouter } from 'next/router';
// import dynamic from 'next/dynamic';
// // import WsStaticImage from '@/components/common/WsStaticImage';
// import FastModal from '@/layout/components/mobile/HeaderMobile/fast-delivery-modal';
// import { getFastChange, getFastOnOff } from '@/store/features/commonSlice';

// interface CategoryFooterMobileProps {
//   setSortBy: (value: string) => void;
//   sortBy: string;
//   // data: any;
//   // slug: any;
//   // initialFilters?: any;
//   // filterData?: any;
//   // data: React.ReactNode[];
// }
// const CategoryFooterMobile: React.FC<CategoryFooterMobileProps> = ({
//   setSortBy,
//   sortBy,
//   // data = {},
//   // slug = '',
//   // filterData,
//   // initialFilters,
// }) => {
//   const router = useRouter();
//   const { query } = router;
//   const dispatch = useDispatch();
//   const isGridView = useSelector(gridView);
//   // const [sort, setSort] = useState(false);
//   const [count, setCount] = useState(0);
//   const [isExpress, setExpress] = useState(false);
//   const [isModalOpen, setShowModal] = useState(false);
//   const isFastOnOff = useSelector(getFastOnOff);
//   const isFastChange = useSelector(getFastChange);
//   const applyMobileFilter = useSelector(getApplyMobileFilter);
//   const selectedFilters = useSelector(getSelectedFilters);
//   // const handleSortOpen = () => {
//   //   setSort(true);
//   // };
//   // const handleSortClose = () => {
//   //   setSort(false);
//   // };

//   // const handleGridView = () => {
//   //   dispatch(setGridView(!isGridView));
//   // };

//   // const handleFilterOpen = () => {
//   //   dispatch(showFilter({ index: 1 }));
//   // };
//   const handleFilterClose = () => {
//     dispatch(hideFilter());
//     if (!applyMobileFilter) {
//       handleClearAll();
//     }
//   };
//   useEffect(() => {
//     const filter = selectedFilters?.filter;
//     let count = filter?.length > 0 ? filter.split(',')?.length : 0;
//     count += selectedFilters?.brand && selectedFilters.brand !== '' ? 1 : 0;
//     count +=
//       selectedFilters?.discount && selectedFilters.discount !== '' ? 1 : 0;
//     count +=
//       selectedFilters?.pricerange && selectedFilters.pricerange !== '' ? 1 : 0;
//     setCount(count);
//   }, [selectedFilters]);
//   useEffect(() => {
//     const exp = localStorage.getItem('expressSession');
//     if (exp) {
//       const espJson = JSON.parse(exp);
//       setExpress(espJson.isOn);
//     }
//   }, [isFastOnOff, isFastChange]);
//   const handleClearAll = () => {
//     // dispatch(setIsClearAllFilter(true));
//     // dispatch(setApplyMobileFilter(false));
//     // dispatch(
//     //   setSelectedFilters({
//     //     pricerange: '',
//     //     filter: '',
//     //     brand: '',
//     //     order: 'DESC',
//     //     sort: 'p.best_seller',
//     //   })
//     // );
//     // dispatch(setPriceRange({ minValue: 0, maxValue: 0 }));
//     dispatch(hideFilter());
//     router.push(`${query.slug}`);
//   };

//   const handleApply = () => {
//     dispatch(hideFilter());
//     dispatch(setApplyMobileFilter(true));
//     router.push({
//       pathname: `${query.slug}`,
//       query: selectedFilters,
//     });
//   };

//   // useEffect(() => {
//   //   return () => {
//   //     handleClearAll();
//   //   };
//   // }, [slug]);

//   const handleFilterChange = (
//     opt: string,
//     key: string,
//     value?: string,
//     isChecked?: boolean,
//     priceType?: string,
//     filters?: any
//   ) => {
//     dispatch(setIsClearAllFilter(false));
//     dispatch(setActiveFilter(key || 'Sort By'));
//     let sort = selectedFilters.sort || '';
//     let order = selectedFilters.order || '';
//     let discount = selectedFilters.discount || '';
//     let arr: any = [];
//     if (opt == 'sort') {
//       dispatch(setApplyMobileFilter(true));
//       switch (value) {
//         case 'best_seller-desc':
//           (sort = 'p.best_seller'), (order = 'DESC');
//           break;
//         case 'price-asc':
//           (sort = 'p.price_low'), (order = 'ASC');
//           break;
//         case 'price-desc':
//           (sort = 'p.price_high'), (order = 'DESC');
//           break;
//         case 'product_id-desc':
//           (sort = 'p.latest_true'), (order = 'DESC');
//           break;
//         case 'speed_shipping-desc':
//           (sort = 'p.fastShipping_true'), (order = 'DESC');
//       }
//     } else if (opt == 'discount') {
//       dispatch(setApplyMobileFilter(true));
//       discount = value;
//     } else {
//       dispatch(setApplyMobileFilter(false));
//       const oldQuery: any = selectedFilters[opt] || null;
//       arr = oldQuery
//         ? oldQuery.includes(',')
//           ? oldQuery.split(',')
//           : [oldQuery]
//         : [];
//       if (priceType == 'customPriceRange') {
//         arr = arr.filter((val: any) => {
//           const isExist = filters['PRICE RANGE'].some((option: any) => {
//             const priceValue = option?.filter_id
//               .replaceAll(option?.filter_group_id, '')
//               .replaceAll('-', '');
//             return priceValue == val;
//           });
//           return isExist;
//         });
//       }

//       if (!arr.includes(value) && isChecked) {
//         arr.push(value);
//       } else if (arr.includes(value) && !isChecked) {
//         arr = arr.filter((a: any) => a != value);
//       }
//     }
//     interface queryVal {
//       slug?: string;
//       sort?: any;
//       order?: any;
//       discount?: string;
//     }
//     const queryVal: Partial<queryVal> = {
//       ...selectedFilters,
//       [opt]: `${arr.join(',')}`,
//       sort,
//       order,
//       discount,
//     };
//     delete queryVal.slug;
//     if (!sort) {
//       delete queryVal.sort;
//       delete queryVal.order;
//     }
//     if (!discount) {
//       delete queryVal.discount;
//     }
//     dispatch(setSelectedFilters(queryVal));
//     if (opt == 'sort') {
//       handleSortClose();
//       router.push({
//         pathname: `${query.slug}`,
//         query: queryVal,
//       });
//     }
//   };

//   // const scrollToTop = () => {
//   //   window.scrollTo({
//   //     top: 0,
//   //     behavior: 'smooth',
//   //   });
//   // };
//   // const { visible } = useSelector((state: RootState) => state.mobileFilter);
//   const handleToggle = () => {
//     setShowModal(!isModalOpen);
//   };

//   // const listTocolmun = [
//   //   {
//   //     condition: isGridView,
//   //     onClick: handleGridView,
//   //     iconSrc: isGridView
//   //       ? '/images/category-new/filter-grid-icon.svg'
//   //       : '/images/category-new/filter-list-mobile.svg',
//   //     label: isGridView ? 'Grid' : 'List',
//   //     extraClass: styles['grid-button'],
//   //   },
//   //   {
//   //     onClick: handleSortOpen,
//   //     iconSrc: '/images/category-new/sort-icon.svg',
//   //     label: 'Sort',
//   //     extraClass: styles['short-filter'],
//   //   },
//   //   {
//   //     onClick: handleFilterOpen,
//   //     iconSrc: '/images/category-new/filter-icon-mo.svg',
//   //     label: 'Filter',
//   //     extraClass: styles['filter-slide'],
//   //     count: count,
//   //   },
//   // ];
//   return (
//     <>
//       {/* <div className={styles['filter-links-bottom']}>
//         <ul className={styles['filter-links']}>
//           {listTocolmun.map(
//             (
//               { condition = true, onClick, iconSrc, label, extraClass, count },
//               index
//             ) => (
//               <li
//                 key={index}
//                 className={`${styles['filter-list']} ${extraClass} ${condition ? styles['view'] : ''}`}
//                 onClick={onClick}
//               >
//                 <span className={styles['filter_btn']}>
//                   <WsStaticImage
//                     src={iconSrc}
//                     alt="media"
//                     width={22}
//                     height={22}
//                   />
//                   {label}
//                   {count ? (
//                     <span className={styles['toptool']}>{count ?? 0}</span>
//                   ) : null}
//                 </span>
//               </li>
//             )
//           )}
//         </ul>
//       </div> */}

//       {/* <WsModal
//         isOpen={sort}
//         onClose={handleSortClose}
//         noClose
//         position="bottom"
//       >
//         <SortModal
//           handleSortClose={handleSortClose}
//           setSortBy={setSortBy}
//           sortBy={sortBy}
//         />
//       </WsModal> */}
//       <WsSidebar
//         title="Filter"
//         // isOpen={visible}
//         onClose={handleFilterClose}
//         mainSideBarClass="filter-mobile-sidebar"
//         isClear={true}
//         isClearClass="filter-clear"
//         handleClear={handleClearAll}
//       >
//         <CategoryFilterSideBar
//           data={data}
//           slug={slug}
//           isModalOpen={isModalOpen}
//           handleFilterChange={handleFilterChange}
//           handleClose={() => dispatch(hideFilter())}
//           handleApply={handleApply}
//           handleClearAll={handleClearAll}
//           initialFilters={initialFilters}
//           filterData={filterData}
//           handleOpen={handleToggle}
//         />
//       </WsSidebar>
//       <WsSidebar
//         noPad
//         direction="bottom"
//         isOpen={isModalOpen}
//         onClose={handleToggle}
//         up={isExpress ?? false}
//       >
//         <FastModal handleFastClose={handleToggle} isOpen={isModalOpen} />
//       </WsSidebar>
//     </>
//   );
// };

// export default CategoryFooterMobile;
