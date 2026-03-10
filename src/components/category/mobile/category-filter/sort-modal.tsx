import React from 'react';
import styles from './sort-modal.module.scss';
import { useSelector } from 'react-redux';
import { getSelectedFilters } from '@/store/features/filterSlice';
import WsStaticImage from '@/components/common/WsStaticImage';

interface SortModalProps {
  handleSortClose: () => void;
  handleFilterChange: (
    key: string,
    label: string,
    value: string,
    checked: boolean
  ) => void;
}

const sortOptions = [
  {
    label: 'Recommended',
    value: 'best_seller-desc',
    sortKey: 'p.best_seller',
  },
  {
    label: 'Price (Low to High)',
    value: 'price-asc',
    sortKey: 'p.price_low',
    orderKey: 'ASC',
  },
  {
    label: 'Price (High to Low)',
    value: 'price-desc',
    sortKey: 'p.price_high',
    orderKey: 'DESC',
  },
  {
    label: 'Latest',
    value: 'product_id-desc',
    sortKey: 'p.latest_true',
  },
  {
    label: 'Fast Shipping',
    value: 'speed_shipping-desc',
    sortKey: 'p.fastShipping_true',
  },
];

const SortModal: React.FC<SortModalProps> = ({
  handleSortClose,
  handleFilterChange,
}) => {
  const selectedFilters = useSelector(getSelectedFilters);

  const isChecked = (option: (typeof sortOptions)[0]) => {
    const { sortKey, orderKey } = option;
    return (
      selectedFilters.sort === sortKey &&
      (orderKey ? selectedFilters.order === orderKey : true)
    );
  };

  return (
    <div className={`${styles['sortfilter-box']} ${styles['short-by']}`}>
      <p className={styles['close-filter-sort']} onClick={handleSortClose}>
        <WsStaticImage
          src="/images/category/modal-close-img.svg"
          alt="media"
          width={16}
          height={16}
        />
      </p>
      <span className={styles['sort-head']}>SORT BY</span>
      <ul className={styles['sorting-filter-list']}>
        {sortOptions.map((option) => (
          <li key={option.value} className={styles['sorting-filter']}>
            <div className="SelectBox">
              <label>
                {option.label}
                <input
                  className="formcheck"
                  type="radio"
                  name="sortingRadio"
                  value={option.value}
                  checked={isChecked(option)}
                  onChange={(e) =>
                    handleFilterChange(
                      'sort',
                      'Sort By',
                      e.target.value,
                      e.target.checked
                    )
                  }
                />
                <span className="checkmarkbtn"></span>
              </label>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SortModal;
