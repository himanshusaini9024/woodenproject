import Image, { ImageProps } from 'next/image';
import React, { useState } from 'react';

interface WsHttpsImageProps extends ImageProps {
  alt: string;
  src: string;
  fallBacksrc?: string;
}
const handleContextMenu = (e: React.MouseEvent) => {
  e.preventDefault();
};
const WsHttpsImage: React.FC<WsHttpsImageProps> = ({
  src,
  alt,
  fallBacksrc,
  ...props
}) => {
  const [fullPath, setFullPath] = useState(src);
  const handleError = () => {
    console.log(`Failed to load WsHttpsImage image: ${fullPath}`);
    setFullPath(fallBacksrc || '/images/error.jpg');
  };

  return (
    <Image
      src={fullPath}
      alt={alt}
      key={props.key}
      onError={handleError}
      onContextMenu={handleContextMenu}
      {...props}
    />
  );
};

export default WsHttpsImage;
