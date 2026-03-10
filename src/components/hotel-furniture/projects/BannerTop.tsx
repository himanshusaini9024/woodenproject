import React from 'react';

interface BannerTopProps {
  cover_img?: string;
  title: string;
  city: string;
  state: string;
}

const BannerTop: React.FC<BannerTopProps> = ({ cover_img, title, city, state }) => {
  const backgroundImage = cover_img ? `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${cover_img}` : '/images/hotel-furniture/hotel-banner-lg.jpg';

  return (
    <div
      className="bg-cover bg-center h-60 md:h-[600px] bg-no-repeat w-full relative mt-16 md:mt-0"
      style={{ backgroundImage: `url('${backgroundImage}')` }}
    >
      <div className="container-fluid mx-auto h-full">
        <div className="absolute left-0 right-0  bottom-5 md:bottom-10 w-full px-2">
          <h1 className="font-pangramregular text-font18 md:text-font28 tracking-wider text-white text-center mb-1 md:mb-3">
            {title} 
          </h1>
          <p className="font-pangramregular text-font13 md:text-font15 text-gray-200 tracking-wider text-center leading-5">
            {city}{state ? ` - ${state}` : ''}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BannerTop;
