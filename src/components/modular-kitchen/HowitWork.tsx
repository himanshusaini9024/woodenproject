import React, { useEffect, useRef, useState } from 'react';
import WsStaticImage from '@/components/common/WsStaticImage';
import { Button } from '@/components/ui/button';
import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import { AppDispatch } from '@/store';
import { useDispatch } from 'react-redux';
import Image from 'next/image';
interface Props {
  handleModal: () => void;
}

const howItWorksData = [
  {
    img: 'data/ws-nextjs/kitchen-design/howitwork1.jpg',
    alt: 'Show Us Style And Space For Your Kitchen Interior',
    number: '01',
    title: 'Show us your style & space',
    desc: `Have big dreams for your space? Share your inspiration, goals, and budget and we’ll help you design a space you love.`,
  },
  {
    img: 'data/ws-nextjs/kitchen-design/howitwork2.jpg',
    alt: 'Reimagine Your Kitchen Interior',
    number: '02',
    title: 'Reimagine your space',
    desc: `Your designer will work with you one-on-one to bring your vision to life, complete with a 3D rendering of your actual space.`,
  },
  {
    img: 'data/ws-nextjs/kitchen-design/howitwork3.jpg',
    alt: 'Modular Kitchen Installation done by Woodenstreet Experts',
    number: '03',
    title: 'Install by experts & shop',
    desc: `Shop directly from your designs in one easy checkout with exclusive discounts.`,
  },
];

const HowItWorks: React.FC<Props> = () => {
  const dispatch = useDispatch<AppDispatch>();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const s3path = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '100px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="bg-white py-6 md:py-14 border-t border-secondary200" ref={containerRef}>
        <div className="container-fluid">
          <div className="text-center mb-5">
            <p className="text-xl md:text-2xl font-redhatMedium text-secondarytext tracking-wide">
              Wooden Street Modular Kitchen Process
            </p>
            <p className="text-secondary600 text-sm font-redhatRegular tracking-wide">
              Here’s what we’re looking for in a Woodenstreet
            </p>
          </div>
          {isVisible ? (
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
                      className="w-full h-auto md:h-72 rounded-sm object-cover scale-100 group-hover:scale-105 transition-all duration-300 hover:brightness-110  "
                    />
                  </figure>
                  <div className="-mt-6 md:mx-10 mx-2 mb-5 pt-5 bg-white md:p-6 p-3 shadow-md group-hover:shadow-lg rounded relative">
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
          ) : (<></>)}

          <div className="flex justify-center items-center gap-3 mt-8">
            <Button
              onClick={() =>
                dispatch(
                  setConsultationModalState({
                    sourceId: 80,
                    notes: 'Lead from CTA Label: Get Started',
                  })
                )
              }
              className=" bg-primaryBg text-white px-6 py-2 rounded-full hover:bg-primary700 font-redhatRegular tracking-wide"
            >
              Talk To A Designer
            </Button>
            <span className="text-secondarytext uppercase font-redhatMedium">
              OR
            </span>
            <div className="flex justify-center gap-1">
              <WsStaticImage
                src={'/images/module-kitchen/call.svg'}
                width={30}
                height={30}
                alt="callus"
              />
              <div className="">
                <span className="block text-secondarytext font-redhatRegular">
                  Call Us
                </span>
                <a
                  href="tel:+91-9314444747"
                  className="text-secondarytext text-base font-redhatMedium tracking-wide"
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
