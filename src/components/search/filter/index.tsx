import { useEffect, useState } from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
interface FilterProps {
  data: any;
  brands: any[];
  categories: any[];
  // sort: any;
  // order: any;
  handleFilterChange?: any;
}
const CategoryFilter: React.FC<FilterProps> = ({
  brands,
  categories,
  handleFilterChange,
  // sort,
  // order,
}) => {
  const [scrollY, setScrollY] = useState(0);
  const [sortList, setSort] = useState(false);
  const [cateList, setCate] = useState(false);
  const [priceList, setPrice] = useState(false);
  const [brandList, setBrand] = useState(false);
  const [checkedCate, setCheckedCate] = useState('');
  const [checkedbrand, setCheckedbrand] = useState(false);
  const [checked, setChecked] = useState('best_seller-desc');
  useEffect(() => {}, []);
  useEffect(() => {
    window.addEventListener('scroll', () => setScrollY(window.scrollY));
    return () => window.removeEventListener('scroll', () => setScrollY(0));
  }, []);
  const checkActive = (txt?: any) => {
    console.log('🚀 ~ checkActive ~ txt:', txt);
  };
  console.log(scrollY);
  const checboxclick = (txt: any) => {
    setChecked(txt);
    handleFilterChange(txt);
  };
  const checboxCateclick = (txt: any) => {
    setCheckedCate(txt === checkedCate ? '' : txt);
    handleFilterChange(txt === checkedCate ? '' : 'cate_' + txt);
  };
  const checboxBrandclick = (txt: any) => {
    setCheckedbrand(txt === checkedbrand ? '' : txt);
    handleFilterChange(txt === checkedCate ? '' : 'brand_' + txt);
  };

  const toggleSort = () => {
    toggleReset();
    setSort(!sortList);
  };
  const toggleCate = () => {
    toggleReset();
    setCate(!cateList);
  };
  const togglePrice = () => {
    toggleReset();
    setPrice(!priceList);
  };
  const toggleBrand = () => {
    toggleReset();
    setBrand(!brandList);
  };
  const toggleReset = () => {
    setSort(false);
    setCate(false);
    setPrice(false);
    setBrand(false);
  };
  // const setPriceUI = () => {
  //     Under ₹ 1,999
  // ₹ 2,000 - ₹ 3,999
  // ₹ 4,000 - ₹ 5,999
  // ₹ 6,000 - ₹ 7,999
  // };
  return (
    <>
      {/* <div
        className={`${styles.filters_wrpr} ${scrollY > 490 ? styles['filter-fixed'] : ''}`}
      >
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
                        value={'best_seller-desc'}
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
      </div> */}
      <section className={`${styles.filterssortsection}`}>
        <div className="container-fluid">
          <div className={styles.filterssortinner}>
            <div className={styles.filterssorcontent}>
              <ul className={styles.filterleft}>
                <li key="11111">
                  <span
                    onClick={toggleSort}
                    className={`${styles.filterbtn} ${styles.active}`}
                  >
                    Sort By
                    <WsStaticImage
                      src={'/images/fabric-sofas/filterarrow.svg'}
                      alt="hoverimg"
                      quality={75}
                      width={24}
                      height={24}
                    />
                  </span>
                  {sortList && (
                    <div className={styles['filter_dropdown']}>
                      <div className={styles['m-fiopen']}>
                        <label>
                          <input
                            type="radio"
                            onClick={() => checboxclick('best_seller-desc')}
                            name="sortingRadio"
                            className={styles['SortingFilter']}
                            checked={checked === 'best_seller-desc'}
                            defaultValue="p2c.best_seller&order=DESC"
                          />
                          <span>Recommended</span>
                        </label>
                        <label>
                          <input
                            type="radio"
                            name="sortingRadio"
                            onClick={() => checboxclick('price-asc')}
                            className={styles['SortingFilter']}
                            checked={checked === 'price-asc'}
                          />
                          <span>Price (Low to High)</span>
                        </label>
                        <label>
                          <input
                            type="radio"
                            name="sortingRadio"
                            onClick={() => checboxclick('price-desc')}
                            className={styles['SortingFilter']}
                            checked={checked === 'price-desc'}
                          />
                          <span>Price (High to Low)</span>
                        </label>
                      </div>
                    </div>
                  )}
                </li>

                <li key="11112">
                  <span> Filter By </span>
                </li>
                <li>
                  <>
                    <span
                      className={`${styles.filterbtn} ${checkActive('Categories')} `}
                      onClick={toggleCate}
                    >
                      Categories
                      <WsStaticImage
                        src={'/images/fabric-sofas/filterarrow.svg'}
                        alt="hoverimg"
                        quality={75}
                        width={24}
                        height={24}
                      />
                    </span>
                    {cateList && (
                      <div className={styles['filter_dropdown']}>
                        <div className={styles['m-fiopen']}>
                          {categories?.map((a: any) => (
                            <label key={a.category_id}>
                              <input
                                type="radio"
                                onClick={() => checboxCateclick(a.name)}
                                name="sortingRadio"
                                className={styles['SortingFilter']}
                                checked={checkedCate === a.name}
                                defaultValue="p2c.best_seller&order=DESC"
                              />
                              <span>{a.name}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                </li>
                <li>
                  <>
                    <span
                      className={`${styles.filterbtn} ${checkActive('price')} `}
                      onClick={togglePrice}
                    >
                      price range
                      <WsStaticImage
                        src={'/images/fabric-sofas/filterarrow.svg'}
                        alt="hoverimg"
                        quality={75}
                        width={24}
                        height={24}
                      />
                    </span>
                    {priceList && (
                      <div className={styles['filter_dropdown']}>
                        <div className={styles['m-fiopen']}>
                          <label>
                            <input
                              type="radio"
                              onClick={() => checboxclick('best_seller-desc')}
                              name="sortingRadio"
                              className={styles['SortingFilter']}
                              checked={checked === 'best_seller-desc'}
                              defaultValue="p2c.best_seller&order=DESC"
                            />
                            <span>Recommended</span>
                          </label>
                          <label>
                            <input
                              type="radio"
                              name="sortingRadio"
                              onClick={() => checboxclick('price-asc')}
                              className={styles['SortingFilter']}
                              checked={checked === 'price-asc'}
                            />
                            <span>Price (Low to High)</span>
                          </label>
                          <label>
                            <input
                              type="radio"
                              name="sortingRadio"
                              onClick={() => checboxclick('price-desc')}
                              className={styles['SortingFilter']}
                              checked={checked === 'price-desc'}
                            />
                            <span>Price (High to Low)</span>
                          </label>
                        </div>
                      </div>
                    )}
                  </>
                </li>
                <li>
                  <>
                    <span
                      className={`${styles.filterbtn} ${checkActive('Brand')} `}
                      onClick={toggleBrand}
                    >
                      Brand
                      <WsStaticImage
                        src={'/images/fabric-sofas/filterarrow.svg'}
                        alt="hoverimg"
                        quality={75}
                        width={24}
                        height={24}
                      />
                    </span>
                    {brandList && (
                      <div className={styles['filter_dropdown']}>
                        <div className={styles['m-fiopen']}>
                          {brands?.map((a: any) => (
                            <label key={a.category_id}>
                              <input
                                type="radio"
                                onClick={() => checboxBrandclick(a)}
                                name="sortingRadio"
                                className={styles['SortingFilter']}
                                checked={checkedbrand === a}
                                defaultValue="p2c.best_seller&order=DESC"
                              />
                              <span>{a}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CategoryFilter;
