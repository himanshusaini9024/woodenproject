import WsImage from '@/components/common/WsImage';
import React from 'react';

interface SimilarProductImagesProps {
  imageArray: string[];
  maxVisibleImages?: number;
  onClick: () => void;
}

const SimilarProducts: React.FC<SimilarProductImagesProps> = ({
  imageArray = [],
  maxVisibleImages = 4,
  onClick,
}) => {
  const colorListStyle = {
    display: 'flex',
    backgroundColor: '#ffffff',
    boxShadow: '0px 0px 4px 0px #0000001f',
    borderRadius: '50px',
    padding: '2px 4px',
    cursor: 'pointer',
  };

  const listItemStyle = {
    marginRight: '3px',
    display: 'flex',
    alignItems: 'center',
  };

  const imageStyle = {
    width: '10px',
    minWidth: '10px',
    height: '10px',
    borderRadius: '50%',
  };

  const textStyle = {
    fontFamily: 'robotomedium',
    color: '#646464',
    fontSize: '12px',
    lineHeight: 'normal',
    fontWeight: 'normal',
    display: 'inline-block',
  };

  return (
    <ul style={colorListStyle} onClick={onClick}>
      {imageArray.slice(0, maxVisibleImages).map((imagePath, index) => (
        <li key={index} style={listItemStyle}>
          <WsImage
            src={imagePath}
            customerLoader={false}
            alt={`Image ${index + 1}`}
            quality={75}
            width={20}
            height={20}
            sizes="100vw"
            unoptimized={false}
            style={imageStyle}
          />
        </li>
      ))}
      {imageArray.length > maxVisibleImages && (
        <li style={listItemStyle}>
          <span style={textStyle}>+{imageArray.length - maxVisibleImages}</span>
        </li>
      )}
    </ul>
  );
};

export default SimilarProducts;
