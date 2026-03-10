import React from 'react';
import Link from 'next/link';
import styles from './style.module.scss';
import data from './constant';
import dynamic from 'next/dynamic';
const Breadcrumbs = dynamic(() => import('@/components/common/bread-crumb'));
interface SiteMapProps {
  // data: React.ReactNode[];
}

const SiteMap: React.FC<SiteMapProps> = () => {
  const dataMap = data;

  return (
    <>
      {/* breadcrumb */}
      <Breadcrumbs isSetPath />
      {/* <section className={styles['breadcrumb-section']}><div className="container-1240"><div className={`${styles['breadcrumbs']}`}><ul><li><Link href="/" className={`${styles['bread-link']}`}>Home</Link></li>
         <li><Linkhref="/customer-stories"className={`${styles['bread-link']} ${styles['active']}`}>Sitemap</Link></li></ul></div></div></section> */}
      {/* cust-banner */}
      <section className={styles['sitemap-section']}>
        <div className={styles['sitemap-inner']}>
          <div className="container-1240 px-sm-0">
            <div className={styles['sitemap-heading']}>
              <h1>Sitemap</h1>
            </div>
            <div className={styles['sitemap-content']}>
              {dataMap.map((item, index) => (
                <div key={index} className={styles['grid-col']}>
                  <h3 className={styles['sitemap-title']}>{item.heading}</h3>
                  <div className={styles['sitemap-card']}>
                    <div className={styles['sitemap-card-inner']}>
                      {item.list ? (
                        <ul>
                          {item.list.map((linkItem, idx) => (
                            <li key={idx}>
                              <Link
                                href={linkItem.href}
                                className={styles['sitemap-link']}
                              >
                                <svg
                                  width="18"
                                  height="18"
                                  viewBox="0 0 18 18"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="M11.25 14.625L5.625 9L11.25 3.375"
                                    stroke="#646464"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>

                                {linkItem.category}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SiteMap;
