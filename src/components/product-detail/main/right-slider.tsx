import WishlistIcon from '@/components/common/WishlistIcon';
import WsStaticImage from '@/components/common/WsStaticImage';
import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';
import { showGalleryModal } from '@/store/features/gallerySlice';
import { Fancybox } from '@fancyapps/ui';
import Link from 'next/link';
import React, { CSSProperties, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';
import Product360Viewer from './Product360Viewer';
import ProductSkeleton from './ProductSkeleton';
import ShareProduct from './ShareProduct';
import styles from './style.module.scss';
import { Badge } from '@/components/Badge';
import { getProductBadge } from '@/hooks/useEnhancedProduct';

interface RightSliderProps {
  product: any;
}
export const getYouTubeVideoId = (url: string) => {
  const match = url.match(/\/vi\/([^/]+)\//);
  const videoKey = match ? match[1] : null;
  if (!videoKey) {
    console.warn('Invalid YouTube thumbnail URL:', url);
    return null;
  }
  return `https://www.youtube.com/embed/${videoKey}`;
};
const RightSlider: React.FC<RightSliderProps> = ({
  product,
}) => {
  const dispatch = useDispatch();
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const handleLooks = (key: string) => {
    dispatch(showGalleryModal(key));
  };
  const images = product?.images;
  const badge = getProductBadge({
    date_added: product.date_added,
    sale_status: product.sale_status
  });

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

  useEffect(() => {
    setIsLoading(false);
  }, [product]);

  if (isLoading) {
    return <ProductSkeleton />;
  }

  return (
    <div className="product-add-card-slider product-right-slider product-page-slider h-[360px] md:h-auto">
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
          className="mySwiper2"
        >
          {images?.map((image: any, index: any) => (
            <SwiperSlide key={index} style={{ cursor: 'pointer' }}>
              {image.is_virtual ? (
                <div className={styles['product-main-slider']}>
                  <WishlistIcon product={product} productId={product?.product_id} className="top-4 right-4 z-30" iconSize={26} />

                  <Product360Viewer productId={product?.product_id} title={product?.name} />
                </div>
              ) : (
                <div className={`${image.is_video ? styles['yt-lite'] : styles['product-main-slider']}`} onClick={() => handleLooks(`${image.is_video ? 'lookvideo' : 'ImageList11'}`)}>
                  <WishlistIcon product={product} productId={product?.product_id} className="top-4 right-4 z-30" iconSize={26} />
                  {index == 0 && badge && <div className='z-10 relative'>
                    <Badge
                      label={badge.label}
                      variant={badge.variant}
                    />
                  </div>}
                  {product?.looks?.length == 0 ?
                    <Link
                      href={
                        image?.is_video
                          ? getYouTubeVideoId(image?.imagelarge)
                          : image?.imagelarge
                      }
                      data-fancybox={'gallery-product'}
                      style={{ display: image.style || 'block' }}
                    >
                      <figure className='rounded-sm'>
                        <WsHttpsImage src={image.imagelarge} fallBacksrc={image?.image} alt={image.alt} width={810} height={702} key={image.imagelarge} className='rounded-sm' />
                      </figure>
                    </Link> : <figure className='rounded-sm'>
                      <WsHttpsImage src={image.imagelarge} fallBacksrc={image?.image} alt={image.alt} width={810} height={702} key={image.imagelarge} className='rounded-sm' />
                    </figure>}
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>

        <div
          className={`swiper-thumb-wrapper  ${styles['product-main-slider-thumbnails']}`}
        >
          <Swiper
            onSwiper={setThumbsSwiper}
            loop={false}
            spaceBetween={20}
            slidesPerView={6}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            allowTouchMove={false}
            initialSlide={0}
          >
            {images?.map((image: any, index: any) => (
              <SwiperSlide
                key={`thumb-${image.product_image_id || image.imagethumb || index}`}
              >
                <div
                  className={`${image.is_video && styles['youtube-thumbnail']}`}
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <WsHttpsImage
                    src={image.imagethumb}
                    fallBacksrc={image?.image}
                    alt={image.alt}
                    width={100}
                    height={100}
                    key={image.product_image_id || image.imagethumb}
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              </SwiperSlide>
            ))}

            {product?.looks?.length ? (
              <SwiperSlide
                key={'look-slide'}
                onClick={() => handleLooks('lookimage')}
              >
                <div className={styles['lookicon']}>
                  <WsStaticImage
                    src={'/images/product-detail-new/idea.svg'}
                    alt="look Icon svg"
                    width={34}
                    height={31}
                    quality={75}
                    priority
                  />
                  Looks
                </div>
              </SwiperSlide>
            ) : null}
          </Swiper>
        </div>

        <ShareProduct url={product?.url} title={product?.name} />
      </div>
    </div>
  );
};

export default RightSlider;
