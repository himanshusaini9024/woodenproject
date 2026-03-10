import { throttle } from 'lodash';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch, RootState } from '@/store';
import { getCustomerStories } from '@/store/features/customerStories';
import { useMediaQuery } from '@react-hook/media-query';
import { categories, cities } from './constant';
import styles from './style.module.scss';
import CustomerTestimonialCard from '@/components/infomation/CustomerTestimonial/CustomerTestimonialCard';
const WsSelect = dynamic(() => import('@/components/common/WsSelect'));
const CustomerStoriesFilter = dynamic(
  () => import('@/components/customer-stories/customer-stories-filter')
);
interface CustomerCategoriesProps {
  // data: React.ReactNode[];
}

const formatCustomerStory = (story: any) => {
  return {
    id: story?.uid,
    imageUrl: story?.img?.startsWith('http')
      ? story.img
      : `${process.env.NEXT_PUBLIC_PRODUCT_S3_BUCKET_BASE_URL || ''}${story.img}`,
    alt: story?.alt || 'Customer testimonial',
    productUrl: story?.product_url ? `/product/${story.product_url}` : null,
    title: story?.title || '',
    text: story?.link || '',
    name: story?.author || '',
    star: story?.rating || 0,
    createdAt: story?.scheduledate || '',
  }
}

