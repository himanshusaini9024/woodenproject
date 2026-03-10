import Image, { ImageProps } from 'next/image';
import React, { useRef, useState } from 'react';
import SkeletonLoader from './SkeletonLoader';

interface WsImageProps extends ImageProps {
  alt: string;
  lazy?: boolean; // better as boolean
}

const WsImage: React.FC<WsImageProps> = ({ src, alt, lazy = false, ...props }) => {
  const [loading, setLoading] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const s3path = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;
  const woodenStreetBase = `${process.env.NEXT_PUBLIC_PRODUCT_S3_BUCKET_BASE_URL}image/cache/data/`;
  const woodenStreetBase2 = `${process.env.NEXT_PUBLIC_PRODUCT_S3_BUCKET_BASE_URL}wsnew2024/static-webmedia/`;
  const woodenStreetBase3 = `${process.env.NEXT_PUBLIC_PRODUCT_S3_BUCKET_BASE_URL}image/`;

  const [fullPath, setFullPath] = useState(() => {
    if (typeof src === 'string') {
      if (
        src.startsWith(woodenStreetBase) ||
        src.startsWith(woodenStreetBase2) ||
        src.startsWith(woodenStreetBase3) ||
        src.endsWith('.svg')
      ) {
        return src;
      }
      return `${s3path}${src}`;
    }
    return '';
  });

  const handleLoad = () => setLoading(false);
  const handleError = () => setFullPath('/images/error.jpg');

  return (
    <>
      {loading && <SkeletonLoader />}
      <Image
        {...props}
        src={fullPath}
        alt={alt}
        ref={imgRef}
        key={fullPath}
        loading={lazy ? 'lazy' : 'eager'}
        onLoad={handleLoad}
        onError={handleError}
        onContextMenu={(e) => e.preventDefault()}
      />
    </>
  );
};

export default WsImage;
