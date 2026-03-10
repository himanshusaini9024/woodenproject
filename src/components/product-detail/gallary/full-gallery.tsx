import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';
import Reviews from '@/components/product-detail/reviews';
import WSInfoSection from '@/components/product-detail/ws-info';
import React, { useEffect, useState } from 'react';
import styles from './style.module.scss';

interface Props {
  product: any;
  activeTab: string;
  onClose: () => void;
}

const TABS = [
  { key: 'ImageList11', label: 'Images' },
  { key: 'lookimage', label: 'Looks' },
  { key: 'lookvideo', label: 'Videos' },
  { key: 'lookdimension', label: 'Dimensions' },
  { key: 'cxreview', label: 'Customer Reviews' },
  { key: 'lookwoodenstreet', label: 'Company Overview' },
];

const FullGallery: React.FC<Props> = ({ product, activeTab, onClose }) => {
  const [activeModalTab, setActiveModalTab] = useState<string>(activeTab);
  // Handle browser back button
  useEffect(() => {
    window.history.pushState({ modalOpen: true }, '');

    const handlePopState = () => {
      onClose();
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const images = product.images.filter((img: any) => img.img_type === 0 || img.img_type === 2);

  const looks = product.looks;
  const dimension = product.images.filter((img: any) => img.img_type === 3);

  const renderImages = (images: any[]) => (
    <ul>
      {images.map((image, i) => (
        <li key={i} className={styles['image-item']}>
          <WsHttpsImage src={image.image} fallBacksrc={image?.image} alt={image.alt} width={860} height={745} key={image.image} />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`${styles['container']} ${styles['Inner-gallery']}`}>
      <div className={styles['headingFix']}>
        <div className="heading-gallery-mobile">
          <span className={styles['modal_close']} onClick={onClose}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 20.448 20.408"
            >
              <g transform="translate(0 0)">
                <path
                  d="M20.448,1.786,19.263.6,10.224,9.624,1.185.6,0,1.786l9.039,9.021L0,19.828l1.185,1.183,9.039-9.021,9.039,9.021,1.185-1.183-9.039-9.021Z"
                  transform="translate(0 -0.603)"
                  fill="#333"
                ></path>
              </g>
            </svg>
          </span>
          <p className={styles['heading-product']}>{product.name}</p>
        </div>
        <ul className={`${styles['grid-list']}`}>
          {TABS.filter(tab => {
            if (tab?.key === 'lookimage' && (!product?.looks || product?.looks.length === 0)) return false;
            if (tab?.key === 'lookdimension' && (!product?.images || !product?.images.some((img: any) => img.img_type === 3))) return false;
            if (tab?.key === 'lookvideo' && (!product?.isbn || product.isbn.trim() === '')) return false;
            return true;
          }).map(tab => (
            <li
              key={tab.key}
              className={`${styles['grid-menus']} ${styles.linkcatgeory} ${activeModalTab === tab.key ? styles.active : ''}`}
              onClick={() => setActiveModalTab(tab.key)}
            >
              {tab.label}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles['grid-container']}>
        {activeModalTab === 'ImageList11' && (
          <div className={`${styles['content-wrpr']} ${styles['look-gallery']} ${styles.show}`}>
            {renderImages(images)}
          </div>
        )}
        {activeModalTab === 'lookimage' && looks.length > 0 && (
          <div className={`${styles['content-wrpr']} ${styles['look-gallery']} ${styles.show}`}>
            {renderImages(looks)}
          </div>
        )}

        <div
          className={`${styles['content-wrpr']} ${styles['look-gallery']} ${activeModalTab === 'lookvideo' ? styles.show : styles.hide}`}
        >
          <ul>
            {product.isbn ? (
              product.isbn?.split(',').map((video: string, index: number) => (
                <li key={index} className={styles['lookvideo']}>
                  <iframe
                    width="100%"
                    height="380"
                    className={styles['lazy']}
                    src={`https://www.youtube.com/embed/${video}`}
                    data-iframe={video}
                    data-src={video}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer;  clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </li>
              ))
            ) : (
              <li key={1} className={styles['lookvideo']}>
                <iframe
                  width="100%"
                  height="380"
                  className={styles['lazy']}
                  src={`https://www.youtube.com/embed/${'RYli2xngj9k'}`}
                  data-iframe={'RYli2xngj9k'}
                  data-src={'RYli2xngj9k'}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer;  clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </li>
            )}
          </ul>
        </div>

        {activeModalTab === 'lookdimension' && dimension.length > 0 && (
          <div className={`${styles['content-wrpr']} ${styles['look-gallery']} ${styles.show}`}>
            {renderImages(dimension)}
          </div>
        )}

        {activeModalTab === 'cxreview' && (
          <div className={`${styles['content-wrpr']} ${styles['look-gallery1']} ${styles['customerReviews']} ${styles.show}`}>
            <Reviews product={product} mainClass="customer-reviews-modal" />
          </div>
        )}

        {activeModalTab === 'lookwoodenstreet' && (
          <div className={`${styles['look-gallery1']} ${styles['ws-info']}`}>
            <WSInfoSection showHeader={false} mainClass="wscompany-wrpr-modal" containerClass="" />
          </div>
        )}
      </div>
    </div>
  );
};

export default FullGallery;
