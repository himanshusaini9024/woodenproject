import Image from 'next/image';
import React, { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';

import { decodeHTMLEntities, removeEmptyObjects } from '@/utils/common';

import {
  Accordion,
  AccordionItemProps,
  AccordionItem as Item,
} from '@szhsin/react-accordion';

import { apiService } from '@/services/ApiService';
import styles from './style.module.scss';
import { AppDispatch } from '@/store';
import {
  getActiveFilter,
  getIsClearAllFilter,
  getSelectedFilters,
  setActiveFilter,
  setIsClearAllFilter,
  setPriceRange,
  setSelectedFilters,
} from '@/store/features/filterSlice';
import WsStaticImage from '@/components/common/WsStaticImage';
import { getFastChange, getFastOnOff } from '@/store/features/commonSlice';
import Link from 'next/link';

interface FilterProps {
  data: any;
  slug?: string;
  filters?: any;
  filterData?: any;
  setfilters: any;
}

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const CategorySidebarFilter: React.FC<FilterProps> = ({
  data,
  // initialFilters,
  filterData,
  filters,
  setfilters,
}) => {
  const router = useRouter();
  const query = router.query;
  const filterProducts = filterData;
  // const hasRendered = useRef(false);
  // const [scrollY, setScrollY] = useState(0);
  const dispatch = useDispatch<AppDispatch>();
  const isFastOnOff = useSelector(getFastOnOff);
  const isFastChange = useSelector(getFastChange);
  const activeFilter = useSelector(getActiveFilter);
  const selectedFilters = useSelector(getSelectedFilters);
  const isClearAllFilter = useSelector(getIsClearAllFilter);
  const filterDataRef = useRef<any>(null);

  // const sortingPortalEl = document.getElementById('sorting-portal');

  useEffect(() => {
    if (filterData && !filterDataRef.current) {
      filterDataRef.current = filterData;
    }
  }, [filterData]);

  const memoizedFilterData = filterDataRef.current;

  useEffect(() => {
    const exp = localStorage.getItem('expressSession');
    if (exp) {
      //   const espJson = JSON.parse(exp);
      // setFastDelivery(espJson.isOn);
    }
  }, [isFastOnOff, isFastChange]);

  const handleClearAll = () => {
    dispatch(setIsClearAllFilter(true));
    dispatch(
      setSelectedFilters({
        pricerange: '',
        filter: '',
        brand: '',
        order: 'DESC',
        sort: 'p.best_seller',
      })
    );
    dispatch(setPriceRange({ minValue: 0, maxValue: 0 }));
    router.push(`${query.slug}`);
  };

  const AccordionItem: React.FC<AccordionItemProps> = ({
    header,
    ...rest
  }: any) => (
    <Item
      {...rest}
      header={
        <React.Fragment>
          {header}
          <WsStaticImage
            className={styles.chevron}
            src={'/images/chevron-down.svg'}
            alt="Chevron Down"
            width={24}
            height={24}
          />
        </React.Fragment>
      }
      className={styles.item}
      buttonProps={{
        className: ({ isEnter }) =>
          `${styles.itemBtn} ${isEnter && styles.itemBtnExpanded}`,
      }}
      contentProps={{ className: styles.itemContent }}
      panelProps={{ className: styles.itemPanel }}
      headingTag={'p' as any} // Bypass TypeScript check
    />
  );

  const fetchData = async () => {
    try {
      // setLoading(true);
      const result = await apiService.get<any>(
        `category/filters?categoryId=${data.category_id}`
      );

      if (!result) {
        // setLoading(false);
        return;
      }

      setfilters(removeEmptyObjects(result.data.filters));
    } catch (error) {
      console.error('fetchData ~ error:', error);
    }
    // setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [query.slug]);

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
    dispatch(setIsClearAllFilter(false));
    dispatch(setActiveFilter(key || 'Sort By'));
    let sort = selectedFilters.sort || '';
    let order = selectedFilters.order || '';
    let arr: any = [];
    let discount = selectedFilters.discount || '';
    if (opt == 'sort') {
      switch (value) {
        case 'best_seller-desc':
          (sort = 'p.best_seller'), (order = 'DESC');
          break;
        case 'price-asc':
          (sort = 'p.price_low'), (order = 'ASC');
          break;
        case 'price-desc':
          (sort = 'p.price_high'), (order = 'DESC');
          break;
        case 'product_id-desc':
          (sort = 'p.latest_true'), (order = 'DESC');
          break;
        case 'speed_shipping-desc':
          (sort = 'p.fastShipping_true'), (order = 'DESC');
      }
    } else if (opt == 'discount') {
      discount = value;
    } else {
      const oldQuery: any = selectedFilters[opt] || null;
      arr = oldQuery
        ? oldQuery.includes(',')
          ? oldQuery.split(',')
          : [oldQuery]
        : [];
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
        arr = arr.filter((a: any) => a != value);
      }
    }
    interface queryVal {
      slug?: string;
      sort?: any;
      order?: any;
      discount?: string;
    }
    const queryVal: Partial<queryVal> = {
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

    dispatch(setSelectedFilters(queryVal));

    router.replace({
      pathname: `${query.slug}`,
      query: queryVal,
    });
  };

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
    const priceFilterCount = filterProducts?.data?.filterCount?.price;
    return isOnlyPriceFilter
      ? count
      : priceFilterCount
        ? calculateTotalInRange(priceFilterCount, filter_id)
        : 0;
  };

  const getProductCount = (option: any, type: string) => {
    if (isClearAllFilter) {
      return option.product_count;
    }

    let count = 0;

    const selectedFilter = selectedFilters?.filter?.split(',');

    const selectedFilterGroupIds = Array.isArray(selectedFilter)
      ? selectedFilter?.map((filter: string) => filter.split('-')[0])
      : selectedFilter
        ? [selectedFilter?.split('-')[0]]
        : [];

    let filter_id = option.filter_id.replaceAll(option.filter_group_id, '');
    filter_id =
      type == 'pricerange'
        ? filter_id.replace('-', '')
        : filter_id.replaceAll('-', '');

    switch (type) {
      case 'pricerange':
        count = getPriceFilterProductsCount(filter_id, option.product_count);
        break;
      case 'brand':
        count =
          filterProducts?.data?.filterCount?.brand[
            filter_id.replaceAll(' ', '_')
          ];
        break;
      case 'color':
      case 'filter':
        const isInSelectedGroup = selectedFilterGroupIds?.includes(
          option.filter_group_id.toString()
        );

        if (!isInSelectedGroup) {
          count = filterProducts?.data?.filterCount?.filter[filter_id];
        } else {
          const memoizedCount =
            memoizedFilterData?.data?.filterCount?.filter[filter_id];
          count = memoizedCount ?? option.product_count;
        }
        break;
    }

    return count || 0;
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

  const renderOptions = (key: string, filter: any, flag?: boolean) => {
    filter = filter.sort((a: any, b: any) => {
      if (a.sort_order === 0 && b.sort_order === 0) {
        return a.name.localeCompare(b.name);
      }
      return b.sort_order - a.sort_order;
    });
    switch (key) {
      case 'PRICE RANGE':
        return (
          <>
            {filter.map((option: any, index: number) => {
              const val = option.filter_id
                ?.replaceAll(option.filter_group_id, '')
                ?.replace('-', '');

              const checked = getFilterIsChecked(
                val,
                selectedFilters.pricerange
              );
              const priceCount = getProductCount(option, 'pricerange');
              if (flag) {
                if (checked)
                  return (
                    <li key={index}>
                      {decodeHTMLEntities(option.name)}
                      <Link
                        href="/"
                        onClick={(e: any) => {
                          e.preventDefault();
                          handleFilterChange('pricerange', key, val, false);
                        }}
                      >
                        <WsStaticImage
                          src={'/images/category/modal-close-img.svg'}
                          alt="modal-close-img"
                          width={8}
                          height={8}
                        />
                      </Link>
                    </li>
                  );
              } else
                return (
                  <p key={index}>
                    <label
                      className={`price-range-list ${priceCount == 0 && !checked ? 'disabled' : ''}`}
                    >
                      <input
                        type="checkbox"
                        id={option.filter_id}
                        className="PriceRange"
                        name="checked_dynamic[]"
                        checked={checked}
                        value={val}
                        disabled={!checked && priceCount === 0}
                        onChange={(e: any) =>
                          handleFilterChange(
                            'pricerange',
                            key,
                            e.target.value,
                            e.target.checked
                          )
                        }
                      />
                      <span title={option.name} className="dyn_Under-19999">
                        {option.name}
                        <span
                          className="pcounts"
                          id={option.filter_id
                            ?.replaceAll(option.filter_group_id, '')
                            ?.replaceAll('-', '')
                            ?.replaceAll('_', '-')}
                        >
                          {`(${priceCount})`}
                        </span>
                      </span>
                    </label>
                  </p>
                );
            })}
            {/* {!flag && (
              <PriceRangeFilter handleFilterChange={handleFilterChange} />
            )} */}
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
        return (
          <>
            {filter.map((option: any, index: number) => {
              const val = option.filter_id;
              // .replaceAll(option.filter_group_id, '')
              // .replaceAll('-', '');
              // .replaceAll('_', '-');
              const checked = getFilterIsChecked(val, selectedFilters.filter);
              const productCount = getProductCount(option, 'filter');
              if (flag) {
                if (checked)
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
                        />
                      </Link>
                    </li>
                  );
              } else
                return (
                  <li key={index}>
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
                      <span title={option.name} className="dyn_Under-19999">
                        {decodeHTMLEntities(option.name)}
                        <span
                          className="pcounts"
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
          </>
        );
      case 'FINISH':
      case 'COLOR':
        return (
          <>
            {filter.map((option: any, index: number) => {
              const val = option.filter_id;
              // .replaceAll(option.filter_group_id, '')
              // .replaceAll('-', '');
              const checked = getFilterIsChecked(val, selectedFilters.filter);
              const pCount = getProductCount(option, 'color');
              if (flag) {
                if (checked)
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
                        />
                      </Link>
                    </li>
                  );
              } else
                return (
                  <p key={index} className="color-list">
                    <label
                      className={`color-filter-list ${pCount == 0 && !checked ? 'disabled' : ''}`}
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
                      <span title={option.name} className="dyn_20">
                        <div  className={`color-img inline-block p-[2px] ${checked ? 'border-[1px] border-secondary500 rounded-full p-[2px]' : ''}`}>
                          <Image
                            height={42}
                            width={42}
                            alt={option.name}
                            className="filter-icon lazy2"
                            src={`${imageBaseUrl?.replaceAll('/cache', '')}${option.icon}`}
                          />
                        </div>
                        <div className="color-filter-name">
                          {decodeHTMLEntities(option.name)}
                          <span className="pcounts" data-grp="6" id="20">
                            ({pCount})
                          </span>
                        </div>
                      </span>
                    </label>
                  </p>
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
        return (
          <>
            {filter.map((option: any, index: number) => {
              const val = option.filter_id
                .replaceAll(option.filter_group_id, '')
                .replaceAll('-', '');
              const checked = getFilterIsChecked(val, selectedFilters.brand);
              const brandCount = getProductCount(option, 'brand');
              if (flag) {
                if (checked)
                  return (
                    <li key={index}>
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
                        />
                      </Link>
                    </li>
                  );
              } else
                return (
                  <p key={index}>
                    <label
                      className={`price-range-list ${brandCount == 0 && !checked ? 'disabled ' : ''}`}
                    >
                      <input
                        type="checkbox"
                        id={option.filter_id}
                        className="PriceRange"
                        name="checked_dynamic[]"
                        value={val}
                        checked={checked}
                        // checked={selectedFilters.brand?.includes(val)}
                        // disabled={option.product_count == 0}
                        // disabled={brandCount ? true : false}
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
                        <span
                          className="pcounts"
                          id={option.filter_id
                            .replaceAll(option.filter_group_id, '')
                            .replaceAll('_', '-')}
                        >
                          {/* ({option.product_count}) */}({brandCount})
                        </span>
                      </span>
                    </label>
                  </p>
                );
            })}
          </>
        );
      default:
        return (
          <>
            {filter.map((option: any, index: number) => {
              const val = option.filter_id;
              const checked = getFilterIsChecked(val, selectedFilters.filter);
              const filterCount = getProductCount(option, 'filter');
              if (flag) {
                if (checked)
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
                        />
                      </Link>
                    </li>
                  );
              } else
                return (
                  <p key={index}>
                    <label
                      className={`price-range-list ${filterCount == 0 && !checked ? 'disabled' : ''}`}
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
                        <span
                          className="pcounts"
                          id={option.filter_id
                            .replaceAll(option.filter_group_id, '')
                            .replaceAll('_', '-')}
                        >
                          ({filterCount})
                        </span>
                      </span>
                    </label>
                  </p>
                );
            })}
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

  return (
    <div
      className={`${styles.filterssortsection}`}
      style={{ margin: '0 10px 0 20px', padding: '16px', background: '#fff' }}
    >
      <div
        id="catFilter"
        className="sidebar-filter-right"
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
          }}
        >
          <div
            // className={styles.title}
            style={{
              fontSize: '18px',
              lineHeight: '22px',
              color: '#333',
              font: 'pangrammedium',
            }}
          >
            Filters
          </div>

          {showClearAll && (
            <div>
              <Link
                style={{
                  position: 'unset',
                  fontSize: '14px',
                  margin: '0',
                  pointerEvents: 'auto',
                  background: 'transparent !important',
                  color: '#e27a34',
                }}
                href="/"
                onClick={(e: any) => {
                  e.preventDefault();
                  handleClearAll();
                }}
              >
                CLEAR ALL
              </Link>
            </div>
          )}
        </div>

        {showClearAll && (
          <div className={styles['filter-block']}>
            <ul>
              {Object.entries(filters).map(
                ([key, filter]: any) =>
                  filter.length > 0 && <>{renderOptions(key, filter, true)}</>
              )}
            </ul>
          </div>
        )}
        <Accordion transition transitionTimeout={250}>
          <AccordionItem
            header={
              <div className={styles['head']}>
                <span className={styles['active']}>Sort By</span>
              </div>
            }
            key="11111111"
            initialEntered={activeFilter == 'Sort By'}
            className="sidebar-filter-head"
          >
            <ul className={styles['subinner-menu']}>
              <li>
                <label className="filter-label">
                  <input
                    checked={
                      selectedFilters.sort === 'p.best_seller' ? true : false
                    }
                    className="SortingFilter best_seller-DESC"
                    type="radio"
                    name="sortingRadio"
                    value={'best_seller-desc'}
                    onChange={(e) =>
                      handleFilterChange(
                        'sort',
                        'Sort By',
                        e.target.value,
                        e.target.checked
                      )
                    }
                  />
                  <span className="checkmarkbtn">Recommended</span>
                </label>
              </li>
              <li>
                <label className="filter-label">
                  <input
                    id=""
                    className="SortingFilter price-ASC"
                    type="radio"
                    name="sortingRadio"
                    value={'price-asc'}
                    checked={
                      selectedFilters.sort === 'p.price_low' &&
                      selectedFilters.order === 'ASC'
                        ? true
                        : false
                    }
                    onChange={(e) =>
                      handleFilterChange(
                        'sort',
                        'Sort By',
                        e.target.value,
                        e.target.checked
                      )
                    }
                  />
                  <span className="checkmarkbtn"> Price (Low to High)</span>
                </label>
              </li>
              <li>
                <label className="filter-label">
                  <input
                    id=""
                    className="SortingFilter price-DESC"
                    type="radio"
                    name="sortingRadio"
                    value={'price-desc'}
                    checked={
                      selectedFilters.sort === 'p.price_high' &&
                      selectedFilters.order === 'DESC'
                        ? true
                        : false
                    }
                    onChange={(e) =>
                      handleFilterChange(
                        'sort',
                        'Sort By',
                        e.target.value,
                        e.target.checked
                      )
                    }
                  />
                  <span className="checkmarkbtn"> Price (High to Low)</span>
                </label>
              </li>
              <li>
                <label className="filter-label">
                  <input
                    id=""
                    className="SortingFilter product_id-DESC"
                    type="radio"
                    name="sortingRadio"
                    value={'product_id-desc'}
                    checked={
                      selectedFilters.sort === 'p.latest_true' ? true : false
                    }
                    onChange={(e) =>
                      handleFilterChange(
                        'sort',
                        'Sort By',
                        e.target.value,
                        e.target.checked
                      )
                    }
                  />
                  <span className="checkmarkbtn"> Latest</span>
                </label>
              </li>
              <li>
                <label className="filter-label">
                  <input
                    className="SortingFilter speed_shipping-DESC"
                    type="radio"
                    name="sortingRadio"
                    value={'speed_shipping-desc'}
                    checked={
                      selectedFilters.sort === 'p.fastShipping_true'
                        ? true
                        : false
                    }
                    onChange={(e) =>
                      handleFilterChange(
                        'sort',
                        'Sort By',
                        e.target.value,
                        e.target.checked
                      )
                    }
                  />
                  <span className="checkmarkbtn"> Fast Shipping</span>
                </label>
              </li>
            </ul>
          </AccordionItem>

          {Object.entries(filters).map(([key, filter]: any) => (
            <>
              {filter.length > 0 && (
                <AccordionItem
                  header={
                    <div className={styles['head']}>
                      <div className={checkActive(key) ? styles.active : ''}>
                        {key}
                      </div>
                    </div>
                  }
                  key={key}
                  initialEntered={activeFilter == key}
                >
                  <ul className={styles['subinner-menu']}>
                    {renderOptions(key, filter)}
                  </ul>
                </AccordionItem>
              )}
            </>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default CategorySidebarFilter;
