import { capitalize } from '@/utils/common';
import Image from 'next/image';
import { filterColor } from './filterColor';
import styles from './style.module.scss';
import { useState } from 'react';

const imageBaseUrl = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;

interface RenderOptionsProps {
  filterKey: string;
  filter: any;
  handleSelection: any;
  filters?: Record<string, number>;
  isChecked?: Record<string, string>;
}

export const RenderOptions = ({
  filterKey,
  filter,
  handleSelection,
  filters = {},
  isChecked = {},
}: RenderOptionsProps) => {
  const [expandedFilters, setExpandedFilters] = useState<Record<string, boolean>>({});

  const toggleShowMore = (key: string) => {
    setExpandedFilters((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };

  const visibleOptions = expandedFilters[filterKey] ? filter.values : filter.values.slice(0, 5);
  const isImageFilter = ['color_uFilter', 'finish_uFilter'].includes(filter.facetName);

  return (
    <ul className={isImageFilter ? styles['subinner-menu'] : ''}>
      {visibleOptions.map((value: string, index: number) => {
        const colorKey = value?.toLowerCase();
        const imageSrc =
          isImageFilter && colorKey && filterColor[colorKey]
            ? `${imageBaseUrl}${filterColor[colorKey]}`
            : '';

        const facetValue = isChecked?.[filter.facetName] || '';
        const selectedValues = facetValue.match(/"([^"]+)"/g)?.map((str: string) => str.replace(/"/g, '')) || [];
        const isValueChecked = selectedValues.includes(value);

        return (
          <li key={index} data-filter-name={filter.facetName} data-filter-value={value} data-id={isValueChecked} className='block !w-full'>
            {isImageFilter ? (
              imageSrc  &&
              <p className={styles['color-list']}>
                <label className={`${styles['color-filter-list']} block`}>
                  <input
                    type="checkbox"
                    className="grp6 aftercall_-20 DynamicFlt blue"
                    name={value}
                    value={value}
                    checked={isValueChecked}
                    onChange={(e) =>
                      handleSelection(filter.facetName, e.target.value, filter.displayName)
                    }
                  />
                  <div className='flex justify-start items-center gap-3'>
                    <p className={`color-img inline-block p-[2px] ${isValueChecked ? 'border-[1px] border-secondary500 rounded-full p-[2px]' : ''}`}>
                      <Image
                        height={22}
                        width={22}
                        alt={value}
                        className={`${styles['filter-icon']} rounded-full mx-auto`}
                        src={imageSrc}
                      />
                    </p>
                    <p title={value} className="dyn_20 font-pangramregular text-font14 text-secondary700 whitespace-normal flex justify-between w-full">
                      {capitalize(value)}
                      <i
                        className={`${styles['pcounts']} m-0 block text-font13 text-secondary500 not-italic`}
                        data-grp="6"
                        id="20"
                      >
                        ({filters[value] ?? 0})
                      </i>
                    </p>
                  </div>
                </label>
              </p>
            ) : (
              <p>
                <label
                  className={`price-range-list ${!filters[value] ? 'disabled' : ''
                    }`}
                >
                  <input
                    type="checkbox"
                    className="PriceRange"
                    name={value}
                    value={value}
                    checked={isValueChecked}
                    onChange={(e) =>
                      handleSelection(filter.facetName, e.target.value, filter.displayName)
                    }
                  />
                  <span title={value} className="dyn_Under-19999 flex justify-between items-center !text-secondarytext">
                    {capitalize(value)}
                    <span className="pcounts text-right !text-xs !text-secondary500 !block !w-auto"> ({filters[value] ?? 0})</span>
                  </span>
                </label>
              </p>
            )}
          </li>
        );
      })}

      {filter.values.length > 5 && (
        <li className="relative p-3 pt-0 pr-0 flex justify-end text-right">
          <button
            className="show-more-btn font-pangrammedium tracking-wide text-font12 text-primaryBg text-right block w-full"
            onClick={() => toggleShowMore(filterKey)}
          >
            {expandedFilters[filterKey] ? 'Show Less' : 'Show More'}
          </button>
        </li>
      )}
    </ul>
  );
};
