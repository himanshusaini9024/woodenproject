import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

interface SortModalProps {
  handleSortClose: any;
  handleFilterChange: any;
  sort: any;
  order: any;
}
const SortModal: React.FC<SortModalProps> = ({
  handleSortClose,
  handleFilterChange,
  sort,
  order,
}) => {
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
        <li className={styles['sorting-filter']}>
          <div className="SelectBox">
            <label>
              Recommended
              <input
                checked={!sort ? true : false}
                className="formcheck"
                type="radio"
                name="sortingRadio"
                value={'best_seller-desc'}
                onChange={(e) => handleFilterChange(e.target.value)}
              />
              <span className="checkmarkbtn"></span>
            </label>
          </div>
        </li>
        <li className={styles['sorting-filter']}>
          <div className="SelectBox">
            <label>
              Price (Low to High)
              <input
                id=""
                className="formcheck"
                type="radio"
                name="sortingRadio"
                value={'price-asc'}
                checked={sort === 'price' && order === 'ASC' ? true : false}
                onChange={(e) => handleFilterChange(e.target.value)}
                // onChange={onOrderByChanged}
              />
              <span className="checkmarkbtn"></span>
            </label>
          </div>
        </li>
        <li className={styles['sorting-filter']}>
          <div className="SelectBox">
            <label>
              Price (High to Low)
              <input
                id=""
                className="formcheck"
                type="radio"
                name="sortingRadio"
                value={'price-desc'}
                checked={sort === 'price' && order === 'DESC' ? true : false}
                onChange={(e) => handleFilterChange(e.target.value)}
                // onChange={onOrderByChanged}
              />
              <span className="checkmarkbtn"></span>
            </label>
          </div>
        </li>
        <li className={styles['sorting-filter']}>
          <div className="SelectBox">
            <label>
              Latest
              <input
                id=""
                className="formcheck"
                type="radio"
                name="sortingRadio"
                value={'product_id-desc'}
                checked={sort === 'product_id' ? true : false}
                onChange={(e) => handleFilterChange(e.target.value)}
                // onChange={onOrderByChanged}
              />
              <span className="checkmarkbtn"></span>
            </label>
          </div>
        </li>
      </ul>
    </div>
  );
};

export default SortModal;
