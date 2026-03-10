import React from 'react';
import { Button } from '@/components/ui/button';
import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import { AppDispatch } from '@/store';
import { useDispatch } from 'react-redux';
import Image from 'next/image';

interface Props {
  handleModal: () => void;
}

const consultationKitchenData = [
  {
    img: 'data/ws-nextjs/kitchen-design/consultant-kitchen-1.jpg?v=1',
    alt: 'kitchen cabinet and hardware',
    title: 'Cabinets and Hardware',
    desc: 'Tail Units, Gas Units, Lofts, Bottle Pull-Outs, Wicker.',
  },
  {
    img: 'data/ws-nextjs/kitchen-design/consultant-kitchen-2.jpg?v=2',
    alt: 'kitchen sink and faucets',
    title: 'Sink and Faucets',
    desc: 'Single, Double Bowl Sinks & Faucets in various Designs',
  },
  {
    img: 'data/ws-nextjs/kitchen-design/consultant-kitchen-3.jpg?v=3',
    alt: 'kitchen appliances ',
    title: 'Appliances',
    desc: 'Hobs, Chimney, microwave ovens, and other appliances.',
  },
];
const ConsultationKitchen: React.FC<Props> = ({ }) => {
  const dispatch = useDispatch<AppDispatch>();
  const s3path = process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL;

  return (
    <>
      <div className='bg-lightgrayColor py-7 md:py-14'>
        <div className="container-fluid">
          <div className='text-center mb-5'>
            <span className='block text-lg md:text-2xl font-redhatMedium tracking-wide text-secondarytext'>
              Components For Perfect Modular Kitchen
            </span>
            <p className='text-secondary600 font-redhatRegular tracking-wide text-sm'>
              Get familiar with the components used in Modular kitchen designs
              and what major role they play
            </p>
          </div>
          <div className='block md:flex justify-between gap-4 whitespace-nowrap md:whitespace-normal overflow-auto md:overflow-hidden'>

            {consultationKitchenData.map((item, index) => (
              <div
                key={index}
                className='w-80 md:w-1/3 bg-white border group border-secondary200 shadow-md p-2 rounded-sm inline-block whitespace-normal mr-3 md:mr-0 mb-2'
              >
                <figure className='overflow-hidden rounded-sm mb-1'>
                  <Image
                    src={`${s3path}${item.img}`}
                    width={300}
                    height={100}
                    alt={item.alt}
                    loading='lazy'
                    className='w-full h-60 md:h-96 object-cover  rounded-sm scale-100 group-hover:scale-105 transition-all duration-300'
                  />
                </figure>

                <p className='text-base text-secondarytext font-redhatMedium tracking-wide'>{item.title}</p>
                <p className='text-sm text-secondary600 font-redhatRegular tracking-wide'>{item.desc}</p>

              </div>
            ))}
          </div>

          <div className='text-center mt-3 md:mt-6'>
            <Button
              onClick={() =>
                dispatch(
                  setConsultationModalState({
                    sourceId: 80,
                    notes: 'Lead from CTA Label: Get Started',
                  })
                )
              }
              className="mt-4 bg-primaryBg text-white px-6 py-2 rounded-full hover:bg-primary700 font-redhatRegular tracking-wide"
            >
              Talk To A Designer
            </Button>
          </div>
        </div>
      </div >
    </>
  );
};

export default ConsultationKitchen;
