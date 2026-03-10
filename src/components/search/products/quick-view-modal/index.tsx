import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { CSSProperties, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Bounce, toast } from 'react-toastify';

// Import Swiper React components
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

import { FreeMode, Navigation, Thumbs } from 'swiper/modules';

import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import { apiService } from '@/services/ApiService';
import { AppDispatch } from '@/store';
import { addItem, addtoCart } from '@/store/features/cartSlice';
import { getRequestedSettings } from '@/store/features/commonSlice';
import {
  addWishlist,
  getWishData,
  removeWishlist,
} from '@/store/features/wishListsSlice';
import formatCurrency, {
  extractProductName,
  extractProductType,
  getSettingByKeyValue,
} from '@/utils/common';
import styles from './style.module.scss';

const WsButton = dynamic(() => import('@/components/common/WsButton'));
const CountdownHoc = dynamic(
  () => import('@/components/common/count-down-hoc'),
  { ssr: false }
);

interface QuickViewProps {
  // product: any;
  product_id: any;
  wish: boolean;
}

const QuickView: React.FC<QuickViewProps> = ({ wish, product_id }) => {
  const router = useRouter();
  const [wished, setWish] = useState(wish);
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState<any>([]);
  const wishlist = useSelector(getWishData) ?? [];
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);

  const requestedSettings = useSelector(getRequestedSettings);
  const coupon_code = getSettingByKeyValue(
    requestedSettings,
    'config_applycoupon'
  );

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const result = await apiService.get<any>(
        `product/quickView?productId=${product_id}`
      );
      setProduct(result.data.productDetails);
    } catch (err) {
      console.error('🚀 ~ fetchProduct ~ err:', err);
      // setError('Error fetching data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (product_id) fetchProduct();
    setWishs();
  }, [product_id]);

  useEffect(() => {
    if (thumbsSwiper) {
      thumbsSwiper.update();
    }
  }, [thumbsSwiper]);
  useEffect(() => {
    setWishs();
  }, [wishlist]);
  const setWishs = () => {
    const inx = wishlist?.findIndex((x: any) => x.product_id === product_id);
    setWish(inx > -1);
  };
  const handleWishlist = async (product_id: number) => {
    const post = { productId: `${product_id}` };
    if (wished) await dispatch(removeWishlist(post));
    else await dispatch(addWishlist(post));
  };

  const convertInchesToCm = (dimension: any) => {
    const inchRegex =
      /(\d+(\.\d+)?)\s*L\s*x\s*(\d+(\.\d+)?)\s*W\s*x\s*(\d+(\.\d+)?)/i;
    const match = dimension.match(inchRegex);

    if (match) {
      const [, L, , W, , H] = match;
      const L_cm = (parseFloat(L) * 2.54).toFixed(2);
      const W_cm = (parseFloat(W) * 2.54).toFixed(2);
      const H_cm = (parseFloat(H) * 2.54).toFixed(2);
      return `${L_cm} L x ${W_cm} W x ${H_cm} H cm`;
    }
    return null;
  };

  const getLastVideo = (input: string): string => {
    const vArray = input?.split(',');
    return vArray?.length ? vArray[0] : '';
    // return vArray.length ? vArray[vArray.length - 1] : '';
  };
  const getYouTubeThumbnailUrl = (videoId: string): string => {
    return `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
  };
  const sortImagesByOrder = (images: any[], videoId: any) => {
    const filteredImages =
      images?.filter((image) => image.img_type !== 1) || [];
    const sortedImages = filteredImages.sort(
      (a, b) => a.sort_order - b.sort_order
    );

    if (videoId) {
      const video = {
        product_id: 6190,
        image: getYouTubeThumbnailUrl(videoId),
        is_video: true,
        video_id: videoId,
        sort_order: 0, // sort_order can be any number sincevArray.length - 1 it's custom
        alt: 'Custom Image',
      };

      sortedImages.splice(1, 0, video);
    }
    return sortedImages;
  };

  const isFullUrl = (url: string): boolean => {
    const protocolRegex = /^(?:\w+:)?\/\/(\S+)$/;
    return protocolRegex.test(url);
  };

  const images = sortImagesByOrder(product?.images, getLastVideo(product.isbn));

  const handleAddToCartClick = async () => {
    if (isAddedToCart) {
      router.push('/cart');
    } else {
      const item = {
        product_id: product.product_id,
        name: product.name,
        special_price: product.special_price,
        price: product.price,
        quantity: 1,
        flat_off: product.flat_off,
        image: product.image,
        url: product.url,
        productType: product?.furnitureType || '',
        primary_category: product?.primary_category || '',
        sku: product?.sku || product.product_id,
      };
      const post = {
        quantity: item.quantity?.toString(),
        productId: item.product_id?.toString(),
        comboId: '0',
      };
      dispatch(addItem(item));
      dispatch(addtoCart(post));
      setIsAddedToCart(true);
      toast.success(
        <div className={styles['toast-content']}>
          <div className={styles['toast-left']}>
            <WsImage
              src={item?.image}
              // src={`${imageBaseUrl}${addCoordinatesToImagePath(item.image, 100, 100)}`}
              alt="hoverimg"
              quality={75}
              width={50}
              height={50}
              // loading={'lazy'}
              priority={false}
            />
          </div>
          <div className={styles['toast-right']}>
            <span>{item.name} added to cart</span>
            <br />
            <Link href="/cart">Go to cart</Link>
          </div>
        </div>,
        {
          position: 'top-right',
          autoClose: 2000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: 'dark',
          transition: Bounce,
        }
      );
    }
  };

  return (
    <>
      {loading ? (
        <div
          style={{
            display: 'flex',
            minHeight: '400px',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <WsStaticImage
            width={160}
            height={30}
            alt="Loading..."
            src={'/images/30.gif'}
            quality={75}
            // loading="lazy"
          />
        </div>
      ) : (
        product && (
          <div className={styles['productFlex']}>
            <div className={styles['product-main']}>
              <div className="product-add-card-slider quick-view-product-slider">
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
                        thumbsSwiper && !thumbsSwiper.destroyed
                          ? thumbsSwiper
                          : null,
                    }}
                    modules={[FreeMode, Navigation, Thumbs]}
                    className="mySwiper2"
                  >
                    {images?.map((image: any, index: any) => (
                      <SwiperSlide key={index}>
                        {isFullUrl(image.image) ? (
                          <div className={styles['yt-lite']}>
                            <iframe
                              width="670"
                              height="375"
                              // src={`https://www.youtube.com/embed/${image.video_id}`}
                              src={`https://www.youtube.com/embed/${image?.video_id || ''}`}
                              title="Henry 3 Seater Sofa (Velvet, Chestnut Brown) | Latest Sofa Set Designs | Woodenstreet | 2023"
                              frameBorder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              referrerPolicy="strict-origin-when-cross-origin"
                              allowFullScreen
                            ></iframe>
                          </div>
                        ) : (
                          <WsImage
                            src={image.image}
                            // src={`${imageBaseUrl}${addCoordinatesToImagePath(image.image, 810, 702)}`} // Adjust the path as necessary
                            alt={`Image ${index + 1}`}
                            quality={75}
                            width={599}
                            height={519}
                            // loading={index == 0 ? 'eager' : 'lazy'}
                          />
                        )}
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
                    allowTouchMove={false}
                    initialSlide={0}
                  >
                    {images?.map((image: any, index: any) => (
                      <SwiperSlide
                        key={index}
                        style={{ display: 'flex', justifyContent: 'center' }}
                      >
                        {isFullUrl(image.image) ? (
                          <div className={styles['youtube-thumbnail']}>
                            <Image
                              src={image.image}
                              alt={`Image ${index + 1}`}
                              quality={75}
                              width={640}
                              height={520}
                              // loading={index == 0 ? 'eager' : 'lazy'}
                              className={styles['']}
                            />
                          </div>
                        ) : (
                          <WsImage
                            src={image.image}
                            // src={`${imageBaseUrl}${addCoordinatesToImagePath(image.image, 100, 100)}`} // Adjust the path as necessary
                            alt={`Image ${index + 1}`}
                            quality={75}
                            width={599}
                            height={519}
                            // loading={index == 0 ? 'eager' : 'lazy'}
                          />
                        )}
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
            </div>
            <div className={styles['mainDetail']}>
              <h1 className={styles['product-name']}>
                {extractProductName(product?.name)}{' '}
                <small>{extractProductType(product?.name)}</small>
              </h1>
              <div className={styles['totalcustomer']}>
                {product.star > 0 && (
                  <span className={styles['reviewViewer']}>
                    <p className={styles['rating-m']}>
                      {product.star} <span className="fa fa-star"></span>
                    </p>
                    {product.rating && <>{product.rating} &amp; </>}
                    {product.total_review && (
                      <>{product.total_review} Reviews</>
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
                  {wished ? 'In Your ' : 'Add To '}Wishlist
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
                  {product.flat_off > 0 && (
                    <span
                      style={{
                        color: '#333',
                        fontSize: '16px',
                        fontFamily: 'robotoregular',
                      }}
                    >
                      Offer Price{' '}
                    </span>
                  )}
                  <span
                    className={styles['offerprice']}
                    style={{ fontSize: '20px' }}
                  >
                    {formatCurrency(product.special_price)}{' '}
                    <del className={styles['offprice']}>
                      {' '}
                      {formatCurrency(product.price)}
                    </del>{' '}
                  </span>
                  <span className={styles['off']}>
                    {(
                      ((product.price - product.special_price) /
                        product.price) *
                      100
                    ).toFixed(0)}
                    % off
                  </span>{' '}
                  <div className={styles['tool-prcDetailpopup']}>
                    <i className={styles['tool']}>i</i>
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
                            -{' '}
                            {formatCurrency(
                              product.price - product.special_price
                            )}
                          </span>
                        </li>
                      </ul>
                      {coupon_code && (
                        <div className={styles['use']}>
                          Using Coupon '({coupon_code})'
                        </div>
                      )}
                      <div className={styles['offprc']}>
                        Offer Price{' '}
                        <span>{formatCurrency(product.special_price)}</span>
                      </div>
                      <p className={styles['save']}>
                        Overall you save{' '}
                        {formatCurrency(product.price - product.special_price)}{' '}
                        on this product{' '}
                      </p>
                    </div>
                  </div>
                </div>
                {product.flat_off > 0 && (
                  <>
                    <div className={styles['today-deal']}> Today's Deal:</div>

                    <div className={styles['discount-div']}>
                      <p className={styles['usecoupon']}>
                        {' '}
                        <span className={styles['offerprice']}>
                          {formatCurrency(
                            product.special_price - product.flat_off
                          )}
                        </span>{' '}
                      </p>
                      <div className={styles['discount-icon']}>
                        <div>
                          <div>
                            <p className={styles['text']}>
                              ₹{' '}
                              <span className={styles['discount-number']}>
                                {product.flat_off}
                              </span>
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
                  </>
                )}
              </div>
              <div className={styles['shop-btn']}>
                <WsButton
                  onClick={handleAddToCartClick}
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
                  {isAddedToCart ? 'Go To Cart' : 'Add to Cart'}{' '}
                </WsButton>
              </div>
              <div className={styles['overview']}>
                <p className={styles['title']}>Product Overview</p>
                <ul className={styles['detail-prolist']}>
                  {/* <li>
                  <span className={styles['product-attr']}>Designs</span>
                  <span className={styles['product-value']}>{findItemByGroupName('Designs')}</span>
                </li>
                <li>
                  <span className={styles['product-attr']}>Material</span>
                  <span className={styles['product-value']}>{findItemByGroupName('Material')}</span>
                </li>
                <li>
                  <span className={styles['product-attr']}>Color</span>
                  <span className={styles['product-value']}>{findItemByGroupName('Color')}</span>
                </li>
                <li>
                  <span className={styles['product-attr']}>Seater</span>
                  <span className={styles['product-value']}>{findItemByGroupName('Seater')}</span>
                </li>
                <li>
                  <span className={styles['product-attr']}>Base Material</span>
                  <span className={styles['product-value']}>
                    {findItemByGroupName('Base Material')}
                  </span>
                </li> */}
                  {product?.dimensions?.map((dimension: any) => {
                    const isInInches = dimension.dimensionlabel
                      .toLowerCase()
                      .includes('inch');
                    const dimensionInCm = isInInches
                      ? convertInchesToCm(dimension.dimensiondata)
                      : null;
                    return (
                      <li key={dimension.id}>
                        <span className={styles['product-attr']}>
                          {dimension.dimensionlabel}
                        </span>
                        <span className={styles['product-value']}>
                          {dimension.dimensiondata} <br />
                          {dimensionInCm && ` ( ${dimensionInCm} )`}
                        </span>
                      </li>
                    );
                  })}
                  {/* <li>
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
                </li> */}
                </ul>
                <Link
                  href={`/product/${product.url}`}
                  className={styles['more-link']}
                >
                  {/* More Product Details */}
                  View More Details
                </Link>
              </div>
            </div>
          </div>
        )
      )}
    </>
  );
};

export default QuickView;
