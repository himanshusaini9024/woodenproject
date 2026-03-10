import WsStaticImage from '@/components/common/WsStaticImage';
import { apiService } from '@/services/ApiService';
import { AppDispatch, RootState } from '@/store';
import {
  getExpressStock,
  getFastChange,
  getFastOnOff,
} from '@/store/features/commonSlice';
import {
  filterCategories,
  getFilterProducts,
  getIsClearAllFilter,
  getSelectedFilters,
  setIsClearAllFilter,
  setPriceRange,
  setSelectedFilters,
} from '@/store/features/filterSlice';
import {
  hideLogin,
  showLoginModal,
  showSignUp,
} from '@/store/features/loginSlice';
import { UnknownAction } from '@reduxjs/toolkit';
import { getCookie } from 'cookies-next';
import { useRouter } from 'next/router';
import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import StickyBox from 'react-sticky-box';
import CategoryFilter from '../filter';
import ViewAs from '../filter/view-as';
// import Filterleft from '../filter-left/Filter-left';
import { gridView } from '@/store/features/viewColumnSlice';
import HotSellers from '../hot-sellers';
// import WsStore from '../ws-store/WsStore';
import Product from './product';
import { Loading, NoProducts } from './ProductUIHelpers';
import SortByFilter from './SortByFilter';
import StoreOfferStrip from '@/components/strips/StoreOfferStrip';
import NewCustomerCTA from '@/components/common/NewCustomerCTA';
import StoreVideo from '../mobile/StoreVideo';
import LazyLoadComponent from '@/components/lazyLoad/lazyLoad';

interface CategoryProductsProps {
  categoryId?: string;
  slug?: string;
  categoryData?: any;
  initQuery?: any;
  filters?: any;
  data?: any;
  filterData?: any;
  isDataLoaded?: any;
  isMobile?: boolean;
  hasMorePrdocuts?: boolean;
}

