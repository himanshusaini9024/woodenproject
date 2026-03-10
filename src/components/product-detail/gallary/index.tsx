import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';
import {
  hideGalleryModal,
  showGalleryModal,
  viewActiveTab,
  viewGalleryModal,
} from '@/store/features/gallerySlice';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './style.module.scss';
import { useUIVariant } from '@/providers/UIVariantContext';

const WsModal = dynamic(() => import('@/components/common/WsModal'), {
  ssr: false,
});

const FullGallery = dynamic(() => import('./full-gallery'));

interface Props {
  product: any;
  slug?: string;
  isMobile?: boolean;
}

const ProductGallary: React.FC<Props> = ({ product, isMobile }) => {
  const dispatch = useDispatch();
  const tab = useSelector(viewActiveTab);
  const isModalOpen = useSelector(viewGalleryModal);
  const [activeTab, setActiveTab] = useState('ImageList11');
  const { isopenImageUI } = useUIVariant();

  const images = product.images.filter((img: any) => img.img_type && img.img_type != 3);
  images.push(...product.looks);
  const dimension = product.images.find((img: any) => img.img_type === 3);
  const videoImage = product.images.find((img: any) => img.is_video === true);
  const handleTabClick = (key: string) => {
    setActiveTab(key);
    dispatch(showGalleryModal(key));
  };
  const handleCloseModal = () => dispatch(hideGalleryModal());

  useEffect(() => {
    if (tab !== activeTab) setActiveTab(tab);
  }, [tab]);

  if (product?.looks?.length == 0) return null;

  return (
    <>
      <section className={`${isopenImageUI && 'hidden'} ${styles['Gallery-section']}`}>
        <div className="container-fluid mx-auto px-sm-0">
          <div className={styles.flex}>
            <p className={styles['heading-product']}>
              Product - Looks, Videos and Dimensions
            </p>
          </div>
          <ul className={styles['grid-gallery']}>
            <li className={styles['first-image']}>
              {images.length > 0 && (
                <span
                  onClick={() => handleTabClick('lookimage')}
                  style={{ position: 'relative' }}
                  className="space-y-1"
                >
                  {images.map((image: any, index: number) => {
                    if (!isMobile && index !== 0) return null;
                    return (
                      <WsHttpsImage src={image.imagelarge} fallBacksrc={image?.image} alt={image.alt} width={766} height={512} key={image?.product_image_id || index} className={`${styles.lazy} ${styles.loaded}`} />
                    );
                  })}
                  {!isMobile && (
                    <button
                      className="absolute bottom-4 right-4 border border-primaryBg px-4 py-2 text-base tracking-wide font-pangramregular text-primaryBg rounded bg-white"
                      onClick={() => handleTabClick('ImageList11')}
                    >
                      View All Looks
                    </button>
                  )}
                </span>
              )}
            </li>
            <li className={styles.collage}>
              <span onClick={() => handleTabClick('lookdimension')}>
                {dimension?.image && (
                  <WsHttpsImage src={dimension.imagelarge} fallBacksrc={dimension?.image} alt={dimension.alt} width={460} height={300} key={dimension.imagelarge} className={`${styles.lazy} ${styles.loaded}`} />
                )}
              </span>
              <span className={styles.lookvideo} onClick={() => handleTabClick('lookvideo')}>
                <WsHttpsImage src={videoImage?.imagelarge || 'https://i.ytimg.com/vi/RYli2xngj9k/sddefault.jpg'} alt={videoImage?.alt || 'Ads Video'} key={videoImage?.product_id || videoImage?.videoId} width={460} height={300} className={`${styles.lazy} ${styles.loaded}`} />
              </span>
            </li>
          </ul>
          {isMobile && (
            <div className="flex justify-center">
              <button
                className="border border-primaryBg px-8 py-2 text-base tracking-wide font-pangramregular text-primaryBg rounded bg-white"
                onClick={() => handleTabClick('ImageList11')}
              >
                View All Images
              </button>
            </div>
          )}
        </div>
      </section>

      <WsModal isOpen={isModalOpen} onClose={handleCloseModal} size="full" noClose={true} mainClass="product-gallery-modal">
        <FullGallery product={product} activeTab={activeTab} onClose={handleCloseModal} />
      </WsModal>
    </>
  );
};

export default ProductGallary;
