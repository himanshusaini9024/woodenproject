import WsStaticImage from '@/components/common/WsStaticImage';
import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { useDispatch } from 'react-redux';

const steps = [
  {
    id: '01',
    title: 'Meet Your Designer',
    arrowicon: '/images/hotel-furniture/hiwArw.svg',
    desc: ' Bring your ideas, inspirations, and budget. Our expert designer will understand your needs and start shaping a plan that fits your lifestyle.',
    image: '/images/bulk-order/how-work1.jpg',
  },
  {
    id: '02',
    title: 'Finalize Your Design',
    arrowicon: '/images/hotel-furniture/hiwArw.svg',
    desc: 'Work one-on-one with your designer to refine the details. Get realistic 3D renders so you can visualize your space before it comes to life.',
    image: '/images/bulk-order/how-work2.jpg',
  },
  {
    id: '03',
    title: 'Bring It Home',
    arrowicon: '',
    desc: 'Relax while we handle the rest — from crafting to installation. Shop directly from your design with special offers, and watch your dream home come alive.',
    image: '/images/bulk-order/how-work3.jpg',
  },
];

const HowItWorks: React.FC = () => {
  // const toggleModal = (e: any) => {
  //     e.preventDefault();
  //     handleModal();
  // };
  const dispatch = useDispatch();
  return (
    <>
      <div className='py-5 md:py-10'>
        <div className="container-fluid ">
          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-5 md:mb-10">
            <h2 className="text-xl md:text-2xl font-redhatMedium tracking-wide text-secondarytext">
              How it Works
            </h2>
            <p className="text-secondarytext text-sm md:text-base mt-1 tracking-wide font-redhatRegular">
              Here’s How We Bring Your Dream Space to Life
            </p>
          </div>
          <div className="block whitespace-nowrap md:whitespace-normal overflow-auto md:overflow-hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="inline-block w-4/5 md:w-auto whitespace-normal align-top mr-3 md:mr-0"
              >
                <Image
                  src={step.image}
                  width={600}
                  height={500}
                  alt={`Woodenstreet ${step.id}`}
                />
                <div className="-mt-5 mb-3 bg-white mx-5 text-center shadow-md p-4 relative rounded-lg min-h-48">
                  {index !== steps.length - 1 && (
                    <Image
                      src={step.arrowicon}
                      width={100}
                      height={20}
                      alt="arrow icon"
                      className="block ml-auto max-w-20 md:max-w-max absolute top-10 md:top-16 -right-12 md:-right-14"
                    />
                  )}
                  <p className="-m-5 t-text-secondarytext bg-white p-2 w-12 h-12 mx-auto inline-block rounded-full tracking-wide font-redhatMedium text-xl absolute top-0 left-0 right-0 ">
                    {step.id}
                  </p>
                  <h3 className="text-base md:text-lg font-redhatMedium tracking-wide text-secondarytext mt-1 md:mt-4">
                    {step.title}
                  </h3>
                  <p className="border-b w-24 mx-auto my-2 md:my-4 block" />
                  <p className="text-sm font-redhatRegular tracking-wide text-secondary600 mt-2">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center gap-2 mt-5 md:mt-14 mb-5 md:mb-0">
            <div
              className="bg-primaryBg text-white text-sm md:text-base font-redhatMedium px-4 md:px-6 py-2 tracking-wide rounded-full hover:bg-primary700 transition-all cursor-pointer"
              onClick={() =>
                dispatch(
                  setConsultationModalState({
                    sourceId: 5,
                    notes: 'Lead from CTA Label: How it Works',
                    title:'Get Free Consultation'
                  })
                )
              }
            >
              Get Free Consultation
            </div>

            <span className="font-redhatMedium tracking-wide text-secondarytext text-sm">
              OR
            </span>

            <div className="flex items-center">
              <WsStaticImage
                src={'/images/module-kitchen/call.svg'}
                width={35}
                height={35}
                alt="callus"
              />
              <div className="font-redhatMedium text-sm md:text-base text-secondarytext">
                <span className="text-xs md:text-sm">Call Us</span>
                <Link
                  href="tel:+91-9314444747"
                  className="block leading-4 font-redhatMedium"
                >
                  +91-9314444747
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HowItWorks;
