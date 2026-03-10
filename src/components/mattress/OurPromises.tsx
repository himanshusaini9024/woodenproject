import React from 'react';
import { useMediaQuery } from '@react-hook/media-query';
import WsImage from '@/components/common/WsImage';

const OurPromises = () => {
  const isMobile = useMediaQuery('only screen and (max-width: 767px)');

  const sections = [
    {
      mobileSrc: 'data/ws-nextjs/mattress-new/mattress-mid-banner-m.jpg',
      desktopSrc: 'data/ws-nextjs/mattress-new/mattress-mid-banner.jpg',
      alt: 'Buying a Mattress Made Simple',
      wrapperClass: 'py-8 md:py-14',
    },
    {
      mobileSrc: 'data/ws-nextjs/mattress-new/ortho-banner-m.jpg',
      desktopSrc: 'data/ws-nextjs/mattress-new/ortho-banner.jpg',
      alt: 'Doctor Recommended Mattress',
      wrapperClass: 'container-fluid',
    },
  ];

  return (
    <>
      {sections.map((sec, index) => (
        <div key={index} className={sec.wrapperClass}>
          <WsImage
            src={isMobile ? sec.mobileSrc : sec.desktopSrc}
            alt={sec?.alt}
            priority
            height={100}
            width={100}
            className="w-full h-full"
          />
        </div>
      ))}
    </>
  );
};

export default OurPromises;
