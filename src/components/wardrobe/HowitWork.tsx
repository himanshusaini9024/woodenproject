import React from 'react';
import WsStaticImage from '@/components/common/WsStaticImage';
import { useDispatch } from 'react-redux';
import { Button } from '@/components/ui/button';
import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import Image from 'next/image';

interface Props {
  handleModal: () => void;
}
const HowItWorks: React.FC<Props> = ({ }) => {
  const dispatch = useDispatch();
  const s3path = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;

  const howItWorksData = [
    {
      img: 'data/ws-nextjs/wardrobe-design/howitwork1.jpg',
      alt: 'Show Us Style And Space For Your Wardrobe Interior',
      number: '01',
      title: 'Show us your style & Space',
      desc: `Have big dreams for your space? Share your inspiration, goals, and budget and we’ll help you design a space you love.`,
    },
    {
      img: 'data/ws-nextjs/wardrobe-design/howitwork2.jpg',
      alt: 'Reimagine Your Wardrobe Interior',
      number: '02',
      title: 'Reimagine your space',
      desc: `Your designer will work with you one-on-one to bring your vision to life, complete with a 3D rendering of your actual space.`,
    },
    {
      img: 'data/ws-nextjs/wardrobe-design/howitwork3.jpg',
      alt: 'Modular Wardrobe Installation done by Woodenstreet Experts',
      number: '03',
      title: 'Install by experts & shop',
      desc: `Shop directly from your designs in one easy checkout with exclusive discounts.`,
    },
  ];

  return (
    <>
      <section className="bg-white py-6 md:py-14 border-t border-lightgrayColor">
        <div className="container-fluid">
          <div className="text-center mb-5">
            <h2 className="text-secondarytext text-xl md:text-2xl font-redhatMedium tracking-wide">
              How it Works
            </h2>
            <p className="text-secondary700 font-redhatRegular text-sm md:text-font15 tracking-wide">
              Here’s what we’re looking for in a Woodenstreet
            </p>
          </div>
          <div className="flex gap-4 overflow-auto md:overflow-hidden whitespace-nowrap md:whitespace-normal">
            {howItWorksData.map((step, index) => (
              <div
                key={index}
                className=" flex-shrink-0 md:flex-shrink w-80 md:w-1/3 group  "
              >
                <figure className='overflow-hidden rounded-sm'>
                  <Image
                    src={`${s3path}${step.img}`}
                    width={200}
                    height={100}
                    alt={step.alt}
                    className="md:w-full w-full rounded-sm md:h-auto h-52 scale-100 group-hover:scale-105 transition-all duration-300 hover:brightness-110 "
                  />
                </figure>
                <div className="-mt-6 md:mx-10 mx-2 mb-5 pt-5 bg-white md:p-6 p-3 shadow-md rounded relative">
                  <span className="-mt-11 block mx-auto text-center w-14 h-14 rounded-full bg-white text-lg leading-6 font-redhatMedium text-secondarytext p-2">
                    {step.number}
                  </span>
                  <p className="text-center font-redhatMedium text-secondarytext text-lg md:text-xl tracking-wide whitespace-normal">
                    {step.title}
                  </p>
                  <p className="border-b border-secondary200 pb-5 mx-auto w-24"></p>
                  <p className="md:text-sm text-xs  tracking-wide font-redhatRegular text-secondary700 pt-5 text-center min-h-20 whitespace-normal">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center gap-1 md:gap-5 mt-5 md:mt-10">
            <Button
              onClick={() =>
                dispatch(
                  setConsultationModalState({
                    sourceId: 86,
                    notes: 'Lead from CTA Label: How it work wardrobe',
                  })
                )
              }
              className="md:mt-4 bg-primaryBg text-white px-6 py-2 text-sm rounded-full hover:bg-primary700 font-redhatRegular tracking-wide"
            >
              Talk To A Designer
            </Button>

            <span className="font-redhatMedium text-xs md:text-base uppercase text-secondarytext">
              OR
            </span>
            <div className="flex items-center">
              <WsStaticImage
                src={'/images/module-kitchen/call.svg'}
                width={32}
                height={32}
                alt="callus"
              />
              <div className="">
                <span className="text-xs block font-redhatRegular tracking-wide text-secondary600">
                  Call Us
                </span>
                <a
                  href="tel:+91-9314444747"
                  className="text-xs md:text-base tracking-wide font-redhatMedium"
                >
                  +91-9314444747
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HowItWorks;
