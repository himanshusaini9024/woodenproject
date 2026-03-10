import { useRouter } from 'next/router';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { decodeHTMLEntities, removeEmptyObjects } from '@/utils/common';

import {
  Accordion,
  // AccordionItemProps,
  AccordionItem as Item,
} from '@szhsin/react-accordion';

import WsButton from '@/components/common/WsButton';
import WsStaticImage from '@/components/common/WsStaticImage';
import { ImageWithFallback } from '@/components/ImageWithFallback';
import { apiService } from '@/services/ApiService';
import { AppDispatch } from '@/store';
import {
  getActiveFilter,
  getIsClearAllFilter,
  getSelectedFilters,
  setActiveFilter,
  setIsClearAllFilter,
  setSelectedFilters,
} from '@/store/features/filterSlice';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import Fastdelivery from '../Fastdelivery';
import DiscretePriceSlider from './PriceRangeSlider';

interface FilterProps {
  data: any;
  slug?: string;
  initialFilters?: any;
  filterData?: any;
  isDataLoaded: any;
}

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const CategoryFilter: React.FC<FilterProps> = ({
  data,
  // initialFilters,
  filterData,
  // isDataLoaded,
}) => {
  const router = useRouter();
  const query = router.query;
  const filterProducts = filterData;
  // const hasRendered = useRef(false);
  // const [scrollY, setScrollY] = useState(0);
  const dispatch = useDispatch<AppDispatch>();
  // const isFastOnOff = useSelector(getFastOnOff);
  // const isFastChange = useSelector(getFastChange);
  const selectedFilters = useSelector(getSelectedFilters);
  const isClearAllFilter = useSelector(getIsClearAllFilter);
  const filterDataRef = useRef<any>(null);
  const pathname = usePathname();

  // const [showAllFilters, setShowAllFilters] = useState(false);

  useEffect(() => {
    if (filterData && !filterDataRef.current) {
      filterDataRef.current = filterData;
    }
  }, [filterData]);

  // const memoizedFilterData = filterDataRef.current;

  // const section_display = data?.category_description?.section_display || 2;
  // const viewCol = section_display
  //   ? section_display == 4
  //     ? 4
  //     : section_display + 1
  //   : 4;
  // filter
  const intialFilter = removeEmptyObjects(data.filters) || {
    'PRICE RANGE': [],
    'MORE FILTER': [],
  };
  const [loading, setLoading] = useState(false);
  const [filters, setfilters] = useState(intialFilter);
  // const [isModalOpen, setIsModalOpen] = useState(false);
  // const [isFastDelivery, setFastDelivery] = useState(false);
  // const [isFastDelivery, setFastDelivery] = useState(false);
  // const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // const [isSidebarScroll, setIsSidebarScroll] = useState(true);
  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});
  // Handle click to toggle expansion state
  const toggleExpanded = (key: string) => {
    setExpanded((prev) => ({
      ...prev,
      [key]: !prev[key], // Toggle the state for the clicked item
    }));
  };
  // useEffect(() => {
  //   const handleScroll = () => {
  //     const topHeight = 800;
  //     const scrollTop = window.scrollY;

  //     if (scrollTop > topHeight) {
  //       setIsSidebarScroll(false);
  //     } else {
  //       setIsSidebarScroll(true);
  //     }
  //   };

  //   window.addEventListener('scroll', handleScroll);
  //   return () => window.removeEventListener('scroll', handleScroll);
  // }, []);

  // useEffect(() => {
  //   const exp = localStorage.getItem('expressSession');
  //   if (exp) {
  //     const espJson = JSON.parse(exp);
  //     setFastDelivery(espJson.isOn);
  //   }
  // }, [isFastOnOff, isFastChange]);

  // const handleClearAll = () => {
  //   window.location.href = `/${query.slug}`;
  // };
  const handleClearAll = () => {
    interface queryVal {
      slug?: string;
      sort?: any;
      order?: any;
      discount?: string;
      pricerange?: string;
    }
    const queryVal: any = {
      ...selectedFilters,
    };
    delete queryVal.slug;

    delete queryVal.slug;

    const sort = queryVal.sort;
    const order = queryVal.order;

    delete queryVal.sort;
    delete queryVal.order;

    delete queryVal.discount;
    delete queryVal.filter;
    // pricerange =&
    delete queryVal.pricerange;
    delete queryVal.brand;
    delete queryVal.discount;
    delete queryVal.sort;
    // dispatch(setActiveFilter('Sort By'));
    // sort = p.best_seller
    const price = data1?.minPriceOverall - data1?.maxPriceOverall;
    const brand = queryVal.brand;
    const filter = queryVal.filter;

    queryVal.pricerange = price;
    queryVal.filter = filter;
    queryVal.brand = brand;
    queryVal.order = order;
    queryVal.sort = sort;

    // pricerange =& filter=5 - 205 & brand=& order=DESC & sort=p.best_seller
    // dispatch(setIsClearAllFilter(true));
    dispatch(setIsClearAllFilter(true));
    // http://localhost:3000/fabric-sofas?pricerange=&filter=&brand=&order=DESC&sort=p.best_seller
    // http://localhost:3000/fabric-sofas?pricerange=&filter=&brand=&order=DESC&sort=p.best_seller
    dispatch(setSelectedFilters(queryVal));
    router.push(
      {
        pathname: `/${query.slug}`,
        query: queryVal,
      },
      undefined,
      { shallow: true }
    );
    // router.push(`${query.slug}`);
  };

  const isClearAllSetRef = useRef(false);
  const fetchData = async () => {
    let result;
    if (data.filterStatus == 0 || data?.filterStatus == 1) {
      try {
        setLoading(true);
        result = await apiService.get<any>(
          `category/filters?categoryId=${data.category_id}&remove=${data.remove_filter}&filter_status=${data.filterStatus}`
        );
        if (!result) {
          setLoading(false);
          return;
        }
        setfilters(removeEmptyObjects(result.data.filters));
        dispatch(setIsClearAllFilter(true));
      } catch (error) {
        console.error('fetchData ~ error:', error);
      }
      setLoading(false);
    } else {
      setfilters(removeEmptyObjects(data.filters || data?.filter_option));
      dispatch(setIsClearAllFilter(true));
      isClearAllSetRef.current = true;
    }
  };

  const [selectedGroupss, setSelectedGroupss] = useState<{
    [key: string]: number;
  }>();
  useEffect(() => {
    const handleTrigger = () => {
      fetchData();
      setLoading(false);
    };
    window.addEventListener('mousemove', handleTrigger, { once: true });
    window.addEventListener('touchstart', handleTrigger, { once: true });
    return () => {
      window.removeEventListener('mousemove', handleTrigger);
      window.removeEventListener('touchstart', handleTrigger);
    };
  }, []);

  const combinedMap: { [key: string]: number } = {};
  // useEffect(() => {
  //   setfilters(initialFilters);
  // }, [initialFilters]);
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

    router.push(
      {
        pathname: `/${query.slug}`,
        query: queryVal,
      },
      undefined,
      { shallow: true }
    );
  };
  useEffect(() => {
    const { pricerange, filter, brand, order, sort } = router.query;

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
  }, [router.query, dispatch]);

  const getFilterIsChecked = (val: string, filter: string) => {
    return filter
      ?.split(',')
      .map((item) => item.trim().toLowerCase()) // Normalize to lowercase and trim whitespace
      .includes(val?.toLowerCase()); // Compare in lowercase
  };

  const getPriceFilterProductsCount = (filter_id: string, count: number) => {
    const filterKeys = Object.keys(selectedFilters).filter(
      (key) => !['order', 'sort', 'pricerange'].includes(key)
    );
    const isOnlyPriceFilter = filterKeys.every(
      (key) => selectedFilters[key] === ''
    );
    const priceFilterCount = filterProducts?.data?.filterCount?.price || {};
    const calculatedCount = calculateTotalInRange(priceFilterCount, filter_id);

    return isOnlyPriceFilter
      ? count
      : calculatedCount > 0
        ? calculatedCount
        : count;
  };

  const getProductCount = (option: any, type: string) => {
    // If all filters are cleared, return the original product count
    if (isClearAllFilter) {
      return option.product_count;
    }

    let count = 0;

    // Split selected filters and extract the filter group ids
    // const selectedFilter = selectedFilters?.filter?.split(',');
    // const selectedFilterGroupIds = Array.isArray(selectedFilter)
    //   ? selectedFilter.map((filter: string) => filter.split('-')[0])
    //   : selectedFilter
    //     ? [selectedFilter.split('-')[0]]
    //     : [];

    // Clean up the filter_id (remove the filter_group_id part)
    let filter_id = option.filter_id.replace(option.filter_id + '-', ''); // Remove the filter_group_id and hyphen

    // Split the filter_id by '-' and get the value after it
    const filter_value_after_hyphen = filter_id.split('-')[1]; // This should now work correctly

    // if (selectedGroupss?.includes(option.filter_group_id?.toString())) {
    //   return option.product_count;
    // }
    filter_id =
      type === 'pricerange'
        ? filter_id.replace('-', '')
        : filter_value_after_hyphen;
    // Switch on filter type to get the product count
    switch (type) {
      case 'pricerange':
        // Handle price range filters
        count = getPriceFilterProductsCount(filter_id, option.product_count);
        break;

      case 'brand':
        // Handle brand filters
        count =
          filterProducts?.data?.filterCount?.brand[
          filter_id.replaceAll(' ', '_')
          ];
        break;

      case 'color':
      case 'filter':
        // Handle color and other filters
        if (selectedGroupss && selectedGroupss[filter_id]) {
          count = selectedGroupss[filter_id];
        } else {
          count = getCountFromFilters('filter', filter_id);
        }
        break;
    }

    return count || 0;
  };

  // Helper function to get count based on filter type
  const getCountFromFilters = (filterGroup: string, filterId: string) => {
    // Check for the specific filter group and find the filter count
    const filterGroupData =
      filterProducts?.data?.filterCount &&
      filterProducts?.data?.filterCount[filterGroup];
    const count = filterGroupData?.[filterId] || 0; // Look up by filter_id
    return count;
  };
  const calculateTotalInRange = (prices: number, rangeString: string) => {
    const [minPrice, maxPrice] = parseRangeString(rangeString);

    return (
      Object.entries(prices)
        /* eslint-disable @typescript-eslint/no-unused-vars */
        .filter(([price, _]) => {
          const numPrice = parseFloat(price);
          return numPrice >= minPrice && numPrice <= maxPrice;
        })
        /* eslint-disable @typescript-eslint/no-unused-vars */
        .reduce((sum, [_, quantity]) => sum + quantity, 0)
    );
  };

  const parseRangeString = (rangeString: string) => {
    if (rangeString.startsWith('Under-') || rangeString.startsWith('under-')) {
      return [0, parseFloat(rangeString.slice(6)) - 0.01];
    } else if (
      rangeString.startsWith('Over-') ||
      rangeString.startsWith('over-')
    ) {
      return [parseFloat(rangeString.slice(5)), Infinity];
    } else {
      const [min, max] = rangeString.split('-').map(parseFloat);
      return [min, max];
    }
  };

  const data1 = data.filter_option && JSON.parse(data.filter_option);
  const priceRangeData = data1?.['PRICE RANGE'] || [];

  const maxPriceOverall =
    priceRangeData[priceRangeData.length - 1]?.max ||
    data1?.maxPriceOverall ||
    '0';
  const minPriceOverall =
    priceRangeData[0]?.min || data1?.minPriceOverall || '0';
  const [minPrice, setMinPrice] = useState(minPriceOverall);
  const [maxPrice, setMaxPrice] = useState(maxPriceOverall);
  /// for dropdown use this
  // useEffect(() => {
  //   if (minPrice && maxPrice) {
  //     const min = parseFloat(minPrice);
  //     const max = parseFloat(maxPrice);
  //     if (isNaN(min) || isNaN(max) || min > max) return;

  //     const rangeValue = `${min}-${max}`;
  //     dispatch(
  //       setSelectedFilters({
  //         ...selectedFilters,
  //         pricerange: '',
  //       })
  //     );
  //     handleFilterChange('pricerange', 'PRICE RANGE', rangeValue, true);
  //   }
  // }, [minPrice, maxPrice]);
  const searchParams = useSearchParams();
  useEffect(() => {
    const priceRangeParam = searchParams.get('pricerange');

    if (priceRangeParam) {
      const [min, max] = priceRangeParam.split('-');
      setMinPrice(min);
      setMaxPrice(max);
    }
  }, [searchParams]);
  useEffect(() => {
    const priceRangeParam = searchParams.get('pricerange');

    if (priceRangeParam) {
      const [min, max] = priceRangeParam.split('-');
      setMinPrice(min);
      setMaxPrice(max);
    }
  }, [searchParams]);
  useEffect(() => {
    const priceRangeParam = searchParams.get('pricerange');
    if (priceRangeParam) {
      const [min, max] = priceRangeParam.split('-');
      setMinPrice(min);
      setMaxPrice(max);
    } else {
      setMinPrice(minPriceOverall);
      setMaxPrice(maxPriceOverall); // fallback to full range
    }
  }, [pathname, searchParams.toString()]);
  // const transformedOptions = filters && filters['PRICE RANGE'] && filters['PRICE RANGE']
  //   .sort((a: { sort: number }, b: { sort: number }) => a.sort - b.sort)
  //   .map(
  //     (item: {
  //       filter_id: any;
  //       filter_group_id: { toString: () => any };
  //       name: any;
  //       min: string;
  //       max: string;
  //     }) => ({
  //       filter_id: item.filter_id,
  //       filter_group_id: item.filter_group_id.toString(),
  //       name: item.name,
  //       value: item.min,
  //       min: parseInt(item.min),
  //       max: parseInt(item.max),
  //     })
  //   );
  const [expandedFilters, setExpandedFilters] = useState<any>({});
  const [showAllSelectedFilters, setShowAllSelectedFilters] = useState(false);
  const getAllSelectedFilterItems = () => {
    const selectedItems: JSX.Element[] = [];

    Object.entries(filters).forEach(([key, filter]: any) => {
      if (Array.isArray(filter)) {
        filter?.forEach((option: any, index: number) => {
          const val = option?.filter_id;
          const isBrand = key === 'BRAND';
          let checked = false;
          if (isBrand) {
            checked = getFilterIsChecked(
              val.replaceAll(option.filter_group_id, '').replaceAll('-', ''),
              selectedFilters.brand
            );
          } else {
            checked = getFilterIsChecked(val, selectedFilters.filter);
          }

          if (checked) {
            selectedItems.push(
              <li key={`${key}-${index}`} className='flex justify-center gap-1 items-center bg-lightgrayColor px-2 py-1 rounded-full text-secondarytext font-pangramregular tracking-wide text-xs'>
                {decodeHTMLEntities(option.name)}
                <Link
                  href="/"
                  onClick={(e: any) => {
                    e.preventDefault();
                    if (isBrand) {
                      handleFilterChange(
                        'brand',
                        key,
                        val
                          .replaceAll(option.filter_group_id, '')
                          .replaceAll('-', ''),
                        false
                      );
                    } else {
                      handleFilterChange('filter', key, val, false);
                    }
                  }}
                >
                  <WsStaticImage
                    src={'/images/category/modal-close-img.svg'}
                    alt="modal-close-img"
                    width={8}
                    loading="lazy"
                    height={8}
                  />
                </Link>
              </li>
            );
          }
        });
      } else {
        console.warn(`Expected array for filter "${key}", but got:`, filter);
      }
    });

    return selectedItems;
  };

  const renderOptions = (key: string, filter: any, flag?: boolean) => {
    if (selectedFilters) {
    } else {
    }
    filter = filter.sort((a: any, b: any) => {
      if (a.product_count === 0 && b.product_count === 0) {
        return a.name.localeCompare(b.name);
      }
      return b.product_count - a.product_count;
    });

    const toggleShowMore = (key: string) => {
      setExpandedFilters((prevState: any) => ({
        ...prevState,
        [key]: !prevState[key],
      }));
    };

    switch (key) {
      case 'PRICE RANGE':
        return (
          <>
            {!flag && (
              <>
                {' '}
                <DiscretePriceSlider
                  // options={transformedOptions}
                  selectedMin={minPrice}
                  selectedMax={maxPrice}
                  onChange={(min, max) => {
                    setMinPrice(min);
                    setMaxPrice(max);
                  }}
                  minOverall={minPriceOverall}
                  maxOverall={maxPriceOverall}
                />
                <li className="price-range-actions  flex justify-between mx-2 md:mx-0 mb-4">
                  <WsButton
                    className="!px-2 !py-1 !text-sm font-pangramregular tracking-wide"
                    onClick={() => {
                      const min: any = parseFloat(minPrice);
                      const max = parseFloat(maxPrice);
                      setMaxPrice(max);
                      setMinPrice(min);

                      const rangeValue = `${min}-${max}`;
                      dispatch(
                        setSelectedFilters({
                          ...selectedFilters,
                          pricerange: '',
                        })
                      );
                      handleFilterChange(
                        'pricerange',
                        'PRICE RANGE',
                        rangeValue,
                        true
                      );
                    }}
                  >
                    Apply
                  </WsButton>

                  <button
                    className="font-pangramregular text-secondarytext tracking-wide hover:text-secondary600"
                    onClick={() => {
                      setMinPrice(minPriceOverall);
                      setMaxPrice(maxPriceOverall);
                      setMinPrice(minPriceOverall);
                      setMaxPrice(maxPriceOverall);
                      handleFilterChange(
                        'pricerange',
                        'PRICE RANGE',
                        '',
                        false
                      );
                    }}
                  >
                    Reset
                  </button>
                </li>
              </>
            )}
          </>
        );
      case 'TABLE TOP MATERIAL':
      case 'SHAPE':
      case 'FEATURES':
      case 'SET PIECES':
      case 'BULB':
      case 'WASH CARE':
      case 'CRAFTING TECHNIQUE':
      case 'PATTERNS':
      case 'BACK REST':
      case 'DESIGNS':
      case 'STORAGE TYPE':
      case 'ALIGNED':
      case 'STORAGE':
      case 'SEATER':
      case 'MATERIAL':
      case 'DIMENSION':
      case 'THICKNESS':
      case 'MIRROR':
      case 'SIZE':
      case 'FABRIC TYPE':
      case 'NUMBER OF DRAWERS':
      case 'NUMBER OF SHELVES':
      case 'NUMBER OF DOORS':
      case 'LOCK':
      case 'FIRMNESS':
        // case 'STYLE':
        const visibleOptions = expandedFilters[key]
          ? filter
          : filter.slice(0, 5);
        return (
          <>
            {visibleOptions.map((option: any, index: number) => {
              const val = option.filter_id;
              const checked = getFilterIsChecked(val, selectedFilters.filter);
              const productCount = getProductCount(option, 'filter');
              if (flag) {
                if (checked) {
                  return (
                    <li
                      key={index}
                      data-filter-name={filter.facetName}
                      data-filter-value={index}
                      data-id={checked}
                    >
                      {decodeHTMLEntities(option.name)}
                      <Link
                        href="/"
                        onClick={(e: any) => {
                          e.preventDefault();
                          handleFilterChange('filter', key, val, false);
                        }}
                      >
                        <WsStaticImage
                          src={'/images/category/modal-close-img.svg'}
                          alt="modal-close-img"
                          width={8}
                          loading="lazy"
                          height={8}
                        />
                      </Link>
                    </li>
                  );
                }
              } else
                return (
                  <li
                    key={index}
                    data-filter-name={filter.facetName}
                    data-filter-value={index}
                    data-id={checked}
                  >
                    <label
                      className={`price-range-list ${productCount == 0 && !checked ? 'disabled' : ''}`}
                    >
                      <input
                        type="checkbox"
                        id={option.filter_id}
                        className="PriceRange"
                        name="checked_dynamic[]"
                        checked={checked}
                        value={val}
                        onChange={(e) =>
                          handleFilterChange(
                            'filter',
                            key,
                            e.target.value,
                            e.target.checked
                          )
                        }
                      />
                      <span
                        title={option.name}
                        className="dyn_Under-19999 flex justify-between items-center"
                      >
                        {decodeHTMLEntities(option.name)}
                        <span
                          className="pcounts text-font13 text-secondary500"
                          id={option.filter_id
                            .replaceAll(option.filter_group_id, '')
                            .replaceAll('_', '-')}
                        >
                          ({productCount})
                        </span>
                      </span>
                    </label>
                  </li>
                );
            })}

            {filter.length > 5 && !expandedFilters[key] && !flag && (
              <li className="relative p-3 pt-0 pr-0 flex justify-end">
                <button
                  className="show-more-btn font-pangrammedium tracking-wide text-font12 text-primaryBg"
                  onClick={() => toggleShowMore(key)}
                >
                  Show More
                </button>
              </li>
            )}
            {expandedFilters[key] && !flag && filter.length > 5 && (
              <li className="relative p-3 pt-0 pr-0 flex justify-end">
                <button
                  className="show-more-btn font-pangrammedium tracking-wide text-font12 text-primaryBg"
                  onClick={() => toggleShowMore(key)}
                >
                  Show Less
                </button>
              </li>
            )}
          </>
        );
      case 'FINISH':
      case 'COLOR':
        const visibleColorOptions = expandedFilters[key]
          ? filter
          : filter.slice(0, 5);
        return (
          <>
            {visibleColorOptions.map((option: any, index: number) => {
              const val = option.filter_id;
              const checked = getFilterIsChecked(val, selectedFilters.filter);

              const pCount = getProductCount(option, 'color');
              if (flag) {
                if (checked) {
                  return (
                    <li
                      key={index}
                      data-filter-name={filter.facetName}
                      data-filter-value={index}
                      data-id={checked}
                    >
                      {decodeHTMLEntities(option.name)}
                      <Link
                        href="/"
                        onClick={(e: any) => {
                          e.preventDefault();
                          handleFilterChange('filter', key, val, false);
                        }}
                      >
                        <WsStaticImage
                          src={'/images/category/modal-close-img.svg'}
                          alt="modal-close-img"
                          width={8}
                          loading="lazy"
                          height={8}
                        />
                      </Link>
                    </li>
                  );
                }
              } else
                return (
                  <li
                    key={index}
                    data-filter-name={filter.facetName}
                    data-filter-value={index}
                    data-id={checked}
                  >
                    <label
                      className={`price-range-list ${pCount == 0 && !checked ? 'disabled' : ''}`}
                    >
                      <input
                        type="checkbox"
                        id={option.name}
                        className="grp6 aftercall_-20 DynamicFlt blue"
                        name="checked_dynamic[]"
                        value={val}
                        checked={checked}
                        onChange={(e) =>
                          handleFilterChange(
                            'filter',
                            key,
                            e.target.value,
                            e.target.checked
                          )
                        }
                      />
                      <div className="flex justify-start items-center gap-2">
                        <div
                          className={`color-img inline-block p-[2px] ${checked ? 'border-[1px] border-secondary500 rounded-full p-[2px]' : ''}`}
                        >
                          <ImageWithFallback
                            height={22}
                            width={22}
                            loading="lazy"
                            alt={option.name}
                            className="filter-icon lazy2 mx-auto rounded-full"
                            src={`${imageBaseUrl?.replaceAll('/cache', '')}${option.icon}`}
                          />
                        </div>
                        <div title={option.name} className="dyn_20 w-full">
                          <p className="font-pangramregular text-font14 text-secondary700 whitespace-normal flex justify-between ">
                            {decodeHTMLEntities(option.name)}
                            <span
                              className="pcounts m-0 block text-font13 text-secondary500"
                              data-grp="6"
                              id="20"
                            >
                              ({pCount})
                            </span>
                          </p>
                        </div>
                      </div>
                    </label>
                  </li>
                );
            })}
            {filter.length > 5 && !expandedFilters[key] && !flag && (
              <li className="relative p-3 pt-0 pr-0 flex justify-end">
                <button
                  className="show-more-btn font-pangrammedium tracking-wide text-font12 text-primaryBg"
                  onClick={() => toggleShowMore(key)}
                >
                  Show More
                </button>
              </li>
            )}
            {expandedFilters[key] && !flag && filter.length > 5 && (
              <li className="relative p-3 pt-0 pr-0 flex justify-end">
                <button
                  className="show-more-btn font-pangrammedium tracking-wide text-font12 text-primaryBg"
                  onClick={() => toggleShowMore(key)}
                >
                  Show Less
                </button>
              </li>
            )}
          </>
        );
      case 'DISCOUNT':
        return (
          <>
            {filter.map((option: any, index: number) => {
              const startRange = option.filter_id
                .replaceAll(option.filter_group_id, '')
                .replaceAll('-', '');
              const val = startRange == 'all' ? '' : `${startRange}`;
              const checked =
                !selectedFilters.discount && val == ''
                  ? true
                  : selectedFilters.discount === val;
              if (flag) {
                if (checked && option.name !== 'All')
                  return (
                    <li key={index}>
                      {decodeHTMLEntities(option.name)}
                      <Link
                        href="/"
                        onClick={(e: any) => {
                          e.preventDefault();
                          handleFilterChange('discount', key, val, false);
                        }}
                      >
                        <WsStaticImage
                          src={'/images/category/modal-close-img.svg'}
                          alt="modal-close-img"
                          width={8}
                          loading="lazy"
                          height={8}
                        />
                      </Link>
                    </li>
                  );
              } else
                return (
                  <li key={index}>
                    <label className="filter-label">
                      <input
                        type="radio"
                        id={option.filter_id}
                        className="PriceRange"
                        name="checked_dynamic"
                        checked={checked}
                        value={val}
                        onChange={(e) =>
                          handleFilterChange(
                            'discount',
                            key,
                            e.target.value,
                            e.target.checked
                          )
                        }
                      />
                      <span className="checkmarkbtn" title={option.name}>
                        {option.name == 'All'
                          ? 'All Discounts'
                          : decodeHTMLEntities(option.name)}
                      </span>
                    </label>
                  </li>
                );
            })}
          </>
        );
      case 'BRAND':
        const visibleBrandOptions = expandedFilters[key]
          ? filter
          : filter.slice(0, 5);

        return (
          <>
            {visibleBrandOptions.map((option: any, index: number) => {
              const val = option.filter_id
                .replaceAll(option.filter_group_id, '')
                .replaceAll('-', '');
              const checked = getFilterIsChecked(val, selectedFilters.brand);
              const brandCount = getProductCount(option, 'brand');

              if (flag) {
                if (checked) {
                  return (
                    <li
                      key={index}
                      data-filter-name={filter.facetName}
                      data-filter-value={index}
                      data-id={checked}
                    >
                      {decodeHTMLEntities(option.name)}
                      <Link
                        href="/"
                        onClick={(e: any) => {
                          e.preventDefault();
                          handleFilterChange('brand', key, val, false);
                        }}
                      >
                        <WsStaticImage
                          src={'/images/category/modal-close-img.svg'}
                          alt="modal-close-img"
                          width={8}
                          height={8}
                          loading="lazy"
                        />
                      </Link>
                    </li>
                  );
                }
              } else {
                return (
                  <li
                    key={index}
                    data-filter-name={filter.facetName}
                    data-filter-value={index}
                    data-id={checked}
                  >
                    <label
                      className={`price-range-list ${brandCount === 0 && !checked ? 'disabled' : ''}`}
                    >
                      <input
                        type="checkbox"
                        id={option.filter_id}
                        className="PriceRange"
                        name="checked_dynamic[]"
                        value={val}
                        checked={checked}
                        onChange={(e) =>
                          handleFilterChange(
                            'brand',
                            key,
                            e.target.value,
                            e.target.checked
                          )
                        }
                      />
                      <span
                        title={option.name}
                        className="dyn_Under-19999 flex justify-between items-center"
                      >
                        {decodeHTMLEntities(option.name)}
                        <span
                          className="pcounts text-font13 text-secondary500"
                          id={option.filter_id
                            .replaceAll(option.filter_group_id, '')
                            .replaceAll('_', '-')}
                        >
                          ({brandCount})
                        </span>
                      </span>
                    </label>
                  </li>
                );
              }
            })}
            {filter.length > 5 && !expandedFilters[key] && !flag && (
              <li className="relative p-3 pt-0 pr-0 flex justify-end">
                <button
                  className="show-more-btn font-pangrammedium tracking-wide text-font12 text-primaryBg"
                  onClick={() => toggleShowMore(key)}
                >
                  Show More
                </button>
              </li>
            )}
            {expandedFilters[key] && !flag && filter.length > 5 && (
              <li className="relative p-3 pt-0 pr-0 flex justify-end">
                <button
                  className="show-more-btn font-pangrammedium tracking-wide text-font12 text-primaryBg"
                  onClick={() => toggleShowMore(key)}
                >
                  Show Less
                </button>
              </li>
            )}
          </>
        );
      default:
        const visibleDefaultOptions = expandedFilters[key]
          ? filter
          : filter.slice(0, 5);
        return (
          <>
            {visibleDefaultOptions.map((option: any, index: number) => {
              const val = option.filter_id;
              const checked = getFilterIsChecked(val, selectedFilters.filter); // Ensure this works for multiple selected filters
              const productCount = getProductCount(option, 'filter'); // Ensure this works for multiple filters

              if (flag) {
                if (checked) {
                  return (
                    <li key={index}>
                      {decodeHTMLEntities(option.name)}
                      <Link
                        href="/"
                        onClick={(e: any) => {
                          e.preventDefault();
                          handleFilterChange('filter', key, val, false);
                        }}
                      >
                        <WsStaticImage
                          src={'/images/category/modal-close-img.svg'}
                          alt="modal-close-img"
                          width={8}
                          height={8}
                          loading="lazy"
                        />
                      </Link>
                    </li>
                  );
                }
              } else {
                return (
                  <li key={index}>
                    <label
                      className={`price-range-list ${productCount === 0 && !checked ? 'disabled' : ''}`}
                    >
                      <input
                        type="checkbox"
                        id={option.filter_id}
                        className="PriceRange"
                        name="checked_dynamic[]"
                        checked={checked}
                        value={val}
                        onChange={(e) =>
                          handleFilterChange(
                            'filter',
                            key,
                            e.target.value,
                            e.target.checked
                          )
                        }
                      />
                      <span
                        title={option.name}
                        className="dyn_Under-19999 flex justify-between items-center"
                      >
                        {decodeHTMLEntities(option.name)}
                        <span
                          className="pcounts text-font13 text-secondary500"
                          id={option.filter_id
                            .replaceAll(option.filter_group_id, '')
                            .replaceAll('_', '-')}
                        >
                          ({productCount})
                        </span>
                      </span>
                    </label>
                  </li>
                );
              }
            })}

            {filter.length > 5 && !expandedFilters[key] && !flag && (
              <li className="relative p-3 pt-0 pr-0 flex justify-end !bg-white">
                <button
                  className="show-more-btn font-pangrammedium tracking-wide text-font12 text-primaryBg bg-transparent"
                  onClick={() => toggleShowMore(key)}
                >
                  Show More
                </button>
              </li>
            )}

            {expandedFilters[key] && !flag && filter.length > 5 && (
              <li className="relative p-3 pt-0 pr-0 flex justify-end !bg-white">
                <button
                  className="show-more-btn font-pangrammedium tracking-wide text-font12 text-primaryBg bg-transparent"
                  onClick={() => toggleShowMore(key)}
                >
                  Show Less
                </button>
              </li>
            )}
          </>
        );
    }
  };

  const checkActive = (key: string) => {
    let flag = false;
    const keyLow = key?.toLocaleLowerCase();
    if (keyLow.includes('price range')) {
      if (query?.pricerange) flag = query?.pricerange?.length > 0;
    } else if (keyLow.includes('brand')) {
      if (query?.brand) flag = query?.brand?.length > 0;
    } else if (keyLow.includes('discount')) {
      if (query?.discount) flag = query?.discount?.length > 0;
    } else if (query?.filter) {
      const splitArr: string[] = query?.filter
        ?.toString()
        ?.split(',')
        ?.map((x) => x.split('-')[0]);
      const range = splitArr.filter((x, i) => splitArr.indexOf(x) === i);
      for (let i = 0; i < range?.length; i++) {
        const element = range[i]?.toString()?.split(',');
        for (let j = 0; j < element?.length; j++) {
          const id = parseInt(element[j]);
          if (id < 10) {
            if (id < 7) {
              if (id === 4) flag = keyLow === 'finish';
              else if (id === 5) flag = keyLow === 'material';
              else if (id === 6) flag = keyLow === 'color';
              else if (id === 2) flag = keyLow === 'price range';
              else if (id === 0) flag = keyLow === 'cotton fabric';
            } else if (id > 6) {
              if (id === 7) flag = keyLow === 'features';
              else if (id === 8) flag = keyLow === 'storage';
              else if (id === 9) flag = keyLow === 'size';
            }
            if (flag) break;
          }
          if (!flag && id < 20) {
            if (id === 10) flag = keyLow === 'seating';
            else if (id === 12) flag = keyLow === 'seater';
            else if (id === 11) flag = keyLow === 'dimension';
            else if (id === 13) flag = keyLow === 'thickness';
            else if (id === 14) flag = keyLow === 'dining table dimension';
            else if (id === 15) flag = keyLow === 'mattress type';
            else if (id === 16) flag = keyLow === 'mechanism';
            else if (id === 17) flag = keyLow === 'shop by category';
            else if (id === 18) flag = keyLow === 'seating capacity';
            else if (id === 19) flag = keyLow === 'plant with planter height';
            if (flag) break;
          }
          if (!flag && id < 30) {
            if (id === 20) flag = keyLow === 'set pieces';
            else if (id === 28) flag = keyLow === 'mirror';
            else if (id === 22) flag = keyLow === 'patterns';
            else if (id === 27) flag = keyLow === 'type';
            else if (id === 21) flag = keyLow === 'carpet piling';
            else if (id === 23) flag = keyLow === 'crafting technique';
            else if (id === 24) flag = keyLow === 'sofa type';
            else if (id === 25) flag = keyLow === 'fabric type';
            else if (id === 26) flag = keyLow === 'wall frames dimensions';
            else if (id === 29) flag = keyLow === 'lock';
            if (flag) break;
          }
          if (!flag && id < 40) {
            if (id === 33) flag = keyLow === 'storage type';
            else if (id === 37) flag = keyLow === 'shape';
            else if (id === 30) flag = keyLow === 'diameter';
            else if (id === 31) flag = keyLow === 'number of doors';
            else if (id === 32) flag = keyLow === 'shoe rack type';
            else if (id === 34) flag = keyLow === 'thread count';
            else if (id === 35) flag = keyLow === 'dome';
            else if (id === 39) flag = keyLow === 'bed type';
            if (flag) break;
          }
          if (!flag && id < 50) {
            if (id === 40) flag = keyLow === 'table top material';
            else if (id === 49) flag = keyLow === 'back rest';
            else if (id === 45) flag = keyLow === 'testing filter option';
            else if (id === 46) flag = keyLow === 'new option';
            else if (id === 47) flag = keyLow === 'filler';
            if (flag) break;
          }
          if (!flag && id < 60) {
            if (id === 50 || id === 51 || id === 52) flag = keyLow === 'hooks';
            else if (id === 59) flag = keyLow === 'bulb';
            else if (id === 53) flag = keyLow === 'transparency';
            else if (id === 54) flag = keyLow === 'curtain header';
            else if (id === 55) flag = keyLow === 'velvet';
            else if (id === 56) flag = keyLow === 'studio pottery';
            else if (id === 57) flag = keyLow === 'capacity';
            else if (id === 58) flag = keyLow === 'category';
            if (flag) break;
          }
          if (!flag && id < 70) {
            if (id === 60) flag = keyLow === 'free night trial days';
            else if (id === 66) flag = keyLow === 'wash care';
            else if (id === 61) flag = keyLow === 'firmness';
            else if (id === 62) flag = keyLow === 'frame material';
            else if (id === 63) flag = keyLow === 'style';
            else if (id === 64) flag = keyLow === 'pair capacity';
            else if (id === 65) flag = keyLow === 'display type';
            else if (id === 67) flag = keyLow === 'number of pillow covers';
            else if (id === 68) flag = keyLow === 'number of drawers';
            else if (id === 69) flag = keyLow === 'recommended screen size';
            if (flag) break;
          }
          if (!flag && id < 80) {
            if (id === 78) {
              flag = keyLow === 'aligned';
            } else if (id === 73 || id === 74 || id === 75)
              flag = keyLow === 'designs';
            else if (id === 70) flag = keyLow === 'sleeping capacity';
            else if (id === 71) flag = keyLow === 'primary color';
            else if (id === 72) flag = keyLow === 'upholstery material';
            else if (id === 76) flag = keyLow === 'style type';
            else if (id === 77) flag = keyLow === 'filler type';
            else if (id === 79) flag = keyLow === 'animal painting';
            if (flag) break;
          }
        }
        if (flag) break;
      }
    }
    return flag;
  };

  const showClearAll = Object.entries(selectedFilters).some(
    ([key, value]) =>
      value !== undefined &&
      value !== null &&
      key !== 'sort' &&
      key !== 'order' && // Exclude the 'sort' key
      !(typeof value === 'string' && value.trim() === '') && // Exclude empty strings
      !(Array.isArray(value) && value.length === 0) && // Exclude empty arrays
      !(
        typeof value === 'object' &&
        !Array.isArray(value) &&
        Object.keys(value).length === 0
      ) // Exclude empty objects
  );
  console.log('showClearAll', showClearAll)

  // const renderedFilterEntries = Object.entries(filters).filter(([_, filter]: any) => filter.length > 0);

  // const visibleFilters = showAllFilters
  //   ? renderedFilterEntries
  //   : renderedFilterEntries.slice(0, 5);

  const activeFilter = useSelector(getActiveFilter);
  return (
    <>
      {/* FILTER + SORT SECTION */}
      <section className="border-t border-[#f5f5f5] bg-white transition-all duration-400 rounded-t-md">
        <div className="border-b border-[#f5f5f5] py-5 pb-4">

          <div className='relative'>
            <p className="font-pangrammedium text-darkcolor text-[18px] tracking-wide mx-5">
              Filters
            </p>
            {showClearAll && (
              <Link
                className="font-pangrammedium text-[12px] uppercase tracking-wide text-primaryBg absolute right-3 top-2"
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleClearAll();
                }}
              >
                Clear All
              </Link>
            )}
          </div>

          {showClearAll && (
            <ul className="relative mt-3 flex justify-start gap-2 px-3 flex-wrap">

              {/* SELECTED FILTERS */}
              {(() => {
                const selectedItems = getAllSelectedFilterItems();
                const itemsToShow = showAllSelectedFilters
                  ? selectedItems
                  : selectedItems.slice(0, 4);

                return (
                  <>
                    {itemsToShow}

                    {selectedItems.length > 4 && (
                      <li className="relative pt-0 pr-0 flex justify-end">
                        <button
                          className="font-pangrammedium tracking-wide text-[12px] text-primaryBg"
                          onClick={() =>
                            setShowAllSelectedFilters(!showAllSelectedFilters)
                          }
                        >
                          {showAllSelectedFilters ? 'Show Less' : 'Show More'}
                        </button>
                      </li>
                    )}
                  </>
                );
              })()}
            </ul>
          )}
        </div>
      </section>
      <Fastdelivery />
      {loading ? (
        <div id="catFilter" className="sidebar-filter-right h-[500px]"></div>
      ) : (
        <div id="catFilter" className="sidebar-filter-right">
          <Accordion transition transitionTimeout={250}>
            {(filters && typeof filters === 'object'
              ? Object.entries(filters)
              : []
            ).map(([key, filter]: any) => (
              <React.Fragment key={key}>
                {filter.length > 0 && key != 'DISCOUNT' && (
                  <Item
                    initialEntered={true}
                    key={key}
                    headingTag="p"
                    header={
                      <div
                        className={`flex justify-between w-full relative cursor-pointer transition-all ${checkActive(key)
                          ? "before:content-[''] before:w-[8px] before:h-[8px] before:bg-[#e27a34] before:absolute before:left-[-10px] before:top-0 before:rounded-full"
                          : ''
                          }`}
                        onClick={() => toggleExpanded(key)}
                      >
                        <div className="flex justify-between items-center w-full">
                          <span className="text-[14px] text-darkColor font-pangrammedium tracking-wider block">
                            {key}
                          </span>
                        </div>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className={`h-4 w-4 transition-transform duration-300 ease-in-out ${expanded[key] ? 'rotate-180' : 'rotate-0'
                            }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    }
                  >
                    <ul className="bg-white px-[15px] pt-[20px] pb-[5px]">
                      {renderOptions(key, filter)}
                    </ul>
                  </Item>
                )}
              </React.Fragment>
            ))}
          </Accordion>
        </div>
      )}
    </>
  );
};

export default CategoryFilter;
