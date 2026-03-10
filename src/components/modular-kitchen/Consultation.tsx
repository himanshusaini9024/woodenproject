import React from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { Button } from '@/components/ui/button';
import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import Image from 'next/image';
interface Props {
  handleModal: () => void;
  data: any;
}
const consultationData = [
  {
    img: '/images/module-kitchen/customer.svg',
    text: '20 Lakh+',
    subtext: 'Happy Customers',
  },
  {
    img: '/images/module-kitchen/warranty.svg',
    text: '10 Years',
    subtext: 'Warranty*',
  },
  {
    img: '/images/module-kitchen/facility.svg',
    text: '15 Lakh Sq. Ft.',
    subtext: 'Manufacturing Facility',
  },
  {
    img: '/images/module-kitchen/truck.svg',
    text: '45 Days*',
    subtext: 'Delivery & Installation',
  },

  {
    img: '/images/module-kitchen/design.svg',
    text: '300+',
    subtext: 'Design Experts',
  },
  {
    img: '/images/module-kitchen/scale.svg',
    text: 'Customize',
    subtext: 'Designs for Your Space',
  },
];
const Consultation: React.FC<Props> = ({ data }) => {
  //  ------ full-view-design modal start -------
  const dispatch = useDispatch<AppDispatch>();

  //  ------ full-view-design modal end -------
  return (
    <>
      <section className='py-8 md:py-14 border-b border-secondary200 mb-12'>
        <div className="container-fluid">
          <p className='text-xl md:text-2xl text-secondarytext font-redhatMedium tracking-wide text-center'>{`Why Choose ${data?.description?.title} at WoodenStreet?`}</p>
          <p className='text-sm md:text-font15 font-redhatRegular text-secondary600 tracking-wide text-center mt-1 '>
            Get an amazing range of modular kitchens having great styles and
            affordable offerings
          </p>

          <ul className='grid grid-cols-3 md:grid-cols-6 justify-center items-start gap-2 md:gap-1 md:px-28 my-10'>
            {consultationData.map((item, index) => (
              <li key={index} className='text-center'>
                <Image
                  src={item.img}
                  width={500}
                  height={500}
                  alt={item.text}
                  loading='lazy'
                  className="w-12 h-12 md:w-20 md:h-20 mx-auto"
                />
                <p className='font-redhatMedium text-base md:text-lg tracking-wide text-secondarytext mt-2'>{item.text}
                  <span className='block text-secondary600 text-xs md:text-sm'>{item.subtext}</span>
                </p>
              </li>
            ))}
          </ul>
          <div className='mx-auto block'>
            {/* <video
                loop
                controls
                width="100%"
                height="100%"
                poster={'/images/module-kitchen/video-img.png'}
              >
                <source
                  type="video/mp4"
                  src="https://endtest-videos.s3-us-west-2.amazonaws.com/documentation/endtest_data_driven_testing_csv.mp4"
                />
              </video> */}

            {/* <iframe
              className="lazy loaded mx-auto my-10 w-[390px] h-[220px] md:h-[330px] md:w-[590px] rounded-sm"
              width="590"
              height="330"
              src="https://www.youtube.com/embed/potnI5nescc"
              data-src="https://www.youtube.com/embed/potnI5nescc"
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              data-was-processed="true"
            ></iframe> */}
          </div>
          <div className=''>
            {/* <span className='text-xl md:text-2xl font-redhatMedium text-secondarytext text-center block mt-2'>Ready to design your Kitchen?</span> */}
            <Button
              onClick={() =>
                dispatch(
                  setConsultationModalState({
                    sourceId: 80,
                    notes: 'Lead from CTA Label: Get Started',
                  })
                )
              }
              className="mt-4 bg-primaryBg  mx-auto text-white px-8 py-2 h-auto rounded-full block hover:bg-primary700 font-redhatMedium text-base tracking-wide"
            >
              Talk To A Designer
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Consultation;
