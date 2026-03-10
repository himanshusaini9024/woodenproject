import WsStaticImage from '@/components/common/WsStaticImage';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const WorksData = [
  {
    'img': '/images/hotel-furniture/howitwork1.jpg',
    'number': '01',
    'arrowicon': '/images/hotel-furniture/hiwArw.svg',
    'title': 'Show Us Your Style & Space',
    'description': 'Have big dreams for your space? Share your inspiration, goals, and budget; and we’ll help you design a space you will love'
  },
  {
    'img': '/images/hotel-furniture/process-2.jpg',
    'number': '02',
    'title': 'Reimagine Your Space',
    'arrowicon': '/images/hotel-furniture/hiwArw.svg',
    'description': 'Our designer will work with you one-on-one to bring your vision to life, complete with a 3D rendering of your actual space.'
  },
  {
    'img': '/images/hotel-furniture/howitwork5.jpg',
    'number': '03',
    'arrowicon': '',
    'title': 'Install By Experts & Shop',
    'description': 'Shop directly from our designs, with a simple checkout and exclusive discounts'
  }

]

export default function HowItWorks() {
  return (
    <section className={`howItWorksection mb-2 md:mb-auto py-10 md:py-20 bg-lightgrayColor`}>
      <div className='container-fluid mx-auto px-4 group'>
        <div className='md:flex justify-between items-center mb-10'>
          <div className=''>
            <h2 className='font-pangrammedium text-center md:text-left text-font20 md:text-font24 tracking-wide text-secondarytext'>How Does It Work?</h2>
            <p className='font-pangramregular text-center md:text-left text-secondarytext tracking-wide mt-1 text-font13 md:text-font15'>We’ve Made the Process Easy for You!</p>
            <span className='w-20 mx-auto md:ml-0 border border-primaryBg block mt-3'></span>
          </div>
          <Link href="/hotel-furniture/howitwork" className='hidden md:flex justify-between gap-1 items-center text-sm text-secondary700 font-pangrammedium tracking-wide bg-white px-4 py-1.5 rounded-3xl border border-secondary400 group-hover:bg-primaryBg group-hover:text-white group-hover:border-primaryBg transition-all'>Know More <ArrowRight className='text-secondary700 w-5 group-hover:text-white'></ArrowRight>
          </Link>
        </div>

        <div className="!mr-[-10px] md:mr-auto flex flex-nowrap md:flex-wrap gap-5 overflow-auto md:overflow-visible whitespace-nowrap md:whitespace-normal scrollbar-hide">
          {WorksData.map((data, index) => (
            <div
              key={index}
              className="min-w-[280px] md:min-w-0 md:w-[32%] sm:w-1/2 mb-4 whitespace-normal mx-auto"
            >
              <WsStaticImage
                src={data.img}
                width={500}
                height={500}
                className="rounded-radius10 w-auto h-auto"
                alt="Woodenstreet Luxury Hotel & Villas Products"
              />
              <div className="bg-white relative mx-2 md:mx-6 shadow-md px-2 md:px-5  md:py-10 -mt-16 rounded-sm min-h-48 md:min-h-52 ">
                <div className="text-center mx-auto flex justify-center -m-16 mb-1 relative">
                  <p className="font-pangrammedium text-font16 md:text-font18 text-secondarytext w-12 h-12 md:w-16 md:h-16 rounded-full bg-white p-3 flex items-center justify-center -mt-5 md:mt-auto">
                    {data.number}
                  </p>
                </div>
                {index !== WorksData.length - 1 && (
                  <Image
                    src={data.arrowicon}
                    width={80}
                    height={20}
                    alt="arrow icon"
                    className="block ml-auto absolute top-14 md:top-16 -right-7 md:-right-12"
                  />
                )}
                <h3 className="text-center text-secondarytext font-pangrammedium text-font16 md:text-font20 leading-6 w-48 mx-auto mb-3">
                  {data.title}
                </h3>
                <p className="font-pangramregular text-secondary600 text-center tracking-wide text-font13 md:text-sm">
                  {data.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <Link href="/hotel-furniture/howitwork" className='flex md:hidden mx-auto max-w-60 mt-5 justify-center gap-1 items-center text-sm text-secondary700 font-pangrammedium tracking-wide bg-white px-4 py-1.5 rounded-3xl border border-secondary400 group-hover:bg-primaryBg group-hover:text-white group-hover:border-primaryBg transition-all'>Know More <ArrowRight className='text-secondary700 w-5 group-hover:text-white'></ArrowRight>
        </Link>
      </div>
    </section>
  );
}
