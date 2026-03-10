import { capitalize } from '@/utils/common';
import { Accordion } from '@szhsin/react-accordion';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import AccordionItem from './AccordionItem';
import PriceRangeSlider from './price-range-slider/price-range-slider';
import { RenderOptions } from './renderOptions';
import styles from './style.module.scss';
import CategoryFooterMobile from '../mobile/category-filter';

const isCheckedFormat = (filters: any = {}) => {
  const transformedObject: any = {};

  for (const key in filters) {
    if (filters.hasOwnProperty(key)) {
      if (key === 'sellingPrice') {
        const priceRange = filters[key].replace(/[()"]/g, '');
        if (priceRange.includes(' TO ')) {
          transformedObject[key] = priceRange.split(' TO ');
        } else {
          transformedObject[key] = [priceRange];
        }
      } else {
        transformedObject[key] = filters[key]
          ?.replace(/[()"]/g, '')
          .split(' OR ');
      }
    }
  }

  return transformedObject;
};

interface SidebarFilterProps {
  data: any;
  stats: any;
  onFilterChange: (
    filterKey: string,
    filterValue: string,
    filterName: string
  ) => void;
  filters: any;
  isChecked: any;
  isMobile: boolean;
  setSortBy: (value: string) => void;
  sortBy: string;
}

export default function SidebarFilter({
  data,
  stats,
  onFilterChange,
  filters,
  isChecked,
  isMobile,
  setSortBy,
  sortBy,
}: SidebarFilterProps) {
  const transformedFilters: any = isCheckedFormat(isChecked) ?? {};
  const filtersApi = data?.text?.list ?? [];
  const router = useRouter();

  const [searchTerms, setSearchTerms] = useState<{ [key: string]: string }>({});

  const handleSelection: any = (
    key: any,
    filterName: any,
    parentFilter: any
  ) => {
    onFilterChange(key, filterName, parentFilter);
  };

  const checkActive = (key: string, filters: any) => {
    if (!filters[key]) return false;
    // Convert filter values into an array
    const filterValues = filters[key].split(',');
    // If at least one value exists, return true
    return filterValues.length > 0 && filterValues[0] !== '';
  };

  const handleUncheck = (key: string, value: string) => {
    const filterKeys = Object.keys(filters);
    const filterExists = filterKeys.some((filterKey) => filterKey === value);

    if (filterExists) {
      const filter = filtersApi.find(
        (filterItem: any) => filterItem.facetName === key
      );

      if (filter) {
        handleSelection(key, value, filter.displayName);
      } else {
        console.warn(`No matching filter found for facetName: ${key}`);
      }
    }
  };

  const handleSearchChange = (facetName: string, value: string) => {
    setSearchTerms((prev) => ({
      ...prev,
      [facetName]: value,
    }));
  };
  return (
    <>
      {isMobile ? (
        <CategoryFooterMobile
          setSortBy={setSortBy}
          sortBy={sortBy}
          priceRange={stats.price}
          handleSelection={handleSelection}
          filtersApi={filtersApi}
          searchTerms={searchTerms}
          filters={filters}
          isChecked={isChecked}
          transformedFilters={transformedFilters}
        />
      ) : (
        <div
          className={`${styles.filterssortsection} w-1/4`}
        // style={{ margin: '0 10px 0 10px', padding: '16px', background: '#fff' }}
        >
          <div
            id="catFilter"
            className="sidebar-filter-right shadow-sm rounded-sm"
          >
            <div className='flex justify-between px-5 pt-5'
            >
              <div
                className='font-pangrammedium text-base tracking-wide'
              >
                Filters
              </div>
              {Object.keys(transformedFilters).length > 0 && (
                <div className=''>
                  <button
                    style={{
                      position: 'unset',
                      fontSize: '14px',
                      margin: '0',
                      pointerEvents: 'auto',
                      background: 'transparent !important',
                      color: '#e27a34',
                    }}
                    onClick={(e: any) => {
                      e.preventDefault();
                      router.refresh();
                    }}
                  >
                    CLEAR ALL
                  </button>
                </div>
              )}
            </div>

            <div className={`${styles['filter-block']} border-b border-secondary200`}>
              {Object.keys(transformedFilters).map((key) => {
                if (key === 'sellingPrice') return null;
                return transformedFilters[key].map((value: any, index: any) => {
                  let displayValue = value; // Default value to display

                  // Check if the filter key is "price" and format the value correctly
                  if (key === 'sellingPrice') {
                    // Remove unwanted characters like square brackets or spaces
                    const cleanValue = value.replace(/[\[\] ]/g, '');

                    // If the price value is an array, we should combine the two values as one range.
                    // Otherwise, check if it contains 'TO' and split accordingly
                    const priceRange = cleanValue.split('TO');
                    if (priceRange.length === 2) {
                      // Format as minValue-maxValue (display range correctly)
                      displayValue = `${priceRange[0]}-${priceRange[1]}`;
                    } else if (priceRange.length === 1) {
                      // If there is only one value (should not happen normally)
                      displayValue = priceRange[0];
                    }
                  }
                  return (
                    <li key={`${key}-${index}`}>
                      {displayValue}
                      <a onClick={() => handleUncheck(key, value)}>
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 11 11"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M8.59375 2.40625L2.40625 8.59375"
                            stroke="#515151"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M8.59375 8.59375L2.40625 2.40625"
                            stroke="#515151"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    </li>
                  );
                });
              })}

            </div>

            <Accordion transition transitionTimeout={250}>
              <PriceRangeSlider
                key={JSON.stringify(data)}
                priceRange={stats.sellingPrice}
                handleSelection={handleSelection}
              />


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
                  <AccordionItem
                    key={index}
                    header={
                      <div className={styles['head']}>
                        <div
                          className={`${checkActive(filter.facetName, filters) ? styles.active : ''}`}
                        >

                          {capitalize(filter.displayName)}
                        </div>
                      </div>
                    }
                    // initialEntered={activeFilter === filter.facetName}
                    initialEntered={true}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        marginBottom: '5px',
                      }}
                    >
                      {filteredValues.length > 7 &&
                        filter.displayName == 'category' && (
                          <input
                            type="text"
                            placeholder={`Search ${filter.displayName}...`}
                            value={searchTerm}
                            onChange={(e) =>
                              handleSearchChange(
                                filter.facetName,
                                e.target.value
                              )
                            }
                            className={styles.searchInput}
                            style={{
                              width: '100%',
                              padding: '8px',
                              borderRadius: '5px',
                              border: '1px solid #ccc',
                              paddingRight: searchTerm ? '30px' : '8px',
                            }}
                          />
                        )}

                      {searchTerm && (
                        <button
                          onClick={() =>
                            handleSearchChange(filter.facetName, '')
                          }
                          style={{
                            position: 'absolute',
                            right: '10px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '16px',
                            color: '#999',
                          }}
                        >
                          ✖
                        </button>
                      )}
                    </div>

                    {filteredValues.length > 0 ? (
                      <RenderOptions
                        filterKey={filter.facetName}
                        filter={{ ...filter, values: filteredValues }}
                        handleSelection={handleSelection}
                        filters={filters}
                        isChecked={isChecked}
                      />
                    ) : (
                      <div
                        style={{
                          marginTop: '5px',
                          fontSize: '14px',
                        }}
                      >
                        <p>'No results found'</p>
                      </div>
                    )}
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </div>
      )}
    </>
  );
}
