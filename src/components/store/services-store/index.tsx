import WsStaticImage from '@/components/common/WsStaticImage';
import dynamic from 'next/dynamic';
import React, { useState } from 'react';
import CustomLink from '@/components/CustomLink';
const RequestModal = dynamic(
  () => import('@/components/common/request-call/requestModal')
);

interface ServicesStoreProps {
  // data: React.ReactNode[];
}
const ServicesStore: React.FC<ServicesStoreProps> = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModal = (e?: any) => {
    e?.preventDefault();
    setIsModalOpen(!isModalOpen);
  };
  const servicesJson = {
    title: 'Services at Store',
    subtitle:
      'From ready-made to customized, every style furniture is present here',
    contactNo: '+91-9314444747',
    services: [
      {
        imgSrc: '/images/store/service-1.jpg',
        alt: 'service-store',
        title: 'Space Planning & Interior Designing',
      },
      {
        imgSrc: '/images/store/service-2.jpg',
        alt: 'service-store',
        title: 'Kitchen Design Planning',
      },
      {
        imgSrc: '/images/store/service-3.jpg',
        alt: 'service-store',
        title: 'Guide to different Fabrics & Wood Finish',
      },
      {
        imgSrc: '/images/store/service-4.jpg',
        alt: 'service-store',
        title: 'One-stop-shop for Home Furniture',
      },
    ],
  };

  return (
    <>
      {/* svcs-store */}
      <section className='bg-white py-8 md:py-16 border-t border-secondary200 md:border-none'>
        <div className="container-fluid">
          <div className='text-center'>
            <p className='text-xl md:text-2xl text-secondarytext font-redhatMedium tracking-wide'>{servicesJson.title}</p>
            <p className='text-secondary600 tracking-wide font-redhatRegular'>{servicesJson.subtitle}</p>
          </div>
          {/* <div className={styles['heading-mobile']}>
                <div className={styles['sub-title']}>
                  Experience Our Services
                </div>
                <p>See What Inspires You</p>
              </div> */}


          <div className='py-6 grid grid-cols-2 md:grid-cols-4 text-center gap-4'>
            {servicesJson.services.map((service, i) => (
              <div className='mb-2 md:mb-7 group' key={i}>
                <figure className='overflow-hidden mb-3 rounded-sm'>
                  <WsStaticImage
                    src={service.imgSrc}
                    quality={75}
                    height={210}
                    width={295}
                    alt={service.alt}
                    className='w-auto md:w-full h-auto md:h-80 scale-100 group-hover:scale-105 transition-all duration-200'
                  />
                </figure>
                <p className='text-secondarytext font-redhatMedium tracking-wide text-sm md:text-base md:px-20'>
                  {service.title}
                </p>
              </div>

            ))}
          </div>
          <div className='block md:flex justify-center items-center gap-2 md:gap-4 md:mt-4'>
            <CustomLink
              href={`tel:+91-9314444747`}
              className='btn-border w-full md:w-auto justify-center mb-3 md:mb-0'
            >
              {' '}
              <WsStaticImage
                src={'/images/store/phone-store.svg'}
                quality={75}
                height={24}
                width={24}
                alt="phone"
              />{' '}
              {servicesJson.contactNo}
            </CustomLink>
            <p
              className='btn-primary cursor-pointer w-full md:w-auto'
              onClick={handleModal}
            >
              Request a Call back
            </p>
          </div>
        </div>
      </section>
      {isModalOpen && <RequestModal onClose={handleModal} />}
    </>
  );
};

export default ServicesStore;
