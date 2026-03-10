import Image, { ImageProps } from 'next/image';
import { useState } from 'react';

interface ImageWithFallbackProps extends ImageProps {
  fallbackSrc?: string;
}

export const ImageWithFallback = ({
  src,
  fallbackSrc = '/images/error.jpg',
  alt,
  loading,
  ...props
}: ImageWithFallbackProps) => {
  const [imgSrc, setImgSrc] = useState(src);
  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
  };
  return (
    <Image
      {...props}
      alt={alt}
      src={imgSrc}
      loading={loading ? loading : 'eager'}
      onContextMenu={handleContextMenu}
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
    />
  );
};
