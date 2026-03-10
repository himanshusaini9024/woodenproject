import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import React, { CSSProperties, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  EmailShareButton,
  FacebookShareButton,
  TwitterShareButton,
} from 'react-share';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';

import styles from './style.module.scss';
// import { addCoordinatesToImagePath } from '@/utils/common';
const ServicesStore = dynamic(
  () => import('@/components/store/services-store')
);
const ShopYourFavorite = dynamic(
  () => import('@/components/store-city/shop-your-favorite')
);
const StoresText = dynamic(
  () => import('@/components/store-city/StoreSeoContent')
);
const OurCity = dynamic(() => import('@/components/store-city/StoreCity'));
const StoreTour = dynamic(() => import('@/components/store-city/store-tour'));
// const ReviewSummary = dynamic(
//   () => import('@/components/store-city/review-summary')
// );
// const NearestStore = dynamic(
//   () => import('@/components/store-city/mobile/nearest-store')
// );
// const DownloadApp = dynamic(
//   () => import('@/components/store-city/mobile/download-app')
// );
const NearestStore = dynamic(
  () => import('@/components/home/mobile/nearest-store-mobile')
);
const OffersMobile = dynamic(
  () => import('@/components/home/mobile/offers-mobile')
);
const CustomizedSolutions = dynamic(
  () => import('@/components/store/CustomizedSolution')
);
// import DiscoverLoving from '@/components/store-city/discover-loving';
// import StoreLooks from '@/components/store-city/mobile/store-looks';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import WsStaticImage from '@/components/common/WsStaticImage';
// import ShopByInventory from '@/components/store-details/ShopByInventory';
// import Reviews from "@/components/store-city/reviews";
import ShopByInventory from '@/components/store-details/ShopByInventory';
import { AppDispatch } from '@/store';
import { getStoreLocation } from '@/store/features/storeLocationSlice';
import { decodeHTMLEntities, getWhatsappStoreLink, parseHtml } from '@/utils/common';
import { isArray, isObject } from 'lodash';
import ReviewSummary from '@/components/store-city/review-summary/ReviewSummary';
import { checkOpenStatus, formatOpeningText } from '@/utils/openingHours';
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));
// import DiscoverLovingMobile from '@/components/store-city/mobile/discover-loving';
const WsImage = dynamic(() => import('@/components/common/WsImage'));
const WsModal = dynamic(() => import('@/components/common/WsModal'));
const BreadCrumb = dynamic(() => import('@/components/common/bread-crumb'));
const OtherStore = dynamic(
  () => import('@/components/store-details/other-store'),
  { ssr: false }
);

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

