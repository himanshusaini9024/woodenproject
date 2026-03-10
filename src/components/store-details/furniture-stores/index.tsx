import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import WsStaticImage from '@/components/common/WsStaticImage';

const Description = dynamic(() => import('./description'), { ssr: false });
interface FurnitureStoresProps {
  // data: React.ReactNode[];
}

const FurnitureStores: React.FC<FurnitureStoresProps> = () => {
  return (
    <>
      {/* cust-banner */}
      <section className={styles['furnitur-store-section']}>
        <div className={styles['furnitur-store-inner']}>
          <div className="container-1250 px-sm-0">
            <div className="wdRow">
              <div className="wdCol-12">
                <div className={styles['heading']}>
                  <h2>Furniture Stores In Bangalore</h2>
                  <Description />
                </div>
                <div className={styles['furnitur-store-search']}>
                  <div className={styles['input-group']}>
                    <span className={styles['input-group-text']}>
                      <WsStaticImage
                        src={'/images/store/gps.svg'}
                        quality={75}
                        height={25}
                        width={25}
                        alt="furniture"
                      />
                    </span>
                    <input
                      type="text"
                      placeholder="Enter City Name or Pincode"
                      name="alternateTelephone"
                      className={`${styles['form-control']}`}
                      id="Search city"
                    />
                    <Link href="/offline-furniture-store">
                      <span
                        className={`${styles['input-group-text']} ${styles['input-group-img']}`}
                      >
                        OTHER CITY
                        <WsStaticImage
                          src={'/images/store/Search.svg'}
                          quality={75}
                          height={25}
                          width={25}
                          alt="furniture"
                        />
                      </span>
                    </Link>
                  </div>
                  <p>
                    Sorry! Looks Like We're Not Nearby. But Stay tuned, we are
                    growing! Meanwhile, check out our other stores in below
                    cities.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className={styles['furnitur-store-middle-section']}>
            <div className="container-1250">
              <div className={styles['furnitur-store-content']}>
                <div className="wdRow">
                  <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-12">
                    <div className={styles['furnitur-store-left']}>
                      <ul className={styles['city-list']}>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-1.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in Kalyan Nagar, Bangalore
                                </Link>
                                <p>
                                  232 & 234, 1st Floor, Banaswadi, 100 Feet Rd,
                                  HRBR Layout, Kalyan Nagar, Bengaluru,
                                  Karnataka 560043
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-2.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in Whitefield, Bangalore
                                </Link>
                                <p>
                                  First Floor, Above Anand Sweets & Savouries,
                                  Whitefield Main Rd, Bengaluru, Karnataka
                                  560066
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-3.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in HSR Layout, Bangalore
                                </Link>
                                <p>
                                  1321, Ground Floor, SV Arcade Building, 27th
                                  Main Rd, Near Coal Spark, PWD Quarters, Sector
                                  2, HSR Layout, Bengaluru, Karnataka 560102
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-4.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in JP Nagar, Bangalore
                                </Link>
                                <p>
                                  Municipal No. 745/AB, First Floor, Shravanee
                                  Square, 24th Main, 15th Cross Rd, Phase 6 JP
                                  Nagar, Bengaluru, Karnataka, 560078
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-5.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in Sadashiv Nagar, Bangalore
                                </Link>
                                <p>
                                  1&2 Floor, Ashirwad Complex, Sankey Rd, Lower
                                  Palace Orchards, Sadashiv Nagar, Bengaluru,
                                  Karnataka 560080
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-6.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in Indira Nagar, Bangalore
                                </Link>
                                <p>
                                  First Floor, R.G Towers, Above Suvasa Store,
                                  BBMP Khata No.1137, 100 Feet Rd, HAL 2nd
                                  Stage, Indiranagar, Bengaluru, Karnataka
                                  560038
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-7.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in Basaveshwaranagar,
                                  Bangalore
                                </Link>
                                <p>
                                  Plot No. 12, 80 Feet Ring Rd, K.H.B, 2nd
                                  Stage, Basaveshwar Nagar, Bengaluru, Karnataka
                                  560079
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-8.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in HRBR Kalyan Nagar,
                                  Bangalore
                                </Link>
                                <p>
                                  608, 5th A Cross Rd, Opposite Royal Concorde
                                  International, HRBR Layout 2nd Block, HRBR
                                  Layout, Kalyan Nagar, Bengaluru, Karnataka
                                  560043
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-9.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in Koramangala, Bangalore
                                </Link>
                                <p>
                                  Ground and First Floor, bearing No.387,
                                  situated at Koramangala 4th Block, Bengaluru
                                  560034
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-10.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in Electronic City, Bangalore
                                </Link>
                                <p>
                                  Site no. 10, 1st Cross Rd, Neeladri Nagar,
                                  Electronics City Phase 1, Electronic City,
                                  Bengaluru, Karnataka 560100
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-11.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in Thanisandra, Bangalore
                                </Link>
                                <p>
                                  Unit-1, First Floor, Survey No.84/2 and 84/3
                                  Muncipal No -20/84/2/84/3, Monarch Serenity,
                                  Thanisandra, Bengaluru, Karnataka 560077
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-12.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in RR Nagar, Bangalore
                                </Link>
                                <p>
                                  466/B, 1st floor, 15th Cross, Ideal Homes
                                  Township, 80 feet road, RR Nagar, Bangalore,
                                  India-560098
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-13.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in Yelahanka, Bangalore
                                </Link>
                                <p>
                                  Kodigehalli gate, GMS ARCADE No 102/3 Bellary
                                  Road, Post, Sahakar Nagar, Bengaluru,
                                  Karnataka 560092
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-14.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in Jaya Nagar, Bangalore
                                </Link>
                                <p>
                                  364/1, 1st & 2nd Floor, Sri Srinivasa Mansion,
                                  10th B Main Rd, Jayanagar 3rd Block,
                                  Jayanagar, Bengaluru, Karnataka 560011
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-15.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in Kanakapura, Bangalore
                                </Link>
                                <p>
                                  3rd Floor, Above Anand Sweets & Savouries,
                                  Opposite Yellamma Dasappa Institute Of
                                  Technology, Kanakapura Rd, Bangalore City
                                  Municipal Corporation Layout, Bengaluru,
                                  Karnataka 560062
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-16.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Furniture Store in Sarjapura, Bangalore
                                </Link>
                                <p>
                                  Dommasandra, Opp Indian Oil Sarjapura Main
                                  Road, Anekal, Taluk, Bengaluru, Karnataka
                                  562125
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-17.jpg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Airport Road, Bangalore
                                </Link>
                                <p>
                                  Survey No 11, New Airport Road, Chikkajala,
                                  Bengaluru, Karnataka 562157
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                        <li>
                          <div className={styles['furnitur-store-card']}>
                            <div
                              className={styles['furnitur-store-card-inner']}
                            >
                              <Link
                                className={styles['furnitur-store-img']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/fur-store-18.jpeg'}
                                  quality={75}
                                  height={135}
                                  width={200}
                                  alt="furniture"
                                />
                              </Link>
                              <div className={styles['furnitur-store-text']}>
                                <Link
                                  className={styles['furn-str-link']}
                                  href={'#'}
                                >
                                  Marathahalli, Bangalore
                                </Link>
                                <p>
                                  No 90/4, ARR Royal, Outer Ring Rd, next to
                                  hotel Radisson Blu, Marathahalli, Bengaluru,
                                  Karnataka 560037
                                </p>
                                <div
                                  className={styles['furnitur-store-bottom']}
                                >
                                  <Link
                                    className={styles['furn-str-dirct']}
                                    href={'#'}
                                  >
                                    <WsStaticImage
                                      src={'/images/store/direct-location.svg'}
                                      quality={75}
                                      height={21}
                                      width={21}
                                      alt="furniture"
                                    />{' '}
                                    Get Direction
                                  </Link>
                                  <Link
                                    className={styles['view-detail-btn']}
                                    href={'#'}
                                  >
                                    View Detail
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div
                              className={`${styles['furnitur-store-bottom']} ${styles['furnitur-store-bottom-mobile']}`}
                            >
                              <Link
                                className={styles['furn-str-dirct']}
                                href={'#'}
                              >
                                <WsStaticImage
                                  src={'/images/store/direct-location.svg'}
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className={styles['view-detail-btn']}
                                href={'#'}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-12">
                    <div className={styles['expe-stores-map']}>
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15281510.533710891!2d72.11084008847716!3d20.757378152060404!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1721630493450!5m2!1sen!2sin"
                      // loading="lazy"
                      ></iframe>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FurnitureStores;