const CategoryProducts: React.FC<CategoryProductsProps> = ({
  categoryData,
  categoryId,
  slug,
  initQuery,
  filters,
  data,
  filterData,
  isDataLoaded,
  hasMorePrdocuts = false,
  isMobile = false,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [page, setPage] = useState(1);
  const isGridView = useSelector(gridView);
  const scrollRestored = useRef(false);
  const router = useRouter();
  const query = router.query;
  const pathname = router.pathname;
  const [hasMore, setHasMore] = useState(hasMorePrdocuts);
  const [loading, setLoading] = useState(false);
  const isFastOnOff = useSelector(getFastOnOff);
  const isFastChange = useSelector(getFastChange);
  const isClearAll = useSelector(getIsClearAllFilter);
  const filterProducts = useSelector(getFilterProducts);
  const selectedFilters = useSelector(getSelectedFilters);
  const [newClearPage, setNPage] = useState(0);
  const [apiPage, setApiPage] = useState<any>(2);
  const [checkPage, setcheckPage] = useState<any>(0);
  const [isbackScroll, setIsisbackScroll] = useState(0);

  const savedProducts =
    typeof window !== 'undefined' ? sessionStorage.getItem('products') : null;
  const savedData = savedProducts
    ? JSON.parse(savedProducts)
    : { products: [], slug: '' };

  const [products, setProducts] = useState<any>(() => {
    if (savedData?.slug === slug && savedData?.products?.length > 0) {
      return savedData.products;
    }
    return categoryData?.products || [];
  });

  const [productAll, setProductAll] = useState<any>(categoryData?.products);
  const section_display = categoryData?.category_description?.section_display || 3;

  useEffect(() => {
    const cleanSlug = slug?.trim();
    const savedSlug = savedData?.slug?.trim();
    if (savedSlug !== cleanSlug) {
      sessionStorage.removeItem('categoryScrollPosition');
      sessionStorage.removeItem('products');
      sessionStorage.removeItem('slug');
      sessionStorage.removeItem('productspage');
      // sessionStorage.removeItem('backScroll');
    }
  }, []);

  const saveScrollPosition = useCallback(() => {
    setLoading(true);
    const position = window.scrollY;
    sessionStorage.setItem('categoryScrollPosition', position.toString());
    sessionStorage.setItem('products', JSON.stringify({ products, slug }));
    sessionStorage.setItem('productspage', apiPage);
    sessionStorage.setItem('backScroll', '1');
    setLoading(false);
  }, [products]);

  const restoreScrollPosition = useCallback(() => {
    const savedPosition = sessionStorage.getItem('categoryScrollPosition');
    const savedData = sessionStorage.getItem('products');
    const scrollY = parseInt(savedPosition || '0', 10);

    if (savedData && savedPosition && !scrollRestored.current) {
      const { products: parsedProducts, slug: savedSlug } =
        JSON.parse(savedData);
      if (savedSlug === slug) {
        // setLoading(true)
        setProducts(parsedProducts);
        scrollRestored.current = true;

        const observer = new MutationObserver(() => {
          if (document.body.scrollHeight > scrollY + window.innerHeight) {
            observer.disconnect();
            // window.scrollTo({
            //   top: scrollY + 138,  // Add 138px offset here
            //   behavior: 'smooth',  // Smooth scroll effect
            // });

            sessionStorage.removeItem('categoryScrollPosition');
            sessionStorage.removeItem('products');
            sessionStorage.removeItem('slug');
            // sessionStorage.removeItem('backScroll');

            // sessionStorage.removeItem('productspage');
          }
        });

        observer.observe(document.body, {
          childList: true,
          subtree: true,
        });
        // setLoading(false)
      }
    }
  }, [slug]);

  useEffect(() => {
    const savedData = sessionStorage.getItem('products');
    if (savedData) {
      const { products: parsedProducts } = JSON.parse(savedData);
      if (parsedProducts?.length <= products?.length && products?.length > 0) {
        const savedPosition = sessionStorage.getItem('categoryScrollPosition');
        setIsisbackScroll(1);
        if (isbackScroll == 1) {
          fetchData();
          sessionStorage.removeItem('backScroll');
        }

        if (savedPosition) {
          // setLoading(true)
          // requestAnimationFrame(() => {
          //   window.scrollTo({
          //     top: parseInt(savedPosition),
          //     behavior: 'auto',
          //   });
          // });
          // setLoading(false)
        }
      }
    }
  }, [products, slug]);

  useEffect(() => {
    if (loading && isMobile) {
      document.body.classList.add('body--loading');
      // const timeout = setTimeout(() => {
      // document.body.style.overflow = 'hidden';
      // }, 100); // slight delay avoids flicker

      // return () => clearTimeout(timeout);
    } else {
      document.body.classList.remove('body--loading');
      document.body.style.overflow = '';
    }

    // return () => {
    //   // clearTimeout(timeout);
    //   document.body.style.overflow = ''; // ensure unlock on cleanup
    //   document.body.classList.remove('body--loading');
    // };
  }, [loading, isMobile]);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    router.beforePopState(({ url, as, options }) => {
      console.log('🚀 ~ checkPage:', checkPage);
      saveScrollPosition();
      return true;
    });

    const handleRouteComplete = () => {
      restoreScrollPosition();
    };

    router.events.on('routeChangeComplete', handleRouteComplete);

    return () => {
      router.events.off('routeChangeComplete', handleRouteComplete);
      router.beforePopState(() => true);
    };
  }, [router, saveScrollPosition, restoreScrollPosition]);

  const handleProductClick = useCallback(() => {
    saveScrollPosition();
  }, [saveScrollPosition]);

  const storeViewCol = useSelector(
    (state: RootState) => state.viewColumn.value
  );
  const viewCol = isMobile ? 2 : storeViewCol || section_display;

  const cache_product =
    categoryData?.cache_product > 0 ? categoryData?.cache_product : 12;
  const maxPages = Math.ceil(
    parseInt(categoryData?.product_count) / cache_product
  );

  const fetchData = async () => {
    const prevScrollY = window.scrollY;
    setLoading(true);
    let result: any = {};
    let resultedProducts: any;
    const cacheLimit =
      categoryData.cache_product && categoryData.cache_product > 0
        ? categoryData.cache_product
        : 12;
    const defaultLimit = cacheLimit;
    const limit = defaultLimit;
    //const offset = defaultLimit;
    const isSpecificRouteGoogle =
      query.utm_source || query.tw_source || query.srsltid;
    const isSpecificRoute =
      query.order === 'DESC' &&
      query.sort === 'p.best_seller' &&
      !query.pricerange &&
      !query.filter &&
      !query.brand;

    if (isClearAll || isSpecificRouteGoogle) {
      // if (isSpecificRoute && newClearPage !== 1) {
      //   setApiPage(2)

      // }

      setApiPage(apiPage - 1);
      let p = apiPage;
      if (apiPage == 1) {
        p = 3;
      }

      const pagerestore = sessionStorage.getItem('productspage');
      if (pagerestore !== null && isbackScroll == 1) {
        p = pagerestore;
        setIsisbackScroll(0);
      }
      result = await apiService.get<any>('category/productsList', categoryId, {
        page: p,
        limit: limit,
        //...(apiPage === 2 && { offset }),
        priceRangeString: categoryData?.priceRangeString,
      });

      if (isSpecificRoute && newClearPage !== 1) {
      } else {
        setApiPage((Number(result?.data.products?.page) || 0) + 1);
        setcheckPage((Number(result?.data.products?.page) || 0) + 1);
      }

      /// keep it diffrerent only
      if (result?.data.products?.rows.length === 0) {
        sessionStorage.removeItem('productspage');
        setHasMore(false);
        setLoading(false);
        return;
      } else if (result?.data?.products?.rows.length < cacheLimit) {
        // setHasMore(false);
        setLoading(false);
        // return;
      }
      resultedProducts = [...products, ...result?.data.products?.rows];
    } else {
      dispatch(
        filterCategories({
          id: categoryId,
          data: selectedFilters,
          page: page,
          limit: 60,
        }) as unknown as UnknownAction
      );
      if (selectedFilters && Object.keys(selectedFilters).length > 0) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setHasMore(false);

      resultedProducts = filterProducts?.products?.rows;
    }

    if (isSpecificRoute && newClearPage !== 1) {
      setProducts(data?.products);
      setProductAll(data?.products);
      setNPage(1);
      // setIsisbackScroll(0)

      // resultedProducts=[data?.prod]
    } else {
      setProducts(resultedProducts);
      setProductAll(resultedProducts);
      const backScroll = sessionStorage.getItem('backScroll') === '1';

      if (backScroll && scrollY) {
        const html = document.documentElement;
        const originalScrollBehavior = html.style.scrollBehavior;
        html.style.scrollBehavior = 'auto'; // disable smooth scroll

        window.scrollTo(0, prevScrollY); // instant jump

        html.style.scrollBehavior = originalScrollBehavior; // restore

        sessionStorage.removeItem('scrollY');
        sessionStorage.removeItem('backScroll');

        // }, 50);
      }
      setLoading(false);
    }
    setLoading(false);

    const currentPage = Number(result?.data?.products?.page) || 0;
    if (currentPage >= maxPages) {
      setHasMore(false);
    } else {
      setHasMore(true);
    }
  };

  const setExpressStock = useCallback(() => {
    if (loading) return;

    setLoading(true);
    const exp = localStorage.getItem('expressSession');

    if (exp && JSON.parse(exp)?.isOn) {
      const espJson = JSON.parse(exp);

      const code = products?.map((x: any) =>
        x?.material_code?.replace(/^0+/, '')
      );
      const post = {
        plant: espJson.plant,
        matcode: code.toString(),
      };

      dispatch(getExpressStock(post)).then((res: any) => {
        if (res?.payload?.code === 200) {
          const mcode = res?.payload.data.data.map((x: any) => x.matcode);

          const expressArr: any[] = [];
          const normalArr: any[] = [];
          products.forEach((p: any) => {
            const mc = p?.material_code?.replace(/^0+/, '');
            if (mcode.includes(mc)) expressArr.push(p);
            else normalArr.push(p);
          });

          setProducts([...expressArr, ...normalArr]);
        }
        setLoading(false);
      });
    } else {
      setProducts(productAll);
      setLoading(false);
    }
  }, [dispatch, products, productAll, loading]);

  useEffect(() => {
    setExpressStock();
  }, [isFastOnOff, isFastChange]);

  const handleScroll = useCallback(() => {
    const productDiv = document.getElementById('ws-category-products');

    if (productDiv) {
      const isSpecificRouteGoogle =
        query.utm_source || query.tw_source || query.srsltid;

      const { scrollTop, clientHeight } = document.documentElement;
      const isSpecificRoute =
        query.order === 'DESC' &&
        query.sort === 'p.best_seller' &&
        !query.pricerange &&
        !query.filter &&
        !query.brand;
      if (
        (scrollTop + clientHeight >= productDiv.offsetHeight - 450 &&
          !loading &&
          hasMore &&
          isClearAll &&
          Object.keys(query).length <= 1) ||
        isSpecificRouteGoogle
      ) {
        setPage(apiPage + 1);

        // setPage((prev) => (prev + 1 >= maxPages ? maxPages : prev + 1));
      } else if (
        scrollTop + clientHeight >= productDiv.offsetHeight - 450 &&
        !loading &&
        hasMore &&
        isClearAll &&
        isSpecificRoute
      ) {
        setPage(apiPage + 1);
      }
    }
  }, [loading, hasMore, isClearAll, query, setPage]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setHasMore(hasMorePrdocuts);
  }, [hasMorePrdocuts]);

  const setInitialFilters = async () => {
    resetState();
    dispatch(setIsClearAllFilter(false));
    dispatch(
      setSelectedFilters({
        pricerange: query.pricerange,
        filter: query.filter,
        brand: query.brand,
        order: query.order,
        sort: query.sort,
        discount: query.discount,
      })
    );
    if (query.pricerange) {
      const priceRange: any = query.pricerange;
      let arr = priceRange
        ? priceRange.includes(',')
          ? priceRange.split(',')
          : [priceRange]
        : [];
      arr = arr.find((val: any) => {
        const isExist = filters['PRICE RANGE']?.some((option: any) => {
          const priceValue = option?.filter_id
            .replaceAll(option?.filter_group_id, '')
            .replace('-', '');
          return priceValue == val;
        });
        return !isExist;
      });
      if (arr) {
        const range = arr.split('-');
        dispatch(
          setPriceRange({
            minValue: Number(range[0]),
            maxValue: Number(range[1]),
          })
        );
      }
    }
  };

  useEffect(() => {
    const isSpecificRoute =
      query.order === 'DESC' &&
      query.sort === 'p.best_seller' &&
      !query.pricerange &&
      !query.filter &&
      !query.brand;
    const isSpecificRouteGoogle =
      query.utm_source || query.tw_source || query.srsltid;

    if (
      page > 1 &&
      page - 1 <= maxPages &&
      isClearAll &&
      Object.keys(query).length <= 1 &&
      !isSpecificRouteGoogle &&
      !isSpecificRoute
    ) {
      if (hasMore) {
        fetchData();
      }
    }
    // if (page <= 1) {
    //   alert(9)
    //   setProducts(categoryData?.products);
    // }
    if (
      page >= 1 && // <= changed from > to >=
      page - 1 <= maxPages &&
      (isSpecificRoute || isSpecificRouteGoogle)
    ) {
      if (hasMore) {
        fetchData();
      }
    }
  }, [isClearAll, page]);

  const resetState = async () => {
    setPage(1);
    setHasMore(true);
    setLoading(false);
  };

  useEffect(() => {
    if (Object.keys(query).length <= 1) {
      resetState();
      handleClearAll();
    }
  }, [query]);

  useEffect(() => {
    if (Object.keys(initQuery).length > 1) {
      setInitialFilters();
    }
  }, [initQuery]);

  useEffect(() => {
    resetState();
  }, [slug]);

  useEffect(() => {
    const backScroll = sessionStorage.getItem('backScroll') == '1';
    if (!backScroll) {
      resetState();
    } else {
    }
  }, [router.asPath]);

  const shouldShowSaleStrip = (index: number) => {
    if (isMobile) {
      return index == 13;
    } else {
      switch (viewCol) {
        case 2:
          return (index + 1) % 8 === 0;
        case 3:
          return (index + 1) % 9 === 0;
        case 4:
          return (index + 1) % 8 === 0;
        case 5:
          return (index + 1) % 10 === 0;
        default:
          return false;
      }
    }
  };

  const shouldShowStoreBanner = (index: number) => {
    if (isMobile) {
      return false; // no banner on mobile (or adjust if needed)
    }
    const pos = index + 1; // 1-based index

    switch (viewCol) {
      case 2:
        return pos === 24 || pos === 25;
      case 3:
        return pos === 24 || pos === 26 || pos === 25;
      default:
        return false;
    }
  };
  const handleClearAll = () => {
    dispatch(setIsClearAllFilter(true));
    dispatch(
      setSelectedFilters({
        discount: '',
        pricerange: '',
        filter: '',
        brand: '',
        order: 'DESC',
        sort: 'p.best_seller',
      })
    );
    dispatch(setPriceRange({ minValue: 0, maxValue: 0 }));
  };
  const openOffer = (e: any) => {
    e.preventDefault();
    if (!getCookie('woodenstreetUserAuthToken')) {
      dispatch(showLoginModal());
      dispatch(hideLogin());
      dispatch(showSignUp());
    }
  };
  useEffect(() => {
    const { pricerange, filter, brand, order, sort } = router.query;

    if (filterData?.products?.rows?.length > 0) {
      if (
        pricerange === '' &&
        filter === '' &&
        brand === '' &&
        order === 'DESC' &&
        sort === 'p.best_seller'
      ) {
        setProducts(categoryData?.products);
        setProductAll(categoryData?.products);
      } else {
        setNPage(0);
        // setPage(1)
        setApiPage(2);
        setProducts(filterData.products.rows);
        setProductAll(filterData.products.rows);
      }
    } else if (
      filterData?.products?.rows?.length == 0 &&
      isClearAll === false
    ) {
      setProducts(filterData.products.rows);
      setProductAll(filterData.products.rows);
    } else {
      if (
        pricerange === '' &&
        filter === '' &&
        brand === '' &&
        order === 'DESC' &&
        sort === 'p.best_seller'
      ) {
        setProducts(categoryData?.products);
        setProductAll(categoryData?.products);
      }
    }
  }, [filterData, router.query]);
  let bannerShown = false; // track if banner rendered

  const shouldShowPriceStrip = (index: number) => {
    switch (viewCol) {
      case 2:
        return (index + 1) % 8 === 0;
      case 3:
        return (index + 1) % 9 === 0;
      case 4:
        return (index + 1) % 10 === 0;
      case 5:
        return (index + 1) % 10 === 0;
      default:
        return false;
    }
  };

  const shouldShowCategoryStrip = (index: number) => {
    switch (viewCol) {
      case 3:
        return (index + 1) % 18 === 0;
      case 4:
        return (index + 1) % 16 === 0;
      case 5:
        return (index + 1) % 30 === 0;
      default:
        return false;
    }
  };
  const handleViewFilter = (e: any) => {
    e.preventDefault();
    dispatch(setIsClearAllFilter(false));
    const text = e.target.id;
    const currentSlug = router.query.slug;
    const updatedQuery: any = {
      ...query,
      pricerange: text,
    };

    if (currentSlug) {
      updatedQuery.slug = currentSlug;
    }

    router.push({
      pathname: pathname,
      query: updatedQuery,
    });
  };

  let bestSeller = 4;
  let isEvery5th = false;
  return (
    <section
      id="ws-category-products"
      className="bg-lightgrayColor pb-5 pt-0 md:pt-5 !md:pt-5"
    >
      <div className={isMobile ? '' : 'container-fluid'}>
        <div className="flex gap-4 justify-between">
          <div className="hidden lg:block w-1/4 flex-none">
            <StickyBox
              offsetTop={50}
              offsetBottom={20}
              className="bg-white shadow-md rounded-radius4"
            >
              <CategoryFilter
                data={data}
                slug={slug}
                initialFilters={filters}
                filterData={filterData}
                isDataLoaded={isDataLoaded}
              />
            </StickyBox>
          </div>
          <div className="w-full md:w-3/4 lg:block flex-none">
            {!isMobile && (
              <div className="flex top-filters items-center justify-between bg-white px-6 py-4 border-b rounded-tl-[4px] rounded-tr-[4px]">
                <div className="w-1/2">
                  <SortByFilter slug={slug} />
                </div>
                <ViewAs cols={section_display} />
              </div>
            )}
            <div
              className={`wdRow ${isMobile && categoryData?.enable_mobile_fullsize === 1 ? 'list-grid' : ''}
              ${isMobile ? (isGridView ? 'wdRow-cols-1' : 'wdRow-cols-2') : `wdg-3 wdRow-cols-${viewCol}`} 
              mt-0 ml-0 md:pt-3 pt-1 mr-0 px-0 md:px-2 bg-white`}
            >
              {products?.map((product: any, inx: any) => {
                // Special case: index 24 should only show StoreOfferStrip

                let itemClass = '';
                if (categoryData?.enable_mobile_fullsize === 1 && isMobile) {
                  isEvery5th = (inx + 1) % 5 === 0;
                  bestSeller = 7;
                  if (isEvery5th) {
                    itemClass = 'col-span-full !flex-auto !w-full';
                  }
                }

                const showSaleStrip = isMobile
                  ? shouldShowSaleStrip(inx)
                  : shouldShowSaleStrip(inx) && inx + 1 !== 4 * viewCol;

                let showPriceStrip = !storeViewCol
                  ? inx + 1 === 10
                  : shouldShowPriceStrip(inx) && inx + 1 !== 3 * viewCol;

                let showCategoryStrip = !viewCol
                  ? inx + 1 === 4
                  : shouldShowCategoryStrip(inx);
                if (showCategoryStrip && inx + 1 == 24) {
                  showCategoryStrip = false;
                }
                // Ensure both strips don't appear together
                if (showPriceStrip && showCategoryStrip) {
                  showCategoryStrip = false;
                }
                if (showPriceStrip && inx + 1 == 24) {
                  showPriceStrip = false;
                }

                // Your existing mobile-specific price range strip logic (no change)
                const showPriceRangeStrip =
                  isMobile &&
                  inx === 18 &&
                  !selectedFilters.pricerange &&
                  bestSeller === 4 &&
                  !selectedFilters.filter &&
                  !selectedFilters.brand &&
                  data?.filters &&
                  data?.filters['PRICE RANGE'];

                const showVideoStrip = isMobile && inx == 10;
                // Main product + strips rendering
                return (
                  <React.Fragment key={inx}>
                    {showPriceRangeStrip && (
                      <React.Fragment key="price-range-strip">
                        <div className="!w-full mb-2 border-lightgrayColor bg-lightgrayColor border-t-8 px-0">
                          <div className="bg-white px-[15px] py-[15px] mb-2 shadow-md">
                            <p className="text-font17 font-pangrammedium text-secondarytext tracking-wide">
                              Which Price are you looking for?
                            </p>
                            <ul className="overflow-x-auto overflow-y-hidden whitespace-nowrap pt-3 -mr-[15px]">
                              {data?.filters &&
                                data?.filters['PRICE RANGE']
                                  ?.sort((a: any, b: any) => a.sort - b.sort)
                                  ?.map((a, i) => {
                                    const priceFilters =
                                      data.filters['PRICE RANGE'];
                                    const isLast =
                                      i === priceFilters.length - 1;
                                    const min = Number(a.min);
                                    const max = Number(a.max);
                                    let label = '';

                                    if (min === 0) {
                                      label = `Under ₹${max.toLocaleString()}`;
                                    } else if (isLast) {
                                      label = `₹${min.toLocaleString()} and above`;
                                    } else {
                                      label = `₹${min.toLocaleString()} - ₹${max.toLocaleString()}`;
                                    }

                                    return (
                                      <li
                                        key={a.filter_id}
                                        className="font-pangramregular text-font13 tracking-wide leading-5 px-4 rounded-radius4 py-2 border border-secondary600 inline-block mr-2 hover:bg-primaryBg hover:text-white hover:border-0 hover:text-font14"
                                      >
                                        <a
                                          id={`${min}-${max}`}
                                          onClick={(e) => handleViewFilter(e)}
                                        >
                                          {label}
                                        </a>
                                      </li>
                                    );
                                  })}
                            </ul>
                          </div>
                        </div>
                      </React.Fragment>
                    )}

                    {showVideoStrip && (
                      <div className="!w-full mb-4">
                        <StoreVideo />
                      </div>
                    )}
                    <div
                      onClick={handleProductClick}
                      className={`w-full bg-white p-2 productcard prods-${inx + 1} mt-0 mb-4 p-0 ${itemClass}`}
                    >
                      {/* {inx} */}
                      <Product product={product} isEvery5th={isEvery5th} index={inx} />
                    </div>

                    {((!isMobile && inx + 1 === 12) ||
                      (isMobile && inx + 1 === bestSeller)) &&
                      viewCol !== 5 &&
                      isClearAll === true &&
                      categoryData?.hotSellerData?.productDetails?.length >
                        0 && (
                        <HotSellers
                          categoryId={categoryId}
                          data={categoryData?.hotSellerData}
                        />
                      )}
                    {showSaleStrip && bestSeller === 4 && inx !== 23 && (
                      <figure className="text-center !w-full mt-0 mb-5">
                        <LazyLoadComponent>
                          {isMobile ? (
                            <p
                              onClick={openOffer}
                              className="text-center !w-full mb-5"
                            >
                              <WsStaticImage
                                src="/images/offer/mobile-mid-banner.jpg"
                                alt="best-seller"
                                quality={75}
                                width={1400}
                                loading="lazy"
                                height={106}
                              />
                            </p>
                          ) : (
                            <p onClick={openOffer}>
                              <WsStaticImage
                                src="/images/offer/strip-furniture.jpg"
                                alt="best-seller"
                                quality={75}
                                width={1400}
                                loading="lazy"
                                height={150}
                              />
                            </p>
                          )}
                        </LazyLoadComponent>
                      </figure>
                    )}

                    {!bannerShown &&
                      shouldShowStoreBanner(inx) &&
                      (() => {
                        bannerShown = true; // only once!

                        return (
                          <React.Fragment key={`banner-${inx}`}>
                            <div
                              className={`col-span-${viewCol} !w-full pb-5 px-0 mt-0`}
                            >
                              <LazyLoadComponent>
                                <StoreOfferStrip />
                              </LazyLoadComponent>
                            </div>
                          </React.Fragment>
                        );
                      })()}
                  </React.Fragment>
                );
              })}
            </div>

            {!hasMore && (
              <div className="text-center py-4 text-gray-500 text-lg font-medium  mt-4 transition-opacity duration-500 ease-in-out">
                No More Products
              </div>
            )}
            <div className={`wdRow bg-white`}>{loading && <Loading />}</div>
            <div className={`wdRow`}>
              {((!isClearAll && products?.length == 0) ||
                products?.length == 0) && <NoProducts />}
            </div>
            <NewCustomerCTA />
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(CategoryProducts);
