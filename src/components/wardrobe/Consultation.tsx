import React from 'react';
import WsStaticImage from '@/components/common/WsStaticImage';
import { Button } from '@/components/ui/button';
import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import { useDispatch } from 'react-redux';
interface Props {
  handleModal: () => void;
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
const Consultation: React.FC<Props> = ({ }) => {
  //  ------ full-view-design modal start -------

  const dispatch = useDispatch();
  //  ------ full-view-design modal end -------
  return (
    <>
      <section className='py-8 md:py-12'>
        <div className='container-fluid'>
          <h2 className='text-xl md:text-2xl text-secondarytext font-redhatMedium tracking-wide text-center'>Why Woodenstreet?</h2>
          <p className='text-sm md:text-font15 font-redhatRegular text-secondary600 tracking-wide text-center mt-1 '>
            Explore the Reasons for choosing us & make your purchase a
            confident one
          </p>

          <ul className='grid grid-cols-3 md:grid-cols-6 justify-center items-start gap-2 md:gap-1 md:px-28 my-10'>
            {consultationData.map((item, index) => (
              <li key={index} className='text-center'>
                <WsStaticImage
                  src={item.img}
                  width={500}
                  height={500}
                  alt={item.text}
                  className="w-12 h-12 md:w-20 md:h-20 mx-auto"
                />
                <p className='font-redhatMedium text-base md:text-lg tracking-wide text-secondarytext mt-2'>{item.text}
                  <span className='block text-secondary600 text-xs md:text-sm'>{item.subtext}</span>
                </p>
              </li>
            ))}
          </ul>
          {/* <div className='mx-auto'>
            <iframe
              width="560"
              height="315"
              className="lazy loaded mx-auto my-10 w-[390px] h-[220px] md:h-[330px] md:w-[590px] rounded-sm"
              src="https://www.youtube.com/embed/h1WT-MOk8Qk?si=yFf355G-KuIYQQSW&enablejsapi=1&origin=https://www.woodenstreet.com"
              title="Wardrobe Design: Modular Wardrobe Design Ideas for Bedroom || Wardrobe Design Sliding Door"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              data-gtm-yt-inspected-9560732_276="true"
              id="958876908"
              data-gtm-yt-inspected-9560732_515="true"
              data-gtm-yt-inspected-98="true"
            ></iframe>
          </div> */}
          <div className=''>
            {/* <span className='text-xl md:text-2xl font-redhatMedium text-secondarytext text-center block mt-2'>Ready to design your Wardrobe?</span> */}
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
