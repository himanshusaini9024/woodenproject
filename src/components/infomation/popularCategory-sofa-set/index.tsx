// export default PopularSofa;
import { AppDispatch } from '@/store';
import { fetchCategoriesProducts } from '@/store/features/populerProductsSlice';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import styles from './style.module.scss';

interface PopularSofaProps {
  data: {
    title: string;
    items: Array<{
      title: string;
      href: string;
      linkName: string;
      items: Array<{
        url: string;
        imgSrc: string;
        altText: string;
        name: string;
        price: string;
        offPrice: string;
        discount: string;
      }>;
    }>;
  };
}

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const PopularSofa: React.FC<PopularSofaProps> = ({ data }) => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchCategoriesProducts({ categoryId: 1 })).then(
      (response: any) => {
        console.log('Fetched Categories Data:', response);
      }
    );
  }, [dispatch]);

  const [activeTab, setActiveTab] = useState(0);

  const handleTabChange = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    setActiveTab(index);
  };

  const tabData = data?.items?.[activeTab];

  return (
    <>
      {data?.items?.length > 0 ? (
        <section className={styles.populrsofasection}>
          <div className={styles.populrsofainner}>
            <div className="wdRow">
              <div className="wdCol-lg-12">
                <div className={styles.populrsofaheading}>
                  <h2>{data?.title ?? 'Popular Sofa Sets'}</h2>
                  <p>Design Your Home Decor, Your Way</p>
                </div>
              </div>
            </div>
            <div className={styles.populrsofacontent}>
              <div className="wdRow">
                <div className="wdCol-lg-12">
                  <div className={styles.tabstop}>
                    <ul className="sofa-tabs">
                      {data.items.map((item, index) => (
                        <li key={index}>
                          <p
                            className={`tab-btn ${activeTab === index ? 'active' : ''}`}
                            onClick={(e) => handleTabChange(e, index)}
                          >
                            {item.title}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="tab-content">
                <div className="wdRow wdgx-3">
                  {tabData?.items?.map((product, index) => (
                    <div
                      className="wdCol-lg-3 wdCol-md-3 wdCol-sm-6 wdCol-12"
                      key={index}
                    >
                      <Link
                        href={product.url}
                        className={styles.populrsofacard}
                      >
                        <div className={styles.populrsofaimg}>
                          <Image
                            src={`${imageBaseUrl?.replaceAll('cache/', '')}${product.imgSrc}`}
                            alt={product.altText}
                            title={product.name}
                            width={500}
                            height={500}
                            data-was-processed="true"
                          />
                        </div>
                        <div className={styles.populrsofatext}>
                          <p>{product.name}</p>
                          <p className={styles.price}>
                            {product.price}{' '}
                            <del className={styles.offprice}>
                              {product.offPrice}
                            </del>
                            <span className={styles.discountoff}>
                              {product.discount}
                            </span>
                          </p>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
                <div className="wdRow">
                  <div className="wdCol-lg-12">
                    <div className={styles.viewsofabutton}>
                      <Link
                        href={tabData?.href ?? '#'}
                        className="btn secondary-btn"
                      >
                        {tabData?.linkName ?? 'View All'}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <p>No sofas available. Please check back later.</p>
      )}
    </>
  );
};

export default PopularSofa;
