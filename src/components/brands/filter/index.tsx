import { useEffect, useState } from 'react';
import styles from './style.module.scss';
interface FilterProps {
  data: any;
  slug?: string;
  handleFilterChange?: any;
  sort: any;
  order: any;
}

const CategoryFilter: React.FC<FilterProps> = ({
  handleFilterChange,
  sort,
  order,
}) => {
  const [scrollY, setScrollY] = useState(0);
  console.log(scrollY);
  useEffect(() => {
    window.addEventListener('scroll', () => setScrollY(window.scrollY));
    return () => window.removeEventListener('scroll', () => setScrollY(0));
  }, []);

  return (
    <>
      <div className={`${styles.filters_wrpr}`}>
        <div className="container-fluid">
          <div className={styles['filter-block']}>
            <ul className={styles['filterlist']}>
              <li className={styles['sorting-filter']}>
                Sort By :
                <div className={styles['filter_dropdown']}>
                  <div className={styles['m-fiopen']}>
                    <label>
                      <input
                        checked={!sort ? true : false}
                        className="formcheck"
                        type="radio"
                        name="sortingRadio"
                        value={'brand_order-desc'}
                        onChange={(e) => handleFilterChange(e.target.value)}
                      />
                      <span className="checkmarkbtn"></span>
                      Recommended
                    </label>
                    <label>
                      <input
                        id=""
                        className="formcheck"
                        type="radio"
                        name="sortingRadio"
                        value={'price-asc'}
                        checked={
                          sort === 'price' && order === 'ASC' ? true : false
                        }
                        onChange={(e) => handleFilterChange(e.target.value)}
                      />
                      <span className="checkmarkbtn"></span>
                      Price (Low to High)
                    </label>
                    <label>
                      <input
                        id=""
                        className="formcheck"
                        type="radio"
                        name="sortingRadio"
                        value={'price-desc'}
                        checked={
                          sort === 'price' && order === 'DESC' ? true : false
                        }
                        onChange={(e) => handleFilterChange(e.target.value)}
                      />
                      <span className="checkmarkbtn"></span>
                      Price (High to Low)
                    </label>
                    <label>
                      <input
                        id=""
                        className="formcheck"
                        type="radio"
                        name="sortingRadio"
                        value={'product_id-desc'}
                        checked={sort === 'product_id' ? true : false}
                        onChange={(e) => handleFilterChange(e.target.value)}
                      />
                      <span className="checkmarkbtn"></span>
                      Latest
                    </label>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default CategoryFilter;
