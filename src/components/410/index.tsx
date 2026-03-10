import { useMediaQuery } from '@react-hook/media-query';
import Link from "next/link";
import React from 'react';
import PopularCategory from '../category/mobile/popular-category';
import WsStaticImage from '../common/WsStaticImage';
import TopPicks from '../top-picks';

const Error410Component = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  return (
    <div className=" w-full min-h-[calc(100vh-68px)] pb-16">
      <div className="py-[5px] md:py-16 bg-lightgrayColor flex flex-col items-center justify-center">
        <div className="bg-white md:rounded-lg shadow-md flex flex-col-reverse md:flex-row items-center gap-6 md:gap-12 p-4 md:px-16 pt-4 md:pt-24 md:pb-28 max-w-5xl w-full">
          <div className="md:w-1/2 mb-4 md:mb-0 space-y-3 md:space-y-5 font-pangramregular text-secondary700 text-sm md:text-[15px] tracking-wide leading-6 text-center">
            <h1 className="text-red-500 text-lg leading-5 tracking-wide md:text-3xl md:leading-10">
              Oops! This page is gone <br />for good.
            </h1>
            <p>
              The page you’re looking for has been permanently removed and is no longer available.
            </p>
            <p>
              But don’t worry – you can head back to the{' '}
              <Link href="/" className="text-primaryBg hover:underline">Home.</Link>
            </p>
            <Link
              href="/"
              className="inline-block px-2 md:px-4 py-1 md:py-2 border border-primaryBg text-primaryBg rounded-full"
            >
              Go to Home Page
            </Link>
          </div>

          <div className="md:w-1/2 flex justify-center">
            <div className="w-3/4 md:w-full">
              <WsStaticImage
                src={'/images/common/410.svg'}
                height={316}
                width={500}
                loading="eager"
                priority
                quality={75}
                alt="not found"
                title="not found"
              />
            </div>
          </div>
        </div>
      </div>

      {isMobile ? <PopularCategory /> : <TopPicks />}
    </div>
  );
};

export default Error410Component;
