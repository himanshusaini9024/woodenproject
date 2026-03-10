import Image, { ImageProps } from 'next/image';
import React, { useRef, useState } from 'react';

interface WsImageProps extends ImageProps {
  alt: string;
  customerLoader?: boolean;
}

const ProductCardImage: React.FC<WsImageProps> = ({
  src,
  alt,
  key,
  ...props
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [fullPath, setFullPath] = useState(src);

  const handleError = () => {
    console.error(`Failed to load image: ${fullPath}`);
    setFullPath('/images/error.jpg');
  };

  return (
    <Image
      {...props}
      src={fullPath}
      alt={alt}
      ref={imgRef}
      quality={75}
      width={213}
      height={190}
      onError={handleError}
      key={key}
      unoptimized={false}
    />
  );
};

export default ProductCardImage;
