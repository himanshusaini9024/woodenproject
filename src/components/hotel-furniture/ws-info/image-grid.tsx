// ImageGrid.tsx
import React from 'react';
import Link from 'next/link';
// import Image from 'next/image';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
const Fancybox = dynamic(() => import('@/components/common/fancybox'));
import { useMediaQuery } from '@react-hook/media-query';
import WsStaticImage from '@/components/common/WsStaticImage';

interface ImageGridProps {
  images: any;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images }) => {
  const isMobile = useMediaQuery('(max-width: 767px)');
  const cleanUrl = (url: string) => url.trim().replace(/^\s+|\s+$/g, '');

  return (
    <Fancybox
      options={{
        Carousel: {
          infinite: false,
        },
        Hash: false,
      }}
    >
      <div className="wdRow wdg-lg-4 wdg-md-3 wdg-sm-3 wdg-2">
        <div className="wdCol-lg-6 wdCol-md-6">
          {images.leftGrid.map((image: any, index: number) => (
            <Link
              key={index}
              href={
                image?.youtube
                  ? image.href
                  : cleanUrl(
                    `${process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL}${image.href}`
                  )
              }
              data-fancybox={'gallery'}
              style={{ display: image.style || 'block' }}
              className={styles['wscompany-img']}
            >
              <figure className='rounded-radius5'>
                <WsStaticImage
                  src={image.src}
                  alt={image.alt}
                  width={560}
                  height={502}
                  quality={100}
                  className='rounded-radius5'
                // loading="lazy"
                />
              </figure>
              {image.moreText && !isMobile && (
                <p className="more">{image.moreText}</p>
              )}
            </Link>
          ))}
        </div>
        <div className="wdCol-lg-6 wdCol-md-6">
          <div className="wdRow wdg-md-3 wdg-sm-3 wdg-2">
            {images.rightGrid.slice(0, 4).map((image: any, index: number) => (
              <div className="wdCol-lg-6 wdCol-6" key={index}>
                <Link
                  href={`${process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL}${image.href}`}
                  className={`${styles['wscompany-img']} rounded-radius5`}
                  data-fancybox={'gallery'}
                  style={{ display: image.style || 'block' }}
                >
                  <WsStaticImage
                    src={image.src}
                    alt={image.alt}
                    width={271}
                    height={244}
                    quality={100}
                    className='rounded-radius5'
                  // loading="lazy"
                  />

                  {image.moreText && <p className="more">{image.moreText}</p>}
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: 'none' }}>
          {images.rightGrid.slice(4).map((image: any, index: number) => (
            <Link
              href={`${process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL}${image.href}`}
              className={`${styles['wscompany-img']} rounded-radius5`}
              data-fancybox={'gallery'}
              style={{ display: image.style || 'block' }}
              key={index}
            >
              <WsStaticImage
                src={image.src}
                alt={image.alt}
                width={271}
                height={244}
                quality={100}
                className='rounded-radius5'
              // loading="lazy"
              />
            </Link>
          ))}
        </div>
      </div>
      {images.leftGrid.map((image: any, index: number) => (
        <Link
          href={
            image?.youtube
              ? image.href
              : cleanUrl(
                `${process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL}${image.href}`
              )
          }
          key={index}
          data-fancybox={'gallery'}
          className={styles['view-more-img']}
        >
          View More
        </Link>
      ))}
    </Fancybox>
  );
};

export default ImageGrid;
