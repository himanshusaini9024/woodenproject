import styles from './style.module.scss';
import dynamic from 'next/dynamic';
import { categories, cities } from '../customer-categories/constant';
const WsTab = dynamic(() => import('@/components/common/WsTab/WsTab'));
const WsTabPanel = dynamic(
  () => import('@/components/common/WsTab/WsTabPanel')
);
import { useState } from 'react';

interface FilterProps {
  selected: any[];
  setCity: (val: string) => void;
  setCategories: (val: string) => void;
  onClose: any;
}

const filters = {
  // Sorting: [
  //   {
  //     filter_id: '73-1530',
  //     filter_group_id: 73,
  //     sort_order: 0,
  //     name: 'Rolled Arm',
  //     icon: '',
  //     filter_display: '1',
  //     group_name: 'Designs',
  //     group_sort: 0,
  //     group_type: 'Check Box',
  //     filter_status: 1,
  //     filter_group_status: 1,
  //     option_id: 0,
  //     filter_display_name: '',
  //     originalId: 1530,
  //     product_count: 48,
  //   },
  //   {
  //     filter_id: '73-1529',
  //     filter_group_id: 73,
  //     sort_order: 0,
  //     name: 'Chesterfield',
  //     icon: '',
  //     filter_display: '1',
  //     group_name: 'Designs',
  //     group_sort: 0,
  //     group_type: 'Check Box',
  //     filter_status: 1,
  //     filter_group_status: 1,
  //     option_id: 0,
  //     filter_display_name: '',
  //     originalId: 1529,
  //     product_count: 153,
  //   },
  //   {
  //     filter_id: '73-1528',
  //     filter_group_id: 73,
  //     sort_order: 0,
  //     name: 'Traditional',
  //     icon: '',
  //     filter_display: '1',
  //     group_name: 'Designs',
  //     group_sort: 0,
  //     group_type: 'Check Box',
  //     filter_status: 1,
  //     filter_group_status: 1,
  //     option_id: 0,
  //     filter_display_name: '',
  //     originalId: 1528,
  //     product_count: 16,
  //   },
  //   {
  //     filter_id: '73-1527',
  //     filter_group_id: 73,
  //     sort_order: 0,
  //     name: 'Contemporary',
  //     icon: '',
  //     filter_display: '1',
  //     group_name: 'Designs',
  //     group_sort: 0,
  //     group_type: 'Check Box',
  //     filter_status: 1,
  //     filter_group_status: 1,
  //     option_id: 0,
  //     filter_display_name: '',
  //     originalId: 1527,
  //     product_count: 80,
  //   },
  //   {
  //     filter_id: '73-1526',
  //     filter_group_id: 73,
  //     sort_order: 0,
  //     name: 'Modern',
  //     icon: '',
  //     filter_display: '1',
  //     group_name: 'Designs',
  //     group_sort: 0,
  //     group_type: 'Check Box',
  //     filter_status: 1,
  //     filter_group_status: 1,
  //     option_id: 0,
  //     filter_display_name: '',
  //     originalId: 1526,
  //     product_count: 175,
  //   },
  // ],
  Categories: [
    {
      filter_id: '78-1604',
      filter_group_id: 78,
      sort_order: 2,
      name: 'Right',
      icon: '',
      filter_display: '2',
      group_name: 'Aligned',
      group_sort: 0,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 79,
      filter_display_name: '',
      originalId: 1604,
      product_count: 6,
    },
    {
      filter_id: '78-1603',
      filter_group_id: 78,
      sort_order: 1,
      name: 'Left',
      icon: '',
      filter_display: '2',
      group_name: 'Aligned',
      group_sort: 0,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 79,
      filter_display_name: '',
      originalId: 1603,
      product_count: 6,
    },
  ],
  Cities: [
    {
      filter_id: '5-17',
      filter_group_id: 5,
      sort_order: 4,
      name: 'Metal',
      icon: '',
      filter_display: '3',
      group_name: 'Material',
      group_sort: 1,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 27,
      filter_display_name: '',
      originalId: 17,
      product_count: 2,
    },
    {
      filter_id: '5-1403',
      filter_group_id: 5,
      sort_order: 0,
      name: 'Ash wood',
      icon: '',
      filter_display: '3',
      group_name: 'Material',
      group_sort: 1,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 27,
      filter_display_name: '',
      originalId: 1403,
      product_count: 2,
    },
    {
      filter_id: '5-1219',
      filter_group_id: 5,
      sort_order: 0,
      name: 'Suede Fabric',
      icon: '',
      filter_display: '3',
      group_name: 'Material',
      group_sort: 1,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 27,
      filter_display_name: '',
      originalId: 1219,
      product_count: 2,
    },
    {
      filter_id: '5-1023',
      filter_group_id: 5,
      sort_order: 263,
      name: 'Rope',
      icon: '',
      filter_display: '3',
      group_name: 'Material',
      group_sort: 1,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 27,
      filter_display_name: '',
      originalId: 1023,
      product_count: 2,
    },
    {
      filter_id: '5-948',
      filter_group_id: 5,
      sort_order: 247,
      name: 'Leather',
      icon: '',
      filter_display: '3',
      group_name: 'Material',
      group_sort: 1,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 27,
      filter_display_name: '',
      originalId: 948,
      product_count: 4,
    },
    {
      filter_id: '5-510',
      filter_group_id: 5,
      sort_order: 96,
      name: 'Cane',
      icon: '',
      filter_display: '3',
      group_name: 'Material',
      group_sort: 1,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 27,
      filter_display_name: '',
      originalId: 510,
      product_count: 1,
    },
    {
      filter_id: '5-474',
      filter_group_id: 5,
      sort_order: 10,
      name: 'Leatherette',
      icon: '',
      filter_display: '3',
      group_name: 'Material',
      group_sort: 1,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 27,
      filter_display_name: '',
      originalId: 474,
      product_count: 13,
    },
    {
      filter_id: '5-293',
      filter_group_id: 5,
      sort_order: 30,
      name: 'Polyester Spandex',
      icon: '',
      filter_display: '3',
      group_name: 'Material',
      group_sort: 1,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 27,
      filter_display_name: '',
      originalId: 293,
      product_count: 12,
    },
    {
      filter_id: '5-231',
      filter_group_id: 5,
      sort_order: 15,
      name: 'Cotton',
      icon: '',
      filter_display: '3',
      group_name: 'Material',
      group_sort: 1,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 27,
      filter_display_name: '',
      originalId: 231,
      product_count: 121,
    },
    {
      filter_id: '5-14',
      filter_group_id: 5,
      sort_order: 1,
      name: 'Sheesham Wood',
      icon: '',
      filter_display: '3',
      group_name: 'Material',
      group_sort: 1,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 27,
      filter_display_name: '',
      originalId: 14,
      product_count: 9,
    },
    {
      filter_id: '5-205',
      filter_group_id: 5,
      sort_order: 13,
      name: 'Velvet',
      icon: '',
      filter_display: '3',
      group_name: 'Material',
      group_sort: 1,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 27,
      filter_display_name: '',
      originalId: 205,
      product_count: 340,
    },
    {
      filter_id: '5-710',
      filter_group_id: 5,
      sort_order: 205,
      name: 'Engineered Wood',
      icon: '',
      filter_display: '3',
      group_name: 'Material',
      group_sort: 1,
      group_type: '0',
      filter_status: 1,
      filter_group_status: 1,
      option_id: 27,
      filter_display_name: 'Engineered Wood',
      originalId: 710,
      product_count: 1,
    },
  ],
};

