import React from 'react';
import dynamic from 'next/dynamic';
import { useMediaQuery } from '@react-hook/media-query';


const Banner = dynamic(() => import('./banner'));
const Categories = dynamic(() => import('./categories'));
const MobileCategories = dynamic(() => import('./categories/mobile'));

// import Filter from './filter';

interface Props {
  // Define the props for your component here
}
const Media: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');
  return (
    <>
       
      <Banner isMobile={isMobile} />
      {isMobile ? <MobileCategories /> : <Categories />}
      {/* <Filter /> */}
    </>
  );
};

export default Media;
