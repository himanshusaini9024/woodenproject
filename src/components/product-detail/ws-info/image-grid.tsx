// ImageGrid.tsx
import Link from 'next/link';
import React from 'react';
// import Image from 'next/image';
import WsStaticImage from '@/components/common/WsStaticImage';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
const Fancybox = dynamic(() => import('@/components/common/fancybox'));

interface ImageGridProps {
  images: any;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images }) => {
  // const isMobile = useMediaQuery('(max-width: 767px)');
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
              <figure>
                <WsStaticImage
                  src={image.src}
                  alt={image.alt}
                  width={560}
                  height={502}
                  quality={75}
                  // loading="lazy"
                />
              </figure>
              {/* {image.moreText && !isMobile && (
                <p className="more bg-white border border-primaryBg rounded">{image.moreText}</p>
              )} */}
            </Link>
          ))}
        </div>
        <div className="wdCol-lg-6 wdCol-md-6">
          <div className="wdRow wdg-md-3 wdg-sm-3 wdg-2">
            {images.rightGrid.slice(0, 4).map((image: any, index: number) => (
              <div className="wdCol-lg-6 wdCol-6" key={index}>
                <Link
                  href={`${process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL}${image.href}`}
                  className={styles['wscompany-img']}
                  data-fancybox={'gallery'}
                  style={{ display: image.style || 'block' }}
                >
                  <WsStaticImage
                    src={image.src}
                    alt={image.alt}
                    width={271}
                    height={244}
                    quality={75}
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
              className={styles['wscompany-img']}
              data-fancybox={'gallery'}
              style={{ display: image.style || 'block' }}
              key={index}
            >
              <WsStaticImage
                src={image.src}
                alt={image.alt}
                width={271}
                height={244}
                quality={75}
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
          className="flex md:hidden text-font14 justify-center md:justify-start items-center gap-2 font-pangrammedium p-4 pb-0 pt-3  mt-4 md:ml-4 border-t border-gray-200 text-primaryBg md:text-lg uppercase"
        >
          View More
          <WsStaticImage
            src={`/images/svg/arrow-right.svg`}
            alt="star icon"
            quality={75}
            width={20}
            height={20}
          />
        </Link>
      ))}
    </Fancybox>
  );
};

export default ImageGrid;