interface InformationProps {
  slug: string;
  data: any;
  breadcrumb?: any;
  type: string;
  isMobile: boolean;
}
const StoreInfo: React.FC<InformationProps> = ({
  data,
  isMobile,
  breadcrumb,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);
  const [video, setVideo] = useState<{ open: boolean; videoId: any }>({
    open: false,
    videoId: '',
  });
  const rawVideoKey = data?.description?.video_key || "";
  const videoKeys = rawVideoKey.split(",").map(v => v.trim()); // split and clean
  const videoId = videoKeys[1] || videoKeys[0] || ""; // use index 1 if exists, else 0
  const getYouTubeThumbnailUrl = (videoId: string): string => {
    return `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
  };
  const sortImagesByOrder = (images: any[]) => {
    const filteredImages = isArray(images)
      ? images?.filter((image) => image.img_type !== 1)
      : [];
    if (!filteredImages[0] && isObject(images))
      Object.keys(images)?.forEach(
        (key: any) => images[key]?.image && filteredImages.push(images[key])
      );
    const sortedImages = filteredImages.sort(
      (a, b) => a.sort_order - b.sort_order
    );
    if (videoId) {
      const video = {
        title: 'Online furniture shop ',
        image: getYouTubeThumbnailUrl(videoId),
        is_video: true,
        video_id: videoId,
        sort_order: 0,
        alt: 'Custom Image',
      };

      sortedImages.splice(1, 0, video);
    }
    return sortedImages;
  };
  const images = data?.mid1_banner_image
    ? sortImagesByOrder(data?.mid1_banner_image)
    : [];

  const city = data.city;
  const [stores, setStores] = useState<any[]>([]);
  useEffect(() => {
    fetchStore(city);
  }, [city]);
  const handleOpen = (id: any) => {
    setVideo({ open: true, videoId: id });
  };
  const handleCloseModal = () => {
    setVideo({ open: false, videoId: '' });
  };
  const fetchStore = async (city: string) => {
    try {
      const res = await dispatch(getStoreLocation({ pin: city, isCity: true }));
      if (res?.payload?.length > 0)
        setStores(
          res?.payload?.filter(
            (row: any) =>
              row.information_id != data.information_id &&
              row.store_address != ''
          )
        );
    } catch (error) {
      console.error('handleSubmit ~ error:', error);
    }
  };

  const mapBtn = () =>
    data?.mid1_banner_url && (
      <Link
        href={data?.mid1_banner_url}
        target="blank"
        className={styles['btn']}
      >
        <svg
          width={25}
          height={25}
          viewBox="0 0 25 25"
          fill="none"
          className='inline-block'
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.30762 17.6051L3.30762 19.097V5.66922L9.30762 4.17725"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.3076 20.589L9.30762 17.6051V4.17725L15.3076 7.1612V20.589Z"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.3076 7.16117L21.3076 5.66919V19.097L15.3076 20.589"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Get Directions
      </Link>
    );
  const descBtn = () => {
    return (
      <Link href={`tel:+91-9314444747`} className={styles['store-num']}>
        <svg
          width={22}
          height={22}
          viewBox="0 0 17 17"
          fill="none"
          className='inline-block'
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6.09433 8.28853C6.64121 9.41514 7.54749 10.3242 8.66802 10.8701C8.75001 10.9093 8.84069 10.9262 8.93116 10.9193C9.02162 10.9125 9.10874 10.8819 9.18395 10.8308L10.8338 9.7222C10.9068 9.67317 10.9908 9.64325 11.0781 9.63517C11.1654 9.62708 11.2534 9.64108 11.334 9.6759L14.4207 11.0089C14.5255 11.0538 14.6131 11.1318 14.6701 11.2311C14.7271 11.3305 14.7506 11.4459 14.7369 11.5598C14.6393 12.3291 14.2668 13.0361 13.6892 13.5486C13.1115 14.061 12.3683 14.3437 11.5987 14.3438C9.22166 14.3438 6.94197 13.3923 5.26115 11.6986C3.58032 10.0049 2.63605 7.70776 2.63605 5.31252C2.63609 4.53701 2.91665 3.78811 3.42521 3.20603C3.93377 2.62396 4.63544 2.24863 5.39885 2.15032C5.51195 2.13653 5.62643 2.16015 5.72505 2.21762C5.82367 2.27509 5.90108 2.3633 5.94562 2.46895L7.26962 5.58194C7.30387 5.66246 7.31782 5.75026 7.31024 5.83753C7.30266 5.9248 7.27378 6.00883 7.22617 6.08213L6.1298 7.77015C6.0799 7.84609 6.0504 7.93377 6.04419 8.02463C6.03797 8.11549 6.05525 8.20642 6.09433 8.28853Z"
            fill="none"
            stroke="#E27A34"
            strokeWidth="0.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        +91-9314444747
      </Link>
    );
  };
  const whatsappBtn = () => {
    const name =
      decodeHTMLEntities(
        data?.description?.title?.replace(
          'Furniture Store',
          'WoodenStreet Furniture Store'
        )
      )
    return (
      <Link
        className={`${styles['btn']} !bg-white !text-secondarytext !border !border-secondary200`}
        target="_blank"
        rel="nofollow"
        href={getWhatsappStoreLink(name)}
      >
        <WsStaticImage
          src={isMobile ? '/images/svg/whatsapp.svg' :
            '/images/store/direct-location.svg'
          }
          quality={75}
          height={21}
          width={21}
          alt="furniture"
          className='!mr-1'
        />{' '}
        Get Direction
      </Link>
    );
  };

  const isFullUrl = (url: string): boolean => {
    const protocolRegex = /^(?:\w+:)?\/\/(\S+)$/;
    return protocolRegex.test(url);
  };

  const [isOpen, setIsOpen] = useState(false);


  useEffect(() => {
    const status = checkOpenStatus(data?.description?.opening_time);
    setIsOpen(status);
  }, []);
  return (
    <>
      <div className={styles.top} />
      <div className={styles['store-mobile-wrapper']}>

        <section>
          <BreadCrumb data={{ breadcrumbs: breadcrumb }} addHome />
          <div className="container-fluid">
            <div className={styles['flex-wrpr']}>
              <div className={styles['furban-banner']}>
                <div
                  className={`product-add-card-slider product-right-slider furniture-store-slider ${styles['slider-section']}`}
                >
                  <div>
                    <Swiper
                      spaceBetween={10}
                      navigation={true}
                      modules={[FreeMode, Navigation, Thumbs]}
                      thumbs={{
                        swiper:
                          thumbsSwiper && !thumbsSwiper.destroyed
                            ? thumbsSwiper
                            : null,
                      }}
                      className="mySwiper2"
                      style={
                        {
                          '--swiper-navigation-color': '#fff',
                          '--swiper-pagination-color': '#fff',
                        } as CSSProperties
                      }
                    >
                      {images?.map((image: any, index: any) => (
                        <SwiperSlide key={index}>
                          {isFullUrl(image.image) ? (
                            <>
                              {!isMobile ? (
                                <div className={styles['yt-lite']}>
                                  <iframe
                                    width="720"
                                    height="480"
                                    src={`https://www.youtube.com/embed/${image.video_id}`}
                                    title={'store'}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                  />
                                </div>
                              ) : (
                                <div
                                  className={`${styles['yt-lite']} ${styles['yt-video']}`}
                                  onClick={() => handleOpen(image.video_id)}
                                >
                                  {/* <figure> */}
                                  <Image
                                    src={image.image} // Adjust the path as necessary
                                    alt={`Image ${index + 1}`}
                                    quality={100}
                                    width={380}
                                    height={180}
                                  />
                                  {/* </figure> */}
                                </div>
                              )}
                            </>
                          ) : (
                            <figure>
                              <Image
                                src={
                                  !image?.image
                                    ?.toLowerCase()
                                    .includes('opening')
                                    ? `${imageBaseUrl?.replace('cache/', '')}${image?.image}` // ? `${imageBaseUrl}${addCoordinatesToImagePath(image.image, 810, 702)}`
                                    : '/images/store/fur-store-17.jpg'
                                }
                                alt={image?.alt || 'img'}
                                width={900}
                                height={600}
                              />
                            </figure>
                          )}
                        </SwiperSlide>
                      ))}
                    </Swiper>
                    {images?.length > 1 && (
                      <Swiper
                        loop
                        onSwiper={setThumbsSwiper}
                        spaceBetween={10}
                        slidesPerView={'auto'}
                        modules={[FreeMode, Navigation, Thumbs]}
                        className={styles['ws-thumbs-container']}
                      >
                        {images?.map((image: any, index: any) => (
                          <SwiperSlide
                            key={index}
                            style={{
                              display: 'flex',
                              justifyContent: 'center',
                            }}
                          >
                            {isFullUrl(image.image) ? (
                              <div className={styles['youtube-thumbnail']}>
                                <Image
                                  src={image.image} // Adjust the path as necessary
                                  alt={image?.alt || 'img'}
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
                                // src={`${imageBaseUrl?.replace('cache/', '')}${image?.image}`}
                                // src={`${imageBaseUrl}${addCoordinatesToImagePath(image.image, 100, 100)}`}
                                alt={image?.alt || 'img'}
                                quality={75}
                                width={100}
                                height={63}
                              // loading={index == 0 ? 'eager' : 'lazy'}
                              />
                            )}
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    )}
                  </div>
                  <div className={styles['other-visit-link']}>
                    <div className={styles['other-links']}>
                      <a className={`${styles['share-link']} !flex !justify-center !items-center`}>
                        <svg
                          width={19}
                          height={19}
                          viewBox="0 0 19 19"
                          fill="none"
                          className='inline-block'
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M4.9458 11.4653C6.18844 11.4653 7.1958 10.458 7.1958 9.21533C7.1958 7.97269 6.18844 6.96533 4.9458 6.96533C3.70316 6.96533 2.6958 7.97269 2.6958 9.21533C2.6958 10.458 3.70316 11.4653 4.9458 11.4653Z"
                            stroke="#333333"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M12.8208 16.5278C14.0634 16.5278 15.0708 15.5205 15.0708 14.2778C15.0708 13.0352 14.0634 12.0278 12.8208 12.0278C11.5782 12.0278 10.5708 13.0352 10.5708 14.2778C10.5708 15.5205 11.5782 16.5278 12.8208 16.5278Z"
                            stroke="#333333"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M12.8208 6.40283C14.0634 6.40283 15.0708 5.39547 15.0708 4.15283C15.0708 2.91019 14.0634 1.90283 12.8208 1.90283C11.5782 1.90283 10.5708 2.91019 10.5708 4.15283C10.5708 5.39547 11.5782 6.40283 12.8208 6.40283Z"
                            stroke="#333333"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M10.9285 5.36938L6.83838 7.99877"
                            stroke="#333333"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M6.83838 10.4319L10.9285 13.0613"
                            stroke="#333333"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Share this store
                      </a>
                      <div className={styles['inner-links']}>
                        <a
                          className={styles['addthis_button_facebook']}
                          title="Facebook"
                        >
                          <FacebookShareButton url={'woodenstreet/' + data.url}>
                            <i className="fa fa-facebook" aria-hidden="true" />
                            <p>Facebook</p>
                          </FacebookShareButton>
                        </a>
                        <a
                          className={styles['addthis_button_gmail']}
                          title="Mail"
                          target="_blank"
                        >
                          <EmailShareButton url={'woodenstreet/' + data.url}>
                            <i className="fa fa-envelope" aria-hidden="true" />
                            <p>Email</p>
                          </EmailShareButton>
                        </a>
                        <a
                          className={styles['addthis_button_twitter']}
                          title="Twitter"
                        >
                          <TwitterShareButton url={'woodenstreet/' + data.url}>
                            <i className='md:h-[21px] block'>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                className='mx-auto'
                              >
                                <g clipPath="url(#clip0_6110_2589)">
                                  <mask
                                    id="mask0_6110_2589"
                                  /* style="mask-type:luminance" */ maskUnits="userSpaceOnUse"
                                    x="0"
                                    y="0"
                                    width="24"
                                    height="24"
                                  >
                                    <path
                                      d="M24 0H0V24H24V0Z"
                                      fill="white"
                                    ></path>
                                  </mask>
                                  <g mask="url(#mask0_6110_2589)">
                                    <path
                                      d="M14.2833 10.1571L23.2178 0H21.1006L13.3427 8.81931L7.14656 0H0L9.36984 13.3364L0 23.9877H2.11732L10.3098 14.6742L16.8534 23.9877H24L14.2827 10.1571H14.2833ZM11.3833 13.4539L10.4339 12.1259L2.88022 1.55881H6.1323L12.2282 10.0867L13.1776 11.4147L21.1016 22.4998H17.8495L11.3833 13.4544V13.4539Z"
                                      fill="#515151"
                                    ></path>
                                  </g>
                                </g>
                                <defs>
                                  <clipPath id="clip0_6110_2589">
                                    <rect
                                      width="24"
                                      height="24"
                                      fill="white"
                                    ></rect>
                                  </clipPath>
                                </defs>
                              </svg>
                            </i>
                            <p>Twitter</p>
                          </TwitterShareButton>
                        </a>
                      </div>
                    </div>
                    {/* <div className={styles['why-visit-us']}>
                      <a className={styles['share-link']}>
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 17 17"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g clipPath="url(#clip0_3598_14904)">
                            <path
                              d="M3.98438 14H13.7031C14.737 14 15.5781 13.1589 15.5781 12.125V2.375C15.5781 1.34113 14.737 0.5 13.7031 0.5H3.98438C2.9505 0.5 2.10938 1.34113 2.10938 2.375V14.625C2.10938 15.6589 2.9505 16.5 3.98438 16.5H13.0781H13.7031C14.737 16.5 15.5781 15.6589 15.5781 14.625V14.6234C15.0555 15.0167 14.4061 15.25 13.7031 15.25H13.0781H3.98438C3.63975 15.25 3.35938 14.9696 3.35938 14.625C3.35938 14.2804 3.63975 14 3.98438 14ZM3.35938 2.375C3.35938 2.03038 3.63975 1.75 3.98438 1.75H13.7031C14.0478 1.75 14.3281 2.03038 14.3281 2.375V12.125C14.3281 12.4696 14.0478 12.75 13.7031 12.75H3.98438C3.76534 12.75 3.55494 12.7878 3.35938 12.8571V2.375ZM7.79688 5.76813H6.54688C6.54688 5.12694 6.82169 4.51322 7.30088 4.08425C7.78634 3.64963 8.43941 3.44187 9.09275 3.51444C10.1394 3.63059 10.9822 4.47122 11.0968 5.51331C11.2012 6.46375 10.6439 7.14575 10.2155 7.57606C10.1053 7.68681 10.0035 7.78384 9.91375 7.8695C9.50534 8.259 9.45331 8.3245 9.45331 8.59363V8.625H8.20331V8.59359C8.20331 7.77338 8.59619 7.39872 9.05109 6.96488C9.13947 6.88059 9.23088 6.79344 9.32963 6.69422C9.73328 6.28869 9.89019 5.97638 9.85431 5.64988C9.80313 5.18456 9.42491 4.80897 8.95491 4.75681C8.65034 4.72312 8.35884 4.81488 8.13462 5.01562C7.91681 5.21056 7.79688 5.47781 7.79688 5.76813ZM8.20312 9.5625H9.45312V10.8125H8.20312V9.5625Z"
                              fill="#333333"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_3598_14904">
                              <rect
                                width="16"
                                height="16"
                                fill="white"
                                transform="translate(0.84375 0.5)"
                              />
                            </clipPath>
                          </defs>
                        </svg>
                        Why Visit Us?
                      </Link>
                    </div> */}
                  </div>
                </div>
              </div>

              <div className={styles['top-heading']}>
                <h1 className={styles['subhead']}>
                  {decodeHTMLEntities(
                    data?.description?.title?.replace(
                      'Furniture Store',
                      'WoodenStreet Furniture Store'
                    )
                  )}
                </h1>
                {data?.description?.description && (
                  <div className={styles['text-small']}>
                    <TextExpand
                      content={parseHtml(
                        decodeHTMLEntities(data?.description?.description)
                      )}
                      width="100%"
                      hasSymbols
                    />
                  </div>
                )}
                <div className={styles['store-offer']}>
                  <b style={{ textAlign: 'center' }}>Store OFFER</b>
                  <p>
                    Get Extra <i>Upto ₹25,000*</i> Instant Discount
                  </p>
                </div>
                <article className={styles['left-address']}>
                  <p className={styles['text-small']}>
                    <b>Address:</b>
                    {parseHtml(
                      decodeHTMLEntities(data?.description?.store_address)
                    )}
                  </p>
                  <div className="mb-4">
                    <b className="block mb-1">
                      Opening Hours:{" "}
                      <span className={isOpen ? styles["open-day-hours"] : styles["closed-day-hours"]}>
                        {isOpen ? "Open" : "Closed"}
                      </span>
                    </b>

                    <span
                      className="block text-xs tracking-wide text-secondary600 font-redhatRegular"
                      dangerouslySetInnerHTML={{
                        __html: formatOpeningText(data?.description?.opening_time),
                      }}
                    />
                  </div>

                  <div
                    className={`${styles['request-btn']} ${styles['requested1']}`}
                  >
                    {mapBtn()}
                    {descBtn()}
                  </div>
                  <ul className={styles['payment-option-wrapper']}>
                    <li className={styles['text-small']}>
                      <b>Payment Options :</b>
                    </li>
                    <li className={styles['pay-option']}>
                      <svg
                        width={15}
                        height={15}
                        viewBox="0 0 15 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7.5 13.125C10.6066 13.125 13.125 10.6066 13.125 7.5C13.125 4.3934 10.6066 1.875 7.5 1.875C4.3934 1.875 1.875 4.3934 1.875 7.5C1.875 10.6066 4.3934 13.125 7.5 13.125Z"
                          fill="#4CAF4F"
                          stroke="#4CAF4F"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10.0781 6.09375L6.64061 9.375L4.92188 7.73438"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Debit Card
                    </li>
                    <li className={styles['pay-option']}>
                      <svg
                        width={15}
                        height={15}
                        viewBox="0 0 15 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7.5 13.125C10.6066 13.125 13.125 10.6066 13.125 7.5C13.125 4.3934 10.6066 1.875 7.5 1.875C4.3934 1.875 1.875 4.3934 1.875 7.5C1.875 10.6066 4.3934 13.125 7.5 13.125Z"
                          fill="#4CAF4F"
                          stroke="#4CAF4F"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10.0781 6.09375L6.64061 9.375L4.92188 7.73438"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Credit Card
                    </li>
                    <li className={styles['pay-option']}>
                      <svg
                        width={15}
                        height={15}
                        viewBox="0 0 15 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7.5 13.125C10.6066 13.125 13.125 10.6066 13.125 7.5C13.125 4.3934 10.6066 1.875 7.5 1.875C4.3934 1.875 1.875 4.3934 1.875 7.5C1.875 10.6066 4.3934 13.125 7.5 13.125Z"
                          fill="#4CAF4F"
                          stroke="#4CAF4F"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10.0781 6.09375L6.64061 9.375L4.92188 7.73438"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      NEFT/IMPS
                    </li>
                    <li className={styles['pay-option']}>
                      <svg
                        width={15}
                        height={15}
                        viewBox="0 0 15 15"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7.5 13.125C10.6066 13.125 13.125 10.6066 13.125 7.5C13.125 4.3934 10.6066 1.875 7.5 1.875C4.3934 1.875 1.875 4.3934 1.875 7.5C1.875 10.6066 4.3934 13.125 7.5 13.125Z"
                          fill="#4CAF4F"
                          stroke="#4CAF4F"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10.0781 6.09375L6.64061 9.375L4.92188 7.73438"
                          stroke="white"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      UPI
                    </li>
                  </ul>
                  <div className={`${styles['requested2']}`}>
                    {descBtn()}
                    {/* {mapBtn()} */}
                    {whatsappBtn()}
                  </div>
                </article>
              </div>
            </div>
          </div>
          {isMobile ? (
            <>
              <div className={styles['store-wrapper']}>
                {stores?.length > 0 ? (
                  <OtherStore city={city} stores={stores} />
                ) : null}
                {data.sap_store_code && <ShopByInventory sap_store_code={data.sap_store_code} isMobile={isMobile} />}
                <ServicesStore isMobile={true} />
                {/* <StoreLooks /> */}
                {/* <DiscoverLovingMobile /> */}
                <OurCity />
                {/* <Reviews /> */}
                <ShopYourFavorite />
                <ReviewSummary
                  data={data?.reviewSummary}
                  title={decodeHTMLEntities(
                    data?.description?.title?.replace(
                      'Furniture Store',
                      'WoodenStreet Furniture Store'
                    )
                  )}
                />
                <StoresText data={data} />
                <NearestStore />
                <OffersMobile />
              </div>
            </>
          ) : (
            <>
              <div className={styles['store-wrapper']}>
                {stores?.length > 0 ? (
                  <OtherStore city={city} stores={stores} />
                ) : null}

                {data.sap_store_code && <ShopByInventory sap_store_code={data.sap_store_code} isMobile={isMobile} />}
                <ServicesStore />
                <ShopYourFavorite />
                <CustomizedSolutions />
                {/* <DiscoverLoving /> */}

                <StoreTour data={data} />
                <OurCity />
                {/* <Reviews /> */}
                <ReviewSummary data={data?.reviewSummary} title={decodeHTMLEntities(
                  data?.description?.title?.replace(
                    'Furniture Store',
                    ''
                  )
                )} />
                <StoresText data={data} />
              </div>
            </>
          )}
        </section>
      </div>

      <WsModal
        isOpen={video.open}
        onClose={handleCloseModal}
        size="full"
        position={'center'}
        mainClass={'video-modal-head'}
        header={<></>}
      >
        <iframe
          width="100%"
          height="269"
          style={{ maxHeight: '269px' }}
          src={`https://www.youtube.com/embed/${video.videoId}`}
          title={data?.slug ?? 'Store'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </WsModal>
    </>
  );
};

export default StoreInfo;
