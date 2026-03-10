import styles from './style.module.scss';

import React, { CSSProperties, useEffect, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

import WsStaticImage from '@/components/common/WsStaticImage';
import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';
import { showGalleryModal } from '@/store/features/gallerySlice';
import { Fancybox } from '@fancyapps/ui';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { getYouTubeVideoId } from "../../main/right-slider";
import { Badge } from '@/components/Badge';
import { getProductBadge } from '@/hooks/useEnhancedProduct';
const WsModal = dynamic(() => import('@/components/common/WsModal'));

interface RightSliderProps {
  product: any;
}
const RightSlider: React.FC<RightSliderProps> = ({ product }) => {
  const [loading, setLoading] = useState(true);

  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);
  const [video, setVideo] = useState<{ open: boolean; videoId: any }>({
    open: false,
    videoId: '',
  });
  const router = useRouter();
  const images = product.images.filter((img: any) => !('is_virtual' in img));

  useEffect(() => {
    setLoading(false);
  }, [product]);

  useEffect(() => {
    Fancybox.bind('[data-fancybox="gallery-product"]', {
      Thumbs: {
        type: 'classic',
      },
      Carousel: {
        infinite: false,
      },
    });
  }, []);

  const handleCloseModal = () => {
    setVideo({ open: false, videoId: '' });
  };

  const handleShare = async (e: any) => {
    e.preventDefault();
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.alt,
          url: router.asPath,
        });
      } catch (error) {
        console.error('Share failed', error);
      }
    }
  };

  const dispatch = useDispatch();
  const handleLooks = (key: string) => {
    dispatch(showGalleryModal(key));
  }
  const view3DImg = () => router.push(`/360ar/${product?.product_id}`);
  const badge = getProductBadge({
    date_added: product.date_added,
    sale_status: product.sale_status
  });

  return (
    <>
      {loading && images[0] && (
        <>
          <Link
            href={images[0]?.imagelarge}
            id="share_mobile"
            className={styles['share-btn']}
            aria-label="share"
            onClick={handleShare}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M5.1276 12.3797C6.46229 12.3797 7.54427 11.2977 7.54427 9.96305C7.54427 8.62837 6.46229 7.54639 5.1276 7.54639C3.79292 7.54639 2.71094 8.62837 2.71094 9.96305C2.71094 11.2977 3.79292 12.3797 5.1276 12.3797Z"
                stroke="#515151"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M13.5866 17.8172C14.9213 17.8172 16.0033 16.7352 16.0033 15.4006C16.0033 14.0659 14.9213 12.9839 13.5866 12.9839C12.2519 12.9839 11.1699 14.0659 11.1699 15.4006C11.1699 16.7352 12.2519 17.8172 13.5866 17.8172Z"
                stroke="#515151"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M13.5866 6.94222C14.9213 6.94222 16.0033 5.86024 16.0033 4.52555C16.0033 3.19087 14.9213 2.10889 13.5866 2.10889C12.2519 2.10889 11.1699 3.19087 11.1699 4.52555C11.1699 5.86024 12.2519 6.94222 13.5866 6.94222Z"
                stroke="#515151"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M11.5533 5.83228L7.16016 8.65643"
                stroke="#515151"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
              <path
                d="M7.16016 11.2697L11.5533 14.0938"
                stroke="#515151"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            </svg>
          </Link>
          <div className={styles['product-main-slider']} onClick={() => handleLooks('ImageList11')}>
            <WsHttpsImage priority src={images[0]?.imagelarge} fallBacksrc={images[0]?.image} alt={images[0]?.alt} width={880} height={518} key={images[0]?.imagelarge} />
          </div>
        </>
      )}

      <div className="product-add-card-slider product-right-slider" style={{ display: loading ? 'none' : '' }}>
        <div className={`${styles['rightFix1']}`}>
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
            className="mySwiper2">
            {images?.map((image: any, index: any) => (
              <SwiperSlide key={index}>
                {index == 0 && badge && <div>
                  <Badge
                    label={badge.label}
                    variant={badge.variant}
                  />
                </div>}
                <Link
                  href={image.imagelarge}
                  id="share_mobile"
                  className={styles['share-btn']}
                  aria-label="share"
                  onClick={handleShare}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M5.1276 12.3797C6.46229 12.3797 7.54427 11.2977 7.54427 9.96305C7.54427 8.62837 6.46229 7.54639 5.1276 7.54639C3.79292 7.54639 2.71094 8.62837 2.71094 9.96305C2.71094 11.2977 3.79292 12.3797 5.1276 12.3797Z"
                      stroke="#515151"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M13.5866 17.8172C14.9213 17.8172 16.0033 16.7352 16.0033 15.4006C16.0033 14.0659 14.9213 12.9839 13.5866 12.9839C12.2519 12.9839 11.1699 14.0659 11.1699 15.4006C11.1699 16.7352 12.2519 17.8172 13.5866 17.8172Z"
                      stroke="#515151"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M13.5866 6.94222C14.9213 6.94222 16.0033 5.86024 16.0033 4.52555C16.0033 3.19087 14.9213 2.10889 13.5866 2.10889C12.2519 2.10889 11.1699 3.19087 11.1699 4.52555C11.1699 5.86024 12.2519 6.94222 13.5866 6.94222Z"
                      stroke="#515151"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M11.5533 5.83228L7.16016 8.65643"
                      stroke="#515151"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M7.16016 11.2697L11.5533 14.0938"
                      stroke="#515151"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </Link>
                <div className={`${(image.is_video) ? styles['yt-video'] : styles['product-main-slider']}`} onClick={() => handleLooks(`${image.is_video ? 'lookvideo' : 'ImageList11'}`)}>
                  {product?.looks?.length == 0 ?
                    <Link
                      href={image?.is_video ? getYouTubeVideoId(image?.imagelarge) : image?.imagelarge}
                      data-fancybox={'gallery-product'}
                      style={{ display: image.style || 'block' }}
                    >
                      <figure>
                        <WsHttpsImage priority={index === 0} src={image.imagelarge} fallBacksrc={image?.image} alt={image.alt} width={880} height={518} key={image.imagelarge} />
                      </figure>
                    </Link> : <figure>
                      <WsHttpsImage priority={index === 0} src={image.imagelarge} fallBacksrc={image?.image} alt={image.alt} width={880} height={518} key={image.imagelarge} />
                    </figure>}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {product?.is_virtual != 0 && (
            <div className={styles['single-image']}>
              <div className={styles['similarButton']} onClick={view3DImg}>
                <WsStaticImage src={'/images/product-detail/armobile.png'} alt="ar mobile" width={24} height={24} />
              </div>
            </div>
          )}
          <Swiper
            onSwiper={setThumbsSwiper}
            loop={true}
            spaceBetween={10}
            slidesPerView={6}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            style={{ marginTop: '22px', width: '600px', paddingBottom: '8px' }}
            className={styles['ws-thumbs-container']}
            breakpoints={{
              640: {
                slidesPerView: 4,
                spaceBetween: 10,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 10,
              },
              1024: {
                slidesPerView: 6,
                spaceBetween: 10,
              },
            }}
            allowTouchMove={false}
          >
            {images?.slice(0, 10)?.map((image: any, index: any) => (
              <SwiperSlide key={index} style={{ display: 'flex', justifyContent: 'center' }}>
                <div className={`${image.is_video && 'youtube-thumbnail'}`} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <WsHttpsImage src={image.imagethumb} fallBacksrc={image?.image} alt={image.alt} width={100} height={100} key={image.imagethumb} style={{ objectFit: 'cover' }} />
                </div>
              </SwiperSlide>
            ))}

            {product?.looks?.length > 0 ? (
              <SwiperSlide key={1000} className={styles['lookicon']}>
                <WsStaticImage
                  src={'/images/product-detail-new/idea.svg'}
                  alt="look Icon svg"
                  width={34}
                  height={31}
                  quality={75}
                  priority
                />
                Looks
              </SwiperSlide>
            ) : null}
          </Swiper>
        </div>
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
          title={product?.name}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </WsModal>
    </>
  );
};

export default RightSlider;
