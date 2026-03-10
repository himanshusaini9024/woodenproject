import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

const sortObject = [
  { key: 'Recommended', value: 'recommended' },
  { key: 'Low to High', value: 'price asc' },
  { key: 'High to Low', value: 'price desc' },
  { key: 'Latest', value: 'badge desc' },
  { key: 'Discount', value: 'discount desc' },
];

interface SortModalProps {
  setSortBy: (value: string) => void;
  sortBy: string;
  handleSortClose: any;
}
const SortModal: React.FC<SortModalProps> = ({
  handleSortClose,
  setSortBy,
  sortBy,
}) => {
  const handleSortChange = (sortType: string) => {
    setSortBy(sortType);
    handleSortClose(true);
  };

  return (
    <div className={`${styles['sortfilter-box']} ${styles['short-by']}`}>
      <p className={styles['close-filter-sort']} onClick={handleSortClose}>
        {' '}
        <WsStaticImage
          src={'/images/category/modal-close-img.svg'}
          alt="media"
          width={16}
          height={16}
        />
      </p>
      <span className={styles['sort-head']}>SORT BY</span>
      <ul className={styles['sorting-filter-list']}>
        {sortObject.map(({ key, value }) => (
          <li className={styles['sorting-filter']} key={key}>
            <div className="SelectBox">
              <label className='!text-secondary700'>
                {key}
                <input
                  checked={sortBy == value ? true : false}
                  className="formcheck"
                  type="radio"
                  name="sortingRadio"
                  value={'best_seller-desc'}
                  onChange={() => handleSortChange(value)}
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
