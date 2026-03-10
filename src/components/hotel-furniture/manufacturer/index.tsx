import WsStaticImage from '@/components/common/WsStaticImage';
import React from 'react';
import manufacturerStyle from '@/components/hotel-furniture/manufacturer/style.module.scss';
import { openRequestQuoteModal } from '@/store/modal/requestQuoteModalSlice';
import { useDispatch } from 'react-redux';
import WsButton from '@/components/common/WsButton';
import TextExpand from '@/components/common/TextExpand';

const ManufacturerData = [
  {
    img: "/images/hotel-furniture/manufacturer-1.svg",
    title: "15 Lakh Sq Ft",
    describe: "Manufacturing Hubs Are Spread Across India",
    alt: "Illustration showing manufacturing hubs across India"
  },
  {
    img: "/images/hotel-furniture/manufacturer-2.svg",
    title: "100+",
    describe: "Experience Stores Across India",
    alt: "Icon representing over 100 experience stores in India"
  },
  {
    img: "/images/hotel-furniture/manufacturer-3.svg",
    title: "1200+",
    describe: "Team Members Across India",
    alt: "Visual representing 1200+ team members nationwide"
  },
  {
    img: "/images/hotel-furniture/manufacturer-4.svg",
    title: "10k+",
    describe: "Hotel Furniture & Furnishing Solutions",
    alt: "Graphic of hotel furniture and furnishing solutions"
  },
  {
    img: "/images/hotel-furniture/manufacturer-5.svg",
    title: "Customize",
    describe: "Furniture Design For Hotel",
    alt: "Symbol for customizable hotel furniture design"
  }
];

export default function Manufacturer() {
  const dispatch = useDispatch();

  return (
    <>
      <section className={`${manufacturerStyle.manufacturerSection} py-6 px-2 md:px-0 md:py-20 md:pb-5 mx-auto`}>
        <div className='container-fluid mx-auto px-0'>
          <div className={manufacturerStyle.sectionTitle}>
            <div className="font-pangrammedium text-secondarytext text-font20 md:text-font30 leading-6 md:leading-9 tracking-wide mb-2 px-2 md:px-0">
              Define Your <h1 className='font-pangrammedium text-font20 md:text-font30 m-0 inline-block text-secondarytext'>Hospitality Experience</h1> with Furniture Made to Impress
            </div>
            <p className='text-secondary600 font-pangramregular tracking-wide text-font13 leading-5 md:text-font14 md:mb-6 px-3 md:px-0'>
              <TextExpand
                content={" Great hotel furniture brings comfort and style together and that’s exactly what we deliver. At Wooden Street, India’s trusted name in luxury hotel furniture, we offer a wide range of durable, beautiful, and custom-made pieces for your hotel brand."}
                isHtml
                hasSymbols
                className={'textContainerCategory'}
              />

            </p>
          </div>
          <div className='flex justify-center flex-wrap md:flex-nowrap gap-1 md:gap-3 mx-auto'>
            {ManufacturerData.map((data, index) => (
              <div key={index} className='text-center bg-white md:bg-lightgrayColor rounded-radius4 p-1 md:py-6 w-[32%] md:w-48'>
                <WsStaticImage src={data.img} width={75} height={75} alt={data.alt} className='mx-auto mb-4 md:w-auto md:h-auto w-16 h-16' />
                <p className='font-pangrammedium text-font15 md:text-font17 text-secondarytext tracking-wide md:mb-2 mb-1'>{data.title}</p>
                <p className="font-pangramregular  text-font12 md:text-font13 text-secondary600 tracking-wide">{data.describe}</p>
              </div>
            ))}
          </div>
          <div className={manufacturerStyle.contactRow}>
            <div className={manufacturerStyle.getStartBtn}>
              <WsButton className="!rounded-full !px-5 !py-3 bg-primaryBg font-pangrammedium !text-font15 tracking-wide text-white max-w-60 mx-auto md:w-80" onClick={() => dispatch(openRequestQuoteModal())}>
                Get Free Consultation
              </WsButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

