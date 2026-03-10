import React, { CSSProperties, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useDispatch, useSelector } from 'react-redux';

import styles from './style.module.scss';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
import formatCurrency, { getSettingByKeyValue } from '@/utils/common';
const CountdownHoc = dynamic(
  () => import('@/components/common/count-down-hoc')
);
// Import Swiper React components
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { AppDispatch } from '@/store';
import {
  addWishlist,
  getWishData,
  removeWishlist,
} from '@/store/features/wishListsSlice';
import { getRequestedSettings } from '@/store/features/commonSlice';
import WsImage from '@/components/common/WsImage';

interface QuickViewProps {
  product: any;
}

const QuickView: React.FC<QuickViewProps> = ({ product }) => {
  const [wished, setWish] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const wishlist = useSelector(getWishData) ?? [];

  const requestedSettings = useSelector(getRequestedSettings);
  const coupon_code = getSettingByKeyValue(
    requestedSettings,
    'config_applycoupon'
  );

  useEffect(() => {
    const inx = wishlist?.findIndex(
      (x: any) => x.product_id === product.product_id
    );
    setWish(inx > -1);
  }, [product, wishlist]);
  const handleWishlist = async (product_id: number) => {
    const post = { productId: `${product_id}` };
    if (wished) await dispatch(removeWishlist(post));
    else await dispatch(addWishlist(post));
  };

  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);

  const perOff = (
    ((product.product_detail.price - product.product_detail.special_price) /
      product.product_detail.price) *
    100
  ).toFixed(0);

  return (
    <div className={styles['productFlex']}>
      <div className={styles['product-main']}>
        <div className="product-add-card-slider">
          <div className={styles['rightFix1']}>
            <Swiper
              style={
                {
                  '--swiper-navigation-color': '#fff',
                  '--swiper-pagination-color': '#fff',
                } as CSSProperties
              }
              loop={true}
              spaceBetween={10}
              navigation={true}
              thumbs={{
                swiper:
                  thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
              }}
              modules={[FreeMode, Navigation, Thumbs]}
              className="mySwiper2"
            >
              {product.product_detail.images?.map((image: any, index: any) => (
                <SwiperSlide key={index}>
                  <WsImage
                    src={image.image}
                    customerLoader={false}
                    // src={`${imageBaseUrl}${addCoordinatesToImagePath(image.image, 810, 702)}`} // Adjust the path as necessary
                    alt={`Image ${index + 1}`}
                    quality={75}
                    width={599}
                    height={519}
                    // loading="lazy"
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            <Swiper
              onSwiper={setThumbsSwiper}
              loop={true}
              spaceBetween={10}
              slidesPerView={6}
              freeMode={true}
              watchSlidesProgress={true}
              modules={[FreeMode, Navigation, Thumbs]}
              className="mySwiper"
            >
              {product.product_detail.images?.map((image: any, index: any) => (
                <SwiperSlide key={index}>
                  <WsImage
                    src={image.image}
                    customerLoader={false}
                    // src={`${imageBaseUrl}${addCoordinatesToImagePath(image.image, 100, 100)}`} // Adjust the path as necessary
                    alt={`Image ${index + 1}`}
                    quality={75}
                    width={83}
                    height={83}
                    // loading="lazy"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
      <div className={styles['mainDetail']}>
        <h1 className={styles['product-name']}>
          {product.product_detail.name} <small>(Cotton, Jade Ivory)</small>
        </h1>
        <div className={styles['totalcustomer']}>
          {product.product_detail.star && (
            <span className={styles['reviewViewer']}>
              <p className={styles['rating-m']}>
                {product.product_detail.star}{' '}
                <span className="fa fa-star"></span>
              </p>
              {product.product_detail.rating && (
                <>{product.product_detail.rating} Ratings &amp; </>
              )}
              {product.product_detail.total_review && (
                <>{product.product_detail.total_review} Reviews</>
              )}
            </span>
          )}
          <WsButton
            className={styles['add-wishlist']}
            onClick={() => handleWishlist(product.product_id)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill={wished ? '#E27A34' : 'none'}
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.4861 18.2086L18.4499 11.2449C20.1609 9.53387 20.4133 6.71893 18.7941 4.92075C18.3885 4.46904 17.8951 4.10469 17.3441 3.84995C16.793 3.59521 16.1959 3.45542 15.589 3.4391C14.9821 3.42278 14.3783 3.53028 13.8143 3.75503C13.2504 3.97979 12.7382 4.31709 12.3089 4.74636L11 6.05522L9.86993 4.92515C8.15889 3.21409 5.34395 2.96166 3.54577 4.58089C3.09405 4.98648 2.72971 5.47986 2.47497 6.03091C2.22023 6.58196 2.08043 7.17914 2.06412 7.78601C2.0478 8.39287 2.15529 8.9967 2.38005 9.56065C2.6048 10.1246 2.94211 10.6368 3.37137 11.0661L10.5139 18.2086C10.6428 18.3376 10.8177 18.41 11 18.41C11.1823 18.41 11.3572 18.3376 11.4861 18.2086V18.2086Z"
                stroke={wished ? '#E27A34' : '#646464'}
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
            {wished ? 'In Your ' : 'Add To '} Wishlist
          </WsButton>
        </div>
        <div className={styles['all-option-ajax']}></div>
        <div className={styles['pricedetail']}>
          <div
            className={styles['usecoupon']}
            style={{
              fontSize: '18px',
              borderBottom: '1px solid #e7e7e7',
              padding: '0 0 6px',
            }}
          >
            <span
              style={{
                color: '#333',
                fontSize: '16px',
                fontFamily: 'robotoregular',
              }}
            >
              Offer Price{' '}
            </span>
            <span className={styles['offerprice']} style={{ fontSize: '20px' }}>
              {formatCurrency(product.product_detail.special_price)}{' '}
              <del className={styles['offprice']}>
                {' '}
                {formatCurrency(product.product_detail.price)}
              </del>{' '}
            </span>
            <span className={styles['off']}>{perOff}% off</span>{' '}
            <i className="tool"></i>
            <div className={styles['prcDetailpopup']}>
              <label>Price details</label>
              <ul>
                <li>
                  {' '}
                  Maximum Retail Price{' '}
                  <span className={styles['mrp_pop']}>
                    {formatCurrency(product.price)}
                  </span>
                </li>
                <li>
                  <small>(incl. of all taxes)</small>
                </li>
                <li className={styles['retail_discount_pop']}>
                  {' '}
                  Coupon Discount{' '}
                  <span>
                    - {formatCurrency(product.price - product.special_price)}
                  </span>
                </li>
              </ul>
              {coupon_code && (
                <div className={styles['use']}>
                  Using Coupon '({coupon_code})'
                </div>
              )}
              <div className={styles['offprc']}>
                Offer Price <span>{formatCurrency(product.special_price)}</span>
              </div>
              <p className={styles['save']}>
                Overall you save ₹16,010 on this product{' '}
              </p>
            </div>
          </div>
          <div className={styles['today-deal']}> Today's Deal:</div>
          <div className={styles['discount-div']}>
            <p className={styles['usecoupon']}>
              {' '}
              <span className={styles['offerprice']}>₹ 44,989</span>{' '}
            </p>
            <div className={styles['discount-icon']}>
              <div>
                <div>
                  <p className={styles['text']}>
                    ₹ <span className={styles['discount-number']}>2,000</span>
                    <span>
                      Instant *<br /> Discount
                    </span>
                  </p>
                </div>
                <div className={styles['headingOnline']}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ verticalAlign: 'middle' }}
                  >
                    <path
                      d="M12 6.75V12H17.25"
                      stroke="#ffffff"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M12 20.25C16.5563 20.25 20.25 16.5563 20.25 12C20.25 7.44365 16.5563 3.75 12 3.75C7.44365 3.75 3.75 7.44365 3.75 12C3.75 16.5563 7.44365 20.25 12 20.25Z"
                      stroke="#ffffff"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M18.364 2.45407L21.546 5.63605"
                      stroke="#ffffff"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M2.4541 5.63605L5.63608 2.45407"
                      stroke="#ffffff"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>{' '}
                  <CountdownHoc />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles['shop-btn']}>
          <a
            href="javascript:;"
            className={`${styles['buy-now']} ${styles['button-Add-Cart']}`}
            id="button-cart-buy-now"
          >
            {/* <svg
              width="25"
              height="25"
              viewBox="0 0 25 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.21875 22.8802C8.04718 22.8802 8.71875 22.2086 8.71875 21.3802C8.71875 20.5518 8.04718 19.8802 7.21875 19.8802C6.39032 19.8802 5.71875 20.5518 5.71875 21.3802C5.71875 22.2086 6.39032 22.8802 7.21875 22.8802Z"
                fill="#FFFDF2"
              ></path>
              <path
                d="M18.4688 22.8802C19.2972 22.8802 19.9688 22.2086 19.9688 21.3802C19.9688 20.5518 19.2972 19.8802 18.4688 19.8802C17.6403 19.8802 16.9688 20.5518 16.9688 21.3802C16.9688 22.2086 17.6403 22.8802 18.4688 22.8802Z"
                fill="#FFFDF2"
              ></path>
              <path
                d="M4.10547 6.38019H20.4569C20.5667 6.38019 20.6753 6.40432 20.7748 6.45087C20.8742 6.49743 20.9623 6.56527 21.0327 6.6496C21.1031 6.73393 21.1541 6.8327 21.1821 6.93891C21.2101 7.04513 21.2145 7.1562 21.1948 7.26428L19.5594 16.2643C19.528 16.4371 19.4369 16.5934 19.3021 16.706C19.1672 16.8185 18.9971 16.8802 18.8215 16.8802H6.64783C6.47226 16.8802 6.30225 16.8186 6.16742 16.7061C6.0326 16.5937 5.9415 16.4375 5.91 16.2647L3.53588 3.24564C3.50438 3.07291 3.41329 2.91671 3.27846 2.80425C3.14363 2.69179 2.97362 2.63019 2.79805 2.63019H1.10547"
                stroke="#FFFDF2"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg> */}
            {' '}
            Add to Cart{' '}
          </a>
        </div>
        <div className={styles['overview']}>
          <p className={styles['title']}>Product Overview</p>
          <ul className={styles['detail-prolist']}>
            <li>
              <span className={styles['product-attr']}>Designs</span>
              <span className={styles['product-value']}>Modern</span>
            </li>
            <li>
              <span className={styles['product-attr']}>Material</span>
              <span className={styles['product-value']}>Cotton</span>
            </li>
            <li>
              <span className={styles['product-attr']}>Color</span>
              <span className={styles['product-value']}>White</span>
            </li>
            <li>
              <span className={styles['product-attr']}>Seater</span>
              <span className={styles['product-value']}>3 seater</span>
            </li>
            <li>
              <span className={styles['product-attr']}>Base Material</span>
              <span className={styles['product-value']}>
                SS Electroplating Ring
              </span>
            </li>
            <li>
              <span className={styles['product-attr']}>
                Three Seater Dimensions (Inch)
              </span>
              <span className={styles['product-value']}>
                94 L x 33 W x 30 H
              </span>
            </li>
            <li>
              <span className={styles['product-attr']}>
                Three Seater Dimensions (Cm)
              </span>
              <span className={styles['product-value']}>
                238.8 L x 83.8 W x 76.2 H{' '}
              </span>
            </li>
            <li>
              <span className={styles['product-attr']}>Foam</span>
              <span className={styles['product-value']}>High Density Foam</span>
            </li>
          </ul>
          <a
            href="osbert-3-seater-curved-sofa-cotton-jade-ivory"
            className={styles['more-link']}
            data-href="#DimensionDiv"
          >
            View More Details
            {/* More Product Details */}
          </a>
        </div>
      </div>
    </div>
  );
};

export default QuickView;
