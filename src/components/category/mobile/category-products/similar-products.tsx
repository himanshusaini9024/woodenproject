import React from 'react';
import styles from './style.module.scss';
import WsImage from '@/components/common/WsImage';

interface SimilarProductImagesProps {
  imageArray: string[];
  maxVisibleImages?: number; // Optional prop to limit the number of visible images
  onClick: () => void; // Define the type of onClick event handler
}

const SimilarProducts: React.FC<SimilarProductImagesProps> = ({
  imageArray = [],
  maxVisibleImages = 4,
  onClick,
}) => {
  return (
    <ul className={styles['color-list']} onClick={onClick}>
      {imageArray.slice(0, maxVisibleImages).map((imagePath, index) => (
        <li key={index}>
          <WsImage
            src={imagePath}
            // src={`${imageBaseUrl?.replaceAll('cache/', '')}${imagePath}`} // Adjust the path as necessary
            alt={`Image ${index + 1}`}
            quality={75}
            width={20}
            height={20}
            customerLoader={false}
          />
        </li>
      ))}
      {imageArray.length > maxVisibleImages && (
        <li>
          <span>+{imageArray.length - maxVisibleImages}</span>
        </li>
      )}
    </ul>
  );
};

export default SimilarProducts;
