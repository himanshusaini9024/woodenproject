import React from 'react';
import styles from './style.module.scss';

const sortObject = [
  { key: 'Recommended', value: 'recommended' },
  { key: 'Low to High', value: 'sellingPrice asc' },
  { key: 'High to Low', value: 'sellingPrice desc' },
  { key: 'Latest', value: 'date_added desc' },
  { key: 'Discount', value: 'discount desc' },
];

interface SortByProps {
  setSortBy: (value: string) => void;
  sortBy: string;
}

const SortBy: React.FC<SortByProps> = ({ setSortBy, sortBy }) => {
  // const [activeSort, setActiveSort] = useState('Recommended');
  const handleSortChange = (sortType: string) => {
    setSortBy(sortType);
    // setActiveSort(sortType);
  };

  return (
    <div className={styles.SortbySection}>
      <div className={styles.Section}>
        <p className={styles.Title}>Sort By :</p>
        <div className={styles.Types}>
          {sortObject.map(({ key, value }) => (
            <span
              key={key}
              className={`${styles.SortItem} ${sortBy == value ? styles.active : ''}`}
              onClick={() => {
                handleSortChange(value);
              }}
            >
              {key}
            </span>
          ))}
          <div className={styles.bottomBrdr}></div>
        </div>
      </div>
    </div>
  );
};

export default SortBy;
