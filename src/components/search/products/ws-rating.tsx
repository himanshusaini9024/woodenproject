import dynamic from 'next/dynamic';
import React from 'react';
const Rating = dynamic(() => import('react-simple-star-rating').then(mod => mod.Rating), {
  ssr: false,
});
interface Props {
  stars: number;
}

const WsRating: React.FC<Props> = ({ stars }) => {
  return (
    <Rating
      initialValue={stars}
      allowFraction={true}
      readonly
      size={16}
      fillColor={'#E27A34'}
      SVGstorkeWidth={1}
      SVGstrokeColor={'#E27A34'}
      emptyColor={'#FFFFFF'}
    />
  );
};

export default WsRating;