const CustomerCategories: React.FC<CustomerCategoriesProps> = () => {
  const options = [
    { value: 'Most Recent', label: 'Most Recent' },
    { value: 'Oldest', label: 'Oldest' },
    { value: 'Highest Rating', label: 'Highest Rating' },
    { value: 'Lowest Rating', label: 'Lowest Rating' },
  ];
  const isMobile = useMediaQuery('(max-width: 768px)');
  const isTablet = useMediaQuery('(max-width: 992px)');
  const isLaptop = useMediaQuery('(min-width: 1200px)');
  const dispatch = useDispatch<AppDispatch>();
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [stories, setStories] = useState<any[]>([]);
  const [selected, setSelected] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [count, setCount] = useState(0);
  const viewCol = useSelector((state: RootState) => state.viewColumn.value);
  useEffect(() => {
    fetchStory();
  }, [count, page]);

  const fetchStory = async () => {
    try {
      if (total === 0 || total > page * 12) {
        setLoading(true);
        const url = `?limit=12&page=${page}&sort=DESC`;
        const post: any = { url };
        if (selected.length > 0) {
          const category = selected.filter((x) => x.type === 'category');
          if (category?.length > 0) {
            const str = category.map((a) => a.text);
            post.category = str.join(',');
          }
          const city = selected.filter((x) => x.type === 'city');
          if (city?.length > 0) post.city = city[0].text;
        }
        const response: any = await dispatch(getCustomerStories(post));
        const res: any = response?.payload ?? response?.data;
        if (res?.code === 200) {
          const customerStories: any[] = res?.data?.data?.customerStories || [];

          const formattedStories = customerStories.map(formatCustomerStory);

          const previous = page > 1 ? stories : [];
          const allStories = previous.concat(formattedStories);

          setTotal(res?.data?.data?.customerStoriesTotal);
          setStories(allStories);
        }

      }
    } catch (error) {
      console.error('fetchStory ~ error:', error);
    }
    setLoading(false);
  };
  const handleSelect = (selectedValues: string | string[]) => {
    console.log('🚀 ~ handleSelect ~ selectedValues:', selectedValues);
  };

  const resetState = async () => {
    setStories([]);
    setPage(1);
    setCount(count + 1);
  };
  const setCategories = (selectedValues: string | string[]) => {
    const idx = selected.findIndex((x) => x.text === selectedValues);
    if (idx < 0) {
      selected.push({ text: selectedValues, type: 'category' });
      setSelected(selected);
      resetState();
    } else removeSelected(idx);
  };
  const setCity = (selectedValues: string | string[]) => {
    const data = selected.filter((x) => x.type !== 'city');
    data.push({ text: selectedValues, type: 'city' });
    setSelected(data);
    resetState();
  };
  const removeSelected = (i: number) => {
    const data = selected;
    data.splice(i, 1);
    setSelected(data);
    setCount(count - 1);
  };
  const clearAll = () => {
    setSelected([]);
    resetState();
  };
  const getCategories = () =>
    categories.map((a: string) => {
      return { value: a, label: a };
    });
  const getCities = () =>
    cities.map((a: string) => {
      return { value: a, label: a };
    });

  const handleScroll = useCallback(
    throttle(() => {
      const productDiv: HTMLElement | null =
        document.getElementById('ws-stories');
      if (productDiv) {
        const { scrollTop, /* scrollHeight, */ clientHeight } =
          document.documentElement;
        if (
          scrollTop + clientHeight >= productDiv.offsetHeight - 150 &&
          !loading
        ) {
          setPage((prev) => prev + 1);
        }
      }
    }, 200),
    [loading]
  );
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const shouldShowSaleStrip = (index: number) => {
    switch (isLaptop ? 4 : isTablet && !isMobile ? 3 : viewCol) {
      case 3:
        return (index + 1) % 9 === 0;
      case 4:
        return (index + 1) % 8 === 0;
    }
  };

  return (
    <>
      {/* happy-customers */}
      <section className={styles['cust-category-section']} id="ws-stories">
        <div className={styles['cust-category-inner']}>
          <div className="container-fluid">
            <div className="wdRow">
              <div className="wdCol-lg-12">
                <div className={styles['cust-category-heading']}>
                  <h2>Customer Stories</h2>
                </div>
              </div>
            </div>
            <div className="wdRow wdRow-cols-1 wdRow-cols-sm-2 wdRow-cols-md-3 wdRow-cols-lg-4 wdRow-cols-xl-5 wdg-3 d-none-sm">
              <div className="wdCol">
                <div className={`${styles['cust-select']} cust-select`}>
                  <h3>Categories</h3>
                  <WsSelect
                    options={getCategories()}
                    onSelect={setCategories}
                    label="Select Category"
                  />
                </div>
              </div>
              <div className="wdCol">
                <div className={`${styles['cust-select']} cust-select`}>
                  <h3>City</h3>
                  <WsSelect
                    options={getCities()}
                    onSelect={setCity}
                    label="Select Cities"
                  />
                </div>
              </div>
              <div className="wdCol ml-auto">
                <div className={`${styles['cust-select']} cust-select`}>
                  <h3>Sort By</h3>
                  <WsSelect
                    options={options}
                    onSelect={handleSelect}
                    label="Most Recent"
                  />
                </div>
              </div>
            </div>
            <div className="container-fluid">
              <ul className={styles['clearlist']}>
                {selected?.map((x: any, i: number) => (
                  <li className={styles['filter-block']} key={'select' + i}>
                    {x.text}
                    <span
                      onClick={() => removeSelected(i)}
                      className={styles['close-filter']}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={14}
                        height={14}
                        viewBox="0 0 20.448 20.408"
                      >
                        <g transform="translate(0 0)">
                          <path
                            d="M20.448,1.786,19.263.6,10.224,9.624,1.185.6,0,1.786l9.039,9.021L0,19.828l1.185,1.183,9.039-9.021,9.039,9.021,1.185-1.183-9.039-9.021Z"
                            transform="translate(0 -0.603)"
                            fill="#000"
                          />
                        </g>
                      </svg>
                    </span>
                  </li>
                ))}
                {selected?.length > 0 && (
                  <li
                    className={styles['clear-filter']}
                    onClick={clearAll}
                    id="clareAll"
                  >
                    <span className={styles['btnclear']}>Clear All</span>
                  </li>
                )}
              </ul>
            </div>
            <div className={styles['cust-category-content']}>
              <div className="wdRow wdRow-cols-1 wdRow-cols-sm-2 wdRow-cols-md-3 wdRow-cols-lg-4  wdgx-2 wdgy-4 ">
                {stories?.map((story: any, i: number) => (
                  <>
                    <div className="wdCol" key={'story' + i}>
                      <CustomerTestimonialCard review={story} />
                    </div>
                    {shouldShowSaleStrip(i) && i + 1 !== 3 * viewCol && (
                      <div className="wdCol-12">
                        <Link
                          href={`${process.env.NEXT_PUBLIC_BASE_URL}/`}
                          className={styles['cust-categ-banner']}
                        >
                          <WsStaticImage
                            src={'/images/offer/strip-furniture.jpg'}
                            quality={75}
                            height={147}
                            width={1310}
                            alt="furniture"
                          />
                        </Link>
                      </div>
                    )}
                  </>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <CustomerStoriesFilter
        selected={selected}
        setCategories={setCategories}
        setCity={setCity}
      />
    </>
  );
};

export default CustomerCategories;
