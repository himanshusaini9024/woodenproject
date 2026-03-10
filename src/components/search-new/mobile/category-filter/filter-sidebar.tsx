import styles from './style.module.scss';
import dynamic from 'next/dynamic';
const WsTab = dynamic(() => import('@/components/common/WsTab/WsTab'));
const WsTabPanel = dynamic(
  () => import('@/components/common/WsTab/WsTabPanel')
);
import { capitalize } from '@/utils/common';
import { RenderOptions } from '../../sidebar/renderOptions';
import PriceRangeSlider from '../../sidebar/price-range-slider/price-range-slider';
import { useState } from 'react';

interface FilterProps {
  priceRange: any;
  handleSelection: (value: string) => void;
  handleClose?: any;
  handleClearAll: (value: string) => void;
  filtersApi: any;
  searchTerms: any;
  filters: any;
  isChecked: any;
  transformedFilters: any;
}

const CategoryFilterSideBar: React.FC<FilterProps> = ({
  handleClose,
  priceRange,
  handleSelection,
  handleClearAll,
  filtersApi,
  searchTerms,
  filters,
  isChecked,
  transformedFilters,
}) => {
  // const intialFilter = initialFilters || {
  //   'PRICE RANGE': [],
  //   'MORE FILTER': [],
  // };
  const [selectedTab, setSelectedTab] = useState('material_uFilter');
  const handleTabClick = (index: string) => {
    setSelectedTab(index);
  };
  const checkActive = (key: string, filters: Record<string, string>) => {
    console.log('checkActive -> key:', handleClearAll);

    if (!filters || Object.keys(filters).length === 0) {
      console.warn('Filters is empty or undefined.');
      return '';
    }

    if (!filters[key]) {
      console.warn(`Key "${key}" not found in filters.`);
      return '';
    }

    const filterValues =
      typeof filters[key] === 'string' ? filters[key].split(',') : [];

    return filterValues.length > 0 &&
      filterValues.some((value) => value.trim() !== '')
      ? styles['selected-active']
      : '';
  };

  if (!transformedFilters || !filtersApi) {
    return null;
  }
  return (
    <>
      <div id="catFilter" className={styles['product-filter-bottom']}>
        <div className={styles['product-filter-left']}>
          {Object.keys(transformedFilters).map((key) => {
            if (key === 'price') return null;
            return transformedFilters[key].map((value: any, index: any) => {
              let displayValue = value;
              console.log('TCL: displayValue', displayValue);
              if (key === 'price') {
                const cleanValue = value.replace(/[\[\] ]/g, '');
                const priceRange = cleanValue.split('TO');
                if (priceRange.length === 2) {
                  displayValue = `${priceRange[0]}-${priceRange[1]}`;
                } else if (priceRange.length === 1) {
                  displayValue = priceRange[0];
                }
              }
              return null;
              return <li key={`${key}-${index}`}>{key}</li>;
            });
          })}

          {filtersApi.map((filter: any, index: number) => (
            <WsTab
              key={index}
              label={capitalize(filter.displayName)}
              index={filter.facetName}
              selectedTab={selectedTab}
              onClick={handleTabClick}
              orientation="vertical"
              customTabClass={checkActive(filter.facetName, filters)}
              customTabActiveClass={`${styles['filter-active-tab']}`}
            />
          ))}
        </div>
        <div className={styles['product-filter-right']}>
          {selectedTab == 'ab' && (
            <PriceRangeSlider
              priceRange={priceRange}
              handleSelection={handleSelection}
            />
          )}
          {filtersApi.map((filter: any, index: number) => {
            const searchTerm = searchTerms[filter.facetName] || '';
            const filteredValues =
              Array.isArray(filter.values) &&
              filter.values.filter(
                (value: any) =>
                  typeof value === 'string' &&
                  value.toLowerCase().includes(searchTerm.toLowerCase())
              );
            return (
              <WsTabPanel
                key={index}
                value={selectedTab}
                index={filter.facetName}
                orientation="vertical"
              >
                <ul
                  className={`${styles['subinner-menu']} ${styles['rightfilter']}`}
                >
                  <RenderOptions
                    filterKey={filter.facetName}
                    filter={{ ...filter, values: filteredValues }}
                    handleSelection={handleSelection}
                    filters={filters}
                    isChecked={isChecked}
                  />
                </ul>
              </WsTabPanel>
            );
          })}
        </div>
      </div>

      <div className={styles['filter-footer-mob']}>
        <label className={styles['filter-footer-btn']}>
          <button
            id="clearAll"
            className={`${styles['clearbtn']} ${styles['filterbtn']}`}
            onClick={() => handleClose()}
          >
            Close
          </button>
        </label>
        <label className={styles['filter-footer-btn']}>
          <button
            className={`${styles['applybtn']} ${styles['filterbtn']} ${styles['apply-btn']}`}
            onClick={() => handleClose()}
          >
            Apply
          </button>
        </label>
      </div>
    </>
  );
};

export default CategoryFilterSideBar;