const FilterSideBar: React.FC<FilterProps> = ({
  selected,
  setCity,
  setCategories,
  onClose,
}) => {
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState('');
  const handleTabClick = (index: number) => {
    setTab(index);
    setSearch('');
  };

  const handleClose = () => {
    onClose();
  };
  const options = [
    { value: 'Most Recent', name: 'Most Recent' },
    { value: 'Oldest', name: 'Oldest' },
    { value: 'Highest Rating', name: 'Highest Rating' },
    { value: 'Lowest Rating', name: 'Lowest Rating' },
  ];

  const handleChange = (key: string, e: any) => {
    const val = e.target.value;
    setSearch(val);
  };
  const renderOptions = (key: string) => {
    const dataArr = key == 'Categories' ? categories : cities;
    if (search.trim() !== '')
      dataArr.filter((x: string) => x.includes(search) || search.includes(x));
    switch (key) {
      case 'Sorting':
      case 'Categories':
      case 'Cities':
        return (
          <>
            <li className={`${styles['field-search-bar']}`}>
              <input
                type="search"
                value={search}
                placeholder={'Select ' + key}
                className={`${styles['form-control']}`}
                onChange={(e: any) => handleChange(key, e)}
              />
              <span className={`${styles['search-close']}`}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 20.448 20.408"
                >
                  <g transform="translate(0 0)">
                    <path
                      d="M20.448,1.786,19.263.6,10.224,9.624,1.185.6,0,1.786l9.039,9.021L0,19.828l1.185,1.183,9.039-9.021,9.039,9.021,1.185-1.183-9.039-9.021Z"
                      transform="translate(0 -0.603)"
                      fill="#000"
                    >
                      {' '}
                    </path>
                  </g>
                </svg>
              </span>
            </li>
            {key === 'Sorting'
              ? options.map((option: any, index: number) => (
                  <li key={index}>
                    <label className={`price-range-list `}>
                      <input
                        type="checkbox"
                        id={option.value}
                        className="PriceRange"
                        name="checked_dynamic[]"
                        checked={selected.find((x: any) => x.text === option)}
                        onClick={() => setCity(option.name)}
                      />
                      <span title={option.name} className="dyn_Under-19999">
                        {option.name}
                        {/* <filter className="pcounts" id={option.name}>{`10`}</filter> */}
                      </span>
                    </label>
                  </li>
                ))
              : dataArr.map((option: any, index: number) => (
                  <li key={index}>
                    <label className={`price-range-list `}>
                      <input
                        type="checkbox"
                        id={option}
                        className="PriceRange"
                        name="checked_dynamic[]"
                        checked={selected.find((x: any) => x.text === option)}
                        onClick={() => {
                          if (key === 'Cities') setCity(option);
                          else setCategories(option);
                        }}
                      />
                      <span title={option} className="dyn_Under-19999">
                        {option}
                        {/* <filter className="pcounts" id={option.name}>{`10`}</filter> */}
                      </span>
                    </label>
                  </li>
                ))}
            {/* {filter.map((option: any, index: number) => {return (<li key={index}><label className={`price-range-list `}> <input type="checkbox" id={option.filter_id} className="PriceRange" name="checked_dynamic[]" /> 
                <span title={option.name} className="dyn_Under-19999"> {option.name} <filter className="pcounts" id={option.filter_id .replaceAll(option.filter_group_id, '') .replaceAll('_', '-')} > {`10`} </filter> </span> </label> </li> );})} */}
          </>
        );
    }
  };

  return (
    <>
      <div id="catFilter" className={styles['product-filter-bottom']}>
        <div className={styles['product-filter-left']}>
          {Object.entries(filters).map(([key], index) => (
            <WsTab
              key={index}
              label={key}
              index={index}
              selectedTab={tab}
              onClick={handleTabClick}
              orientation="vertical"
              customTabClass={''}
              customTabActiveClass={`${styles['filter-active-tab']} ${styles['selected-active']}`}
            />
          ))}
        </div>
        <div className={styles['product-filter-right']}>
          {Object.entries(filters).map(([key], index) => (
            <WsTabPanel
              key={key}
              value={tab}
              index={index}
              orientation="vertical"
            >
              <ul
                className={`${styles['subinner-menu']} ${styles['rightfilter']}`}
              >
                {renderOptions(key)}
              </ul>
            </WsTabPanel>
          ))}
        </div>
      </div>

      <div className={styles['filter-footer-mob']}>
        <label className={styles['filter-footer-btn']}>
          <button
            id="clearAll"
            className={`${styles['clearbtn']} ${styles['filterbtn']}`}
            onClick={handleClose}
          >
            Close
          </button>
        </label>
        <label className={styles['filter-footer-btn']}>
          <button
            className={`${styles['applybtn']} ${styles['filterbtn']} ${styles['apply-btn']}`}
            onClick={handleClose}
          >
            Apply
          </button>
        </label>
      </div>
    </>
  );
};

export default FilterSideBar;
