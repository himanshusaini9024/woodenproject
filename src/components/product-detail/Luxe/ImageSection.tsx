import WishlistIcon from '@/components/common/WishlistIcon';
import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';
import { showGalleryModal } from '@/store/features/gallerySlice';
import { useDispatch } from 'react-redux';
import styles from '@/components/product-detail/main/style.module.scss';
import { Badge } from '@/components/Badge';
import { useMediaQuery } from '@react-hook/media-query';
import { Image } from 'lucide-react';
import { getProductBadge } from '@/hooks/useEnhancedProduct';

export const getYouTubeVideoId = (url: string) => {
  const match = url.match(/\/vi\/([^/]+)\//);
  const videoKey = match ? match[1] : null;
  if (!videoKey) {
    console.warn('Invalid YouTube thumbnail URL:', url);
    return null;
  }
  return `https://www.youtube.com/embed/${videoKey}`;
};


export default function ImageSection({ product }: any) {
  const dispatch = useDispatch();
  const isMobile = useMediaQuery('(max-width: 768px)');

  const handleLooks = (key: string) => {
    dispatch(showGalleryModal(key));
  };

  const firstImage = product?.images?.[0];
  const dimension = product?.images?.find((img: any) => img.img_type == 3);
  const isvideo = product?.images?.some((img: any) => img.is_video === true);
  const looks = product?.images?.slice(2, 7) || [];
  const badge = getProductBadge({
    date_added: product.date_added,
    sale_status: product.sale_status
  });


  const videoSvg = (<svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-12 h-12" width="56" height="56" version="1.1" viewBox="0 0 68 48">
    <path className="ytp-large-play-button-bg" d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z" fill="#f03"></path>
    <path d="M 45,24 27,14 27,34" fill="#fff"></path>
  </svg>);


  return (
    <div className={isMobile ? '' : 'product-add-card-slider product-right-slider product-page-slider h-[360px] md:h-auto'}>
      <div className={`${styles['rightFix1']} bg-white`}>
        {/* MAIN IMAGE */}
        <div className={`${styles['product-main-slider']}`} onClick={() => handleLooks(`ImageList11`)}>
          <WishlistIcon product={product} productId={product?.product_id} className="top-4 right-4 z-30" iconSize={26} />

          {badge && <div className='z-10 relative'>
            <Badge
              label={badge.label}
              variant={badge.variant}
            />
          </div>}

          <figure className='rounded-sm'>
            <WsHttpsImage
              src={firstImage?.imagelarge}
              fallBacksrc={firstImage?.image}
              alt={firstImage?.alt}
              width={810}
              height={702}
              key={firstImage?.imagelarge}
              className='rounded-sm'
            />
          </figure>
        </div>
      </div>
      {/* LOOK IMAGES */}
      <div className="grid grid-cols-2 gap-1.5 md:gap-4 mb-4 pb-5 px-1.5 md:px-0 mt-1.5 md:mt-4">

        {looks.map((image: any, index: number) => {
          const isFirstLook = index === 0 && isvideo;

          return (
            <div
              key={`look-${image.product_image_id || index}`}
              className="relative cursor-pointer"
              onClick={() => handleLooks(isFirstLook ? "lookvideo" : "lookimage")}
            >
              {/* Show Video SVG only on 1st look and only when isvideo = true */}
              {isFirstLook && videoSvg}

              <WsHttpsImage
                src={image?.imagelarge}
                fallBacksrc={image?.image}
                alt={image?.alt}
                width={100}
                height={100}
                className="rounded-lg w-full h-auto md:h-80 object-cover"
              />
            </div>
          );
        })}

        {/* DIMENSION IMAGE */}
        {dimension?.imagethumb && (
          <div
            key={`dim-${dimension.product_image_id}`}
            className="cursor-pointer"
            onClick={() => handleLooks("lookdimension")}
          >
            <WsHttpsImage
              src={dimension.imagelarge}
              fallBacksrc={dimension.image}
              alt={dimension.alt}
              width={100}
              height={100}
              className="rounded-lg w-full h-auto md:h-80 object-cover"
            />
          </div>
        )}
      </div>
      {/* More Images link */}
      <div className="text-center mb-5 pb-4 max-w-40 mx-auto">
        <p
          onClick={() => handleLooks('ImageList11')}
          className="flex justify-center items-center gap-1 text-sm text-primaryBg bg-white border border-primaryBg px-3  rounded-sm py-2 cursor-pointer tracking-wide hover:bg-primary100 transition-all duration-150">
          <Image className='text-primaryBg w-5 h-5' />
          <p>View All Images</p>
        </p>
      </div>
    </div>
  );
}
