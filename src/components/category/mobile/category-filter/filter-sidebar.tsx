import { ImageWithFallback } from '@/components/ImageWithFallback';
import { RootState } from '@/store';
import {
  getFastChange,
  getFastOnOff,
  setFastChange,
} from '@/store/features/commonSlice';
import {
  getIsClearAllFilter,
  getSelectedFilters,
  setIsClearAllFilter,
  setSelectedFilters,
} from '@/store/features/filterSlice';
import { hideFilter, showFilter } from '@/store/features/mobileFilterSlice';
import { decodeHTMLEntities, removeEmptyObjects } from '@/utils/common';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DiscretePriceSlider from '../../filter/PriceRangeSlider';
import styles from './style.module.scss';
const WsTab = dynamic(() => import('@/components/common/WsTab/WsTab'));
const WsTabPanel = dynamic(
  () => import('@/components/common/WsTab/WsTabPanel')
);

interface FilterProps {
  data: any;
  slug?: string;
  handleFilterChange: any;
  handleClose: any;
  handleApply: any;
  handleClearAll: any;
  initialFilters?: any;
  filterData?: any;
  handleOpen?: any;
  isModalOpen: boolean;
  isDataLoaded?: boolean;
  selectedGroupss?: any;
}

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const CategoryFilterSideBar: React.FC<FilterProps> = ({
  data,
  handleFilterChange,
  handleClose,
  handleApply,
  handleClearAll,
  filterData,
  handleOpen,
  isModalOpen,
  isDataLoaded,
  selectedGroupss,
}) => {
  const intialFilter = removeEmptyObjects(data.filters) || {
    // 'fast delivery': '',
    'PRICE RANGE': [],
    'MORE FILTER': [],
  };
  const dispatch = useDispatch();
  const finalFilter = {
    // 'fast delivery': '',
    ...intialFilter,
  };
  // const [loading, setLoading] = useState(false);
  const [location, setLocation] = useState('');
  const [filters, setfilters] = useState(finalFilter);
  const selectedFilters = useSelector(getSelectedFilters);
  const filterProducts = filterData;
  const [isFastDelivery, setFastDelivery] = useState(false);
  const isClearAllFilter = useSelector(getIsClearAllFilter);
  const isFastOnOff = useSelector(getFastOnOff);
  const isFastChange = useSelector(getFastChange);
  const router = useRouter();
  const { category } = useSelector((state: RootState) => state.mobileFilter);

  useEffect(() => {
    const exp = localStorage.getItem('expressSession');
    if (exp) {
      const espJson = JSON.parse(exp);
      setFastDelivery(espJson.isOn);
      espJson.isOn &&
        setLocation('Location - ' + espJson.pincode + ', ' + espJson.city);
    }
  }, [isFastOnOff, isFastChange]);
  const selectedTab = category?.index ?? 0;
  const handleTabClick = (index: number) => {
    dispatch(showFilter({ index }));
  };
  useEffect(() => {
    if (!isModalOpen) {
      const exp = localStorage.getItem('expressSession');
      if (!exp) setFastDelivery(false);
    }
  }, [isModalOpen]);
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
  const getFilterIsChecked = (val: string, filter: string) => {
    return filter?.split(',').includes(val);
  };

  const handleOtherCategoryFilter = (keyword: string) => {
    if (
      window.confirm(
        'This will reset your all filter. Do you want to continue?'
      )
    ) {
      router.push(`/${keyword}`);
      handleClearAll();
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

  // useEffect(() => {
  //   if (minPrice && maxPrice) {
  //     const min = parseFloat(minPrice);
  //     const max = parseFloat(maxPrice);
  //     if (isNaN(min) || isNaN(max) || min > max) return;

  //     const rangeValue = `${min}-${max}`;
  //     setMinPrice(min)
  //     setMaxPrice(max)

  //     handleFilterChange('pricerange', 'PRICE RANGE', rangeValue, true);
  //   }
  // }, [minPrice, maxPrice]);
  useEffect(() => {
    const { pricerange } = router.query;

    if (pricerange) {
      const [min, max] = pricerange.split('-').map(Number);
      if (!isNaN(min)) setMinPrice(min);
      if (!isNaN(max)) setMaxPrice(max);
    }
  }, [router.query]);

  // const transformedOptions = filters && filters['PRICE RANGE']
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
  // console.log('transformedOptions', transformedOptions)
  const handleToggle = () => {
    setFastDelivery(!isFastDelivery);
    dispatch(setFastChange());
    const exp = localStorage.getItem('expressSession');
    if (exp) {
      const espJson = JSON.parse(exp);
      espJson.isOn = !espJson.isOn;
      setLocation('');
      localStorage.setItem('expressSession', JSON.stringify(espJson));
      setTimeout(() => {
        handleClose();
      }, 800);
    } else {
      dispatch(hideFilter());
      handleOpen();
    }
  };
  const renderOptions = (key: string, filter: any) => {
    switch (key) {
      case 'fast delivery':
        return (
          <li className={styles['toggle-btn']} key="11114">
            <span className={styles['title-tag']}> Check Fast Delivery</span>
            <br />
            <label className={styles['switch']}>
              <input
                id="togBtn"
                type="checkbox"
                checked={isFastDelivery}
                onChange={handleToggle}
              />
              <div
                className={`${styles['slider']} ${isFastDelivery ? styles['checked'] : ''}`}
              >
                <span className={styles['on']} />
                <span className={styles['off']} />
              </div>
            </label>
            <input type="hidden" id="togBtnHidden" defaultValue={0} />
            <br />
            <span className={styles['title-tag']}>{location}</span>
          </li>
        );

      case 'PRICE RANGE':
        return (
          <>
            {' '}
            <DiscretePriceSlider
              // options={transformedOptions}
              selectedMin={minPrice}
              selectedMax={maxPrice}
              onChange={(min, max) => {
                setMinPrice(min);
                setMaxPrice(max);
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
              minOverall={minPriceOverall}
              maxOverall={maxPriceOverall}
            />
            <li className="price-range-actions  flex justify-between mx-2 mb-2">
              {/* <WsButton
                 style={{width:"50%",lineHeight: "1.5"}}
                  className='!px-1 !py-1'
                  onClick={() => {
                
                    handleApply()
                  }}
                >Apply
                </WsButton>

                <button
                  onClick={() => {
                    setMinPrice('0');
                    setMaxPrice(maxPriceOverall);
                    setMinPrice('0');
                    setMaxPrice(maxPriceOverall);
                    handleFilterChange('pricerange', 'PRICE RANGE', '', false);
                  }}
                >
                  Reset
                </button>  */}
            </li>
            {/* <PriceRangeDropdown
                options={transformedOptions}
                selectedMin={minPrice}
                selectedMax={maxPrice}
                onChangeMin={setMinPrice}
                onChangeMax={setMaxPrice}
              /> */}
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
      case 'FIRMNESS':
        return (
          <>
            {filter.map((option: any, index: number) => {
              const val = option.filter_id;
              const pCount = getProductCount(option, 'filter');
              const checked = getFilterIsChecked(val, selectedFilters.filter);
              // .replaceAll(option.filter_group_id, '')
              // .replaceAll('-', '');
              // .replaceAll('_', '-');
              return (
                <li
                  key={index}
                  data-filter-name={filter.facetName}
                  data-filter-value={index}
                  data-id={checked}
                >
                  <label
                    className={`price-range-list ${!pCount && !checked ? 'disabled' : ''}`}
                  >
                    <input
                      type="checkbox"
                      id={val}
                      className="PriceRange"
                      name="checked_dynamic[]"
                      checked={checked}
                      // checked={selectedFilters.filter?.includes(val)}
                      value={val}
                      disabled={!option.product_count && !checked}
                      onChange={(e) =>
                        handleFilterChange(
                          'filter',
                          key,
                          e.target.value,
                          e.target.checked
                        )
                      }
                    />
                    <span title={option.name} className="dyn_Under-19999">
                      {decodeHTMLEntities(option.name)}
                      <filter className="pcounts" id={val}>
                        {`(${pCount})`}
                      </filter>
                    </span>
                  </label>
                </li>
              );
            })}
          </>
        );
      case 'FINISH':
      case 'COLOR':
        return (
          <>
            {filter.map((option: any, index: number) => {
              if (option.filter_id?.includes('undefined')) return <></>;
              const val = option.filter_id;
              const pCount = getProductCount(option, 'color');
              const checked = getFilterIsChecked(val, selectedFilters.filter);
              // .replaceAll(option.filter_group_id, '')
              // .replaceAll('-', '');
              return (
                <li
                  key={index}
                  data-filter-name={filter.facetName}
                  data-filter-value={index}
                  data-id={checked}
                >
                  <label
                    className={`price-range-list color-range-list ${!pCount && !checked ? 'disabled' : ''}`}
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
                    <span
                      title={option.name}
                      className="dyn_20 dyn_Under-19999"
                    >
                      <small className="flex text-font12">
                        <ImageWithFallback
                          height={42}
                          width={42}
                          alt={option.name}
                          className="filter-icon lazy2"
                          src={`${imageBaseUrl?.replaceAll('/cache', '')}${option.icon}`}
                        />
                        {decodeHTMLEntities(option.name)}
                      </small>
                      <filter className="pcounts" id={val}>
                        {`(${!pCount ? 0 : pCount})`}
                      </filter>
                    </span>
                  </label>
                </li>
              );
            })}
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
              // const val =
              //   startRange == 'all'
              //     ? ''
              //     : `${startRange}-${Number(startRange) + 9}`;
              return (
                <li key={index}>
                  <label className="filter-label-radio">
                    <input
                      type="radio"
                      id={option.filter_id}
                      className="PriceRange"
                      name="checked_dynamic"
                      checked={
                        !selectedFilters.discount && val == ''
                          ? true
                          : selectedFilters.discount === val
                      }
                      // checked={selectedFilters.filter?.includes(val)}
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
                      {option.name == 'All' ? 'None' : option.name}
                    </span>
                  </label>
                </li>
              );
            })}
          </>
        );
      case 'BRAND':
        return (
          <>
            {filter.map((option: any, index: number) => {
              const val = option.filter_id
                ?.replaceAll(option.filter_group_id, '')
                .replaceAll('-', '');
              const brandCount = getProductCount(option, 'brand');
              const checked = getFilterIsChecked(val, selectedFilters.brand);
              return (
                <li key={index}>
                  <label
                    className={`price-range-list ${!brandCount && !checked ? 'disabled' : ''}`}
                  >
                    <input
                      type="checkbox"
                      id={option.filter_id}
                      className="PriceRange"
                      name="checked_dynamic[]"
                      value={val}
                      checked={checked}
                      // checked={selectedFilters.brand?.includes(val)}
                      disabled={!option.product_count && !checked}
                      onChange={(e) =>
                        handleFilterChange(
                          'brand',
                          key,
                          e.target.value,
                          e.target.checked
                        )
                      }
                    />
                    <span title={option.name} className="dyn_Under-19999">
                      {decodeHTMLEntities(option.name)}
                      <filter className="pcounts" id={val}>
                        {`(${brandCount})`}
                      </filter>
                    </span>
                  </label>
                </li>
              );
            })}
          </>
        );
      case 'OTHER CATEGORIES':
        return (
          <>
            {filter.map((option: any, index: number) => {
              return (
                <li key={index} className={`${styles['other-category']}`}>
                  <span
                    title={option.name}
                    className={`${router?.query?.slug == option.keyword ? styles['active-category'] : ''}`}
                    onClick={() => handleOtherCategoryFilter(option.keyword)}
                  >
                    {decodeHTMLEntities(option.name)}
                  </span>
                </li>
              );
            })}
          </>
        );
      default:
        return (
          <>
            {filter.map((option: any, index: number) => {
              if (option.filter_id?.includes('undefined')) return <></>;
              const val = option.filter_id;
              const checked = getFilterIsChecked(val, selectedFilters.filter);
              const pCount = getProductCount(option, 'filter') ?? 0;
              return (
                <li key={index}>
                  <label
                    className={`price-range-list ${!pCount && !checked ? 'disabled' : ''}`}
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
                    <span title={option.name} className="dyn_Under-19999">
                      {decodeHTMLEntities(option.name)}
                      <filter className="pcounts" id={option.filter_id}>
                        ({pCount})
                      </filter>
                    </span>
                  </label>
                </li>
              );
            })}
          </>
        );
    }
  };

  // const getPriceFilterProductsCount = (filter_id: string, count: number) => {
  //   const filterKeys = Object.keys(selectedFilters).filter(
  //     (key) => !['order', 'sort', 'pricerange'].includes(key)
  //   );
  //   const isOnlyPriceFilter = filterKeys.every(
  //     (key) => selectedFilters[key] === ''
  //   );
  //   const priceFilterCount = filterProducts?.data?.filterCount?.price;
  //   return isOnlyPriceFilter
  //     ? count
  //     : priceFilterCount
  //       ? calculateTotalInRange(priceFilterCount, filter_id)
  //       : 0;
  // };

  /// for filter price range issue of only able to select single price range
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
  const getCountFromFilters = (filterGroup: string, filterId: string) => {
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
    if (rangeString.startsWith('Under-')) {
      return [0, parseFloat(rangeString.slice(6)) - 0.01];
    } else if (rangeString.startsWith('Over-')) {
      return [parseFloat(rangeString.slice(5)), Infinity];
    } else {
      const [min, max] = rangeString.split('-').map(parseFloat);
      return [min, max];
    }
  };

  const checkActive = (key: string) => {
    let flag = false;
    const keyLow = key?.toLocaleLowerCase();
    if (keyLow.includes('price range')) {
      if (selectedFilters?.pricerange)
        flag = selectedFilters?.pricerange?.length > 0;
    } else if (keyLow.includes('brand')) {
      if (selectedFilters?.brand) flag = selectedFilters?.brand?.length > 0;
    } else if (keyLow.includes('discount')) {
      if (selectedFilters?.discount)
        flag = selectedFilters?.discount?.length > 0;
    } else if (selectedFilters?.filter) {
      const splitArr: string[] = selectedFilters?.filter
        ?.toString()
        ?.split(',')
        ?.map((x: any) => x.split('-')[0]);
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
            else if (id === 69) flag = keyLow === 'screen size';

            if (flag) break;
          }
          if (!flag && id < 80) {
            if (id === 78) flag = keyLow === 'aligned';
            else if (id === 73 || id === 74 || id === 75)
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
    return flag ? styles['selected-active'] : '';
  };

  return (
    <>
      <div id="catFilter" className={styles['product-filter-bottom']}>
        <div className={styles['product-filter-left']}>
          {filters &&
            typeof filters === 'object' &&
            Object.entries(filters).map(
              ([key], index) =>
                key != 'DISCOUNT' && (
                  <WsTab
                    key={index}
                    label={key}
                    index={index}
                    selectedTab={selectedTab}
                    onClick={handleTabClick}
                    orientation="vertical"
                    customTabClass={checkActive(key)}
                    customTabActiveClass={`${styles['filter-active-tab']}`}
                  />
                )
            )}
        </div>
        <div className={styles['product-filter-right']}>
          {filters &&
            typeof filters === 'object' &&
            Object.entries(filters).map(([key, filter], index) => (
              <WsTabPanel
                key={key}
                value={selectedTab}
                index={index}
                orientation="vertical"
              >
                <ul
                  className={`${styles['subinner-menu']} ${styles['rightfilter']}`}
                >
                  {renderOptions(key, filter)}
                </ul>
              </WsTabPanel>
            ))}
        </div>
      </div>

      <div className={styles['filter-footer-mob']}>
        <label className={styles['filter-footer-btn']}>
          <button
            id="clearAll"
            className={`${styles['clearbtn']} ${styles['filterbtn']} font-pangramregular`}
            onClick={handleClose}
          >
            Close
          </button>
        </label>
        <label className={styles['filter-footer-btn']}>
          <button
            className={`${styles['applybtn']} ${styles['filterbtn']} ${styles['apply-btn']}`}
            onClick={handleApply}
          >
            Apply
          </button>
        </label>
      </div>
    </>
  );
};

export default CategoryFilterSideBar;
