import React, { useState } from 'react';
import Image, { ImageProps } from 'next/image';

interface WsStaticImageProps extends ImageProps {
  alt: string;
  className?: string;
}

const WsStaticImage: React.FC<WsStaticImageProps> = ({
  src,
  alt,
  className,
  priority,
  ...props
}) => {
  const s3path = process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL;

  const [fullPath, setFullPath] = useState(
    typeof src === 'string' && src.endsWith('.svg') ? src : `${s3path}${src}`
  );

  const handleError = () => {
    console.log(
      `%c[Image Load Error] %c${fullPath}`,
      'color: white; background-color: #E37A37; padding: 2px 4px; border-radius: 2px;',
      'color: red; font-weight: bold;'
    );
    setFullPath('/images/error.jpg');
  };

  return (
    <Image
      className={className}
      src={fullPath}
      alt={alt}
      onError={handleError}
      priority={priority}
      loading={priority ? undefined : "lazy"}   // 🔥 Key Fix
      {...props}
    />
  );
};

export default WsStaticImage;
