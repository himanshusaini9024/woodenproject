import React from 'react';
const Topsection = ({ data, isMobile }: any) => {
  return (
    <div
      className={`
                    bg-no-repeat bg-cover bg-right md:bg-center md:mt-0 h-52 md:h-3/5
                     mb-5 md:mb-0 mt-0`}
      style={{
        backgroundImage: `url(${isMobile ? data?.bgImageM : data?.bgImage})`,
      }}
    >
      <div className="container-fluid">
        <div className="px-2 md:px-0 pt-24 md:pt-60 md:pb-16">
          <p className="block font-redhatMedium text-base md:text-xl text-gray-200 tracking-wide text-center !leading-5">
            {data?.description}
          </p>
          <span className="w-10 md:w-20 border border-primaryBg block my-1.5 md:my-4 mx-auto"></span>
          <h1 className="font-redhatMedium text-xl md:text-3xl tracking-wider text-white text-center">
            {data?.title}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Topsection;
