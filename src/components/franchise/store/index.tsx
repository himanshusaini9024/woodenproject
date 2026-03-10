import React from 'react';
import Style from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';
const Store = () => {
  return (
    <>
      <section className={Style['store-section']}>
        <div className="container-1200">
          <div className={Style['heading']}>
            <h2>
              <span>100+</span> Experience Stores Across India
            </h2>
            <p>
              Experience the premium furniture like never before with our
              exclusive experience stores available across India, <br /> at
              convenient locations near you!
            </p>
          </div>

          <div className={Style['store-map']}>
            <WsStaticImage
              src={'/images/franchise/store-map.png'}
              alt="Map"
              width={784}
              height={633}
            />
          </div>
        </div>

        <div className={Style['store-cities']}>
          <div className="container-1300 px-sm-0">
            <div
              className={`${Style['cities-details']} ${Style['store-cities-desktop']}`}
            >
              <Link href="/furniture-in-thane-mumbai">
                <div className={Style['cities-card']}>
                  <div className={Style['cities-store-img']}>
                    <WsStaticImage
                      src={'/images/franchise/store-2.jpg'}
                      alt="Mumbai stores"
                      width={224}
                      height={189}
                    />
                  </div>
                  <div className={Style['cities-store-name']}>
                    <div className={Style['cities-store-name-details']}>
                      {/* <h5>Bangalore</h5> */}
                      <p>Thane, Mumbai</p>
                    </div>
                  </div>
                </div>
              </Link>
              <Link href="/furniture-store-kirti-nagar-delhi">
                <div className={Style['cities-card']}>
                  <div className={Style['cities-store-img']}>
                    <WsStaticImage
                      src={'/images/franchise/store-3.jpg'}
                      alt="Delhi stores"
                      width={224}
                      height={189}
                    />
                  </div>
                  <div className={Style['cities-store-name']}>
                    <div className={Style['cities-store-name-details']}>
                      {/* <h5>Mumbai</h5> */}
                      <p>Kirti Nagar, Delhi</p>
                    </div>
                  </div>
                </div>
              </Link>
              <Link href="/furniture-store-udaipur">
                <div className={Style['cities-card']}>
                  <div className={Style['cities-store-img']}>
                    <WsStaticImage
                      src={'/images/franchise/store-1.jpg'}
                      alt="udaipur stores"
                      width={224}
                      height={189}
                    />
                  </div>
                  <div className={Style['cities-store-name']}>
                    <div className={Style['cities-store-name-details']}>
                      {/* <h5>Chennai</h5> */}
                      <p>Udaipur</p>
                    </div>
                  </div>
                </div>
              </Link>
              <Link href="/furniture-kalyan-nagar-bangalore">
                <div className={Style['cities-card']}>
                  <div className={Style['cities-store-img']}>
                    <WsStaticImage
                      src={'/images/franchise/store-4.jpg'}
                      alt="Bangalore stores"
                      width={224}
                      height={189}
                    />
                  </div>
                  <div className={Style['cities-store-name']}>
                    <div className={Style['cities-store-name-details']}>
                      {/* <h5>Hyderabad</h5> */}
                      <p>Kalyan Nagar,Bangalore</p>
                    </div>
                  </div>
                </div>
              </Link>
              <Link href="/furniture-store-lucknow">
                <div className={Style['cities-card']}>
                  <div className={Style['cities-store-img']}>
                    <WsStaticImage
                      src={'/images/franchise/store-5.jpg'}
                      alt="Lucknow stores"
                      width={224}
                      height={189}
                    />
                  </div>
                  <div className={Style['cities-store-name']}>
                    <div className={Style['cities-store-name-details']}>
                      {/* <h5>Pune</h5> */}
                      <p>Lucknow Store</p>
                    </div>
                  </div>
                </div>
              </Link>
              <Link href="/furniture-store-hsr-layout-bangalore">
                <div className={Style['cities-card']}>
                  <div className={Style['cities-store-img']}>
                    <WsStaticImage
                      src={'/images/franchise/store-6.jpg'}
                      alt="Bangalore stores"
                      width={224}
                      height={189}
                    />
                  </div>
                  <div className={Style['cities-store-name']}>
                    <div className={Style['cities-store-name-details']}>
                      {/* <h5>Delhi</h5> */}
                      <p>HSR Layout,Bangalore</p>
                    </div>
                  </div>
                </div>
              </Link>
              <Link href="/furniture-store-whitefield-bangalore">
                <div className={Style['cities-card']}>
                  <div className={Style['cities-store-img']}>
                    <WsStaticImage
                      src={'/images/franchise/store-7.jpg'}
                      alt="Bangalore stores"
                      width={224}
                      height={189}
                    />
                  </div>
                  <div className={Style['cities-store-name']}>
                    <div className={Style['cities-store-name-details']}>
                      {/* <h5>Jaipur</h5> */}
                      <p>Whitefield,Bangalore</p>
                    </div>
                  </div>
                </div>
              </Link>
              <Link href="/furniture-store-kharadi-pune">
                <div className={Style['cities-card']}>
                  <div className={Style['cities-store-img']}>
                    <WsStaticImage
                      src={'/images/franchise/store-8.jpg'}
                      alt="Stores in various cities"
                      width={224}
                      height={189}
                    />
                  </div>
                  <div className={Style['cities-store-name']}>
                    <div className={Style['cities-store-name-details']}>
                      {/* <h5>City</h5> */}
                      <p>Kharadi,Pune</p>
                    </div>
                  </div>
                </div>
              </Link>
              <Link href="/furniture-store-gurgaon">
                <div className={Style['cities-card']}>
                  <div className={Style['cities-store-img']}>
                    <WsStaticImage
                      src={'/images/franchise/store-10.jpg'}
                      alt="Gurgaon stores"
                      width={224}
                      height={189}
                    />
                  </div>
                  <div className={Style['cities-store-name']}>
                    <div className={Style['cities-store-name-details']}>
                      {/* <h5>Gurgaon</h5> */}
                      <p>Golf Course Road,Gurgaon</p>
                    </div>
                  </div>
                </div>
              </Link>
              <Link
                href="/offline-furniture-store"
                className={Style['link-cities-card']}
              >
                <div className={Style['cities-card']}>
                  <div className={Style['cities-store-img']}>
                    <WsStaticImage
                      src={'/images/franchise/explore-store.png'}
                      alt="Ahmedabad stores"
                      width={224}
                      height={189}
                      className={Style['explore-store-img']}
                    />
                  </div>
                </div>
              </Link>
            </div>
            {/* Mobile */}
            <div
              className={`${Style['cities-details']} ${Style['store-cities-mobile']}`}
            >
              <div className={Style['store-cities-mobile-list']}>
                <Link href="/furniture-in-thane-mumbai">
                  <div className={Style['cities-card']}>
                    <div className={Style['cities-store-img']}>
                      <WsStaticImage
                        src={'/images/franchise/store-2.jpg'}
                        alt="Mumbai stores"
                        width={224}
                        height={189}
                      />
                    </div>
                    <div className={Style['cities-store-name']}>
                      <div className={Style['cities-store-name-details']}>
                        <p>Thane, Mumbai</p>
                      </div>
                    </div>
                  </div>
                </Link>
                <Link href="/furniture-store-kirti-nagar-delhi">
                  <div className={Style['cities-card']}>
                    <div className={Style['cities-store-img']}>
                      <WsStaticImage
                        src={'/images/franchise/store-3.jpg'}
                        alt="Delhi stores"
                        width={224}
                        height={189}
                      />
                    </div>
                    <div className={Style['cities-store-name']}>
                      <div className={Style['cities-store-name-details']}>
                        <p>Kirti Nagar, Delhi</p>
                      </div>
                    </div>
                  </div>
                </Link>
                <Link href="/furniture-store-udaipur">
                  <div className={Style['cities-card']}>
                    <div className={Style['cities-store-img']}>
                      <WsStaticImage
                        src={'/images/franchise/store-1.jpg'}
                        alt="udaipur stores"
                        width={224}
                        height={189}
                      />
                    </div>
                    <div className={Style['cities-store-name']}>
                      <div className={Style['cities-store-name-details']}>
                        <p>Udaipur</p>
                      </div>
                    </div>
                  </div>
                </Link>
                <Link href="/furniture-kalyan-nagar-bangalore">
                  <div className={Style['cities-card']}>
                    <div className={Style['cities-store-img']}>
                      <WsStaticImage
                        src={'/images/franchise/store-4.jpg'}
                        alt="Hyderabad stores"
                        width={224}
                        height={189}
                      />
                    </div>
                    <div className={Style['cities-store-name']}>
                      <div className={Style['cities-store-name-details']}>
                        <p>Kalyan Nagar,Bangalore</p>
                      </div>
                    </div>
                  </div>
                </Link>
                <Link href="/furniture-store-lucknow">
                  <div className={Style['cities-card']}>
                    <div className={Style['cities-store-img']}>
                      <WsStaticImage
                        src={'/images/franchise/store-5.jpg'}
                        alt="Lucknow stores"
                        width={224}
                        height={189}
                      />
                    </div>
                    <div className={Style['cities-store-name']}>
                      <div className={Style['cities-store-name-details']}>
                        <p>Lucknow Store</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
              <div className={Style['store-cities-mobile-list']}>
                <Link href="/furniture-store-hsr-layout-bangalore">
                  <div className={Style['cities-card']}>
                    <div className={Style['cities-store-img']}>
                      <WsStaticImage
                        src={'/images/franchise/store-6.jpg'}
                        alt="Bangalore stores"
                        width={224}
                        height={189}
                      />
                    </div>
                    <div className={Style['cities-store-name']}>
                      <div className={Style['cities-store-name-details']}>
                        <p>HSR Layout,Bangalore</p>
                      </div>
                    </div>
                  </div>
                </Link>
                <Link href="/furniture-store-whitefield-bangalore">
                  <div className={Style['cities-card']}>
                    <div className={Style['cities-store-img']}>
                      <WsStaticImage
                        src={'/images/franchise/store-7.jpg'}
                        alt="Bangalore stores"
                        width={224}
                        height={189}
                      />
                    </div>
                    <div className={Style['cities-store-name']}>
                      <div className={Style['cities-store-name-details']}>
                        <p>Whitefield,Bangalore</p>
                      </div>
                    </div>
                  </div>
                </Link>
                <Link href="/furniture-store-kharadi-pune">
                  <div className={Style['cities-card']}>
                    <div className={Style['cities-store-img']}>
                      <WsStaticImage
                        src={'/images/franchise/store-8.jpg'}
                        alt="Stores in various cities"
                        width={224}
                        height={189}
                      />
                    </div>
                    <div className={Style['cities-store-name']}>
                      <div className={Style['cities-store-name-details']}>
                        <p>Kharadi,Pune</p>
                      </div>
                    </div>
                  </div>
                </Link>
                <Link href="/furniture-store-gurgaon">
                  <div className={Style['cities-card']}>
                    <div className={Style['cities-store-img']}>
                      <WsStaticImage
                        src={'/images/franchise/store-10.jpg'}
                        alt="Gurgaon stores"
                        width={224}
                        height={189}
                      />
                    </div>
                    <div className={Style['cities-store-name']}>
                      <div className={Style['cities-store-name-details']}>
                        <p>Golf Course Road,Gurgaon</p>
                      </div>
                    </div>
                  </div>
                </Link>
                <Link href="/offline-furniture-store">
                  <div className={Style['cities-card']}>
                    <div className={Style['cities-store-img']}>
                      <WsStaticImage
                        src={'/images/franchise/explore-store.png'}
                        alt="Ahmedabad stores"
                        width={224}
                        height={189}
                      />
                    </div>
                    {/* <div className={Style['cities-store-name']}>
                      <div className={Style['cities-store-name-details']}>
                        <h5>Ahmedabad</h5>
                        <p>2</p>
                      </div>
                    </div> */}
                  </div>
                </Link>
              </div>
            </div>

            <div className={Style['view-all-main']}>
              <Link
                href="/offline-furniture-store"
                className={Style['view-all-btn']}
              >
                View All Store
                <WsStaticImage
                  src={'/images/franchise/arrow-right.svg'}
                  alt="Check"
                  width={18}
                  height={18}
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Store;
