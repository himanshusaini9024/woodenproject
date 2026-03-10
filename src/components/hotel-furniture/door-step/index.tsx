import React from 'react';

// Import Swiper core and required modules
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import WsStaticImage from '@/components/common/WsStaticImage';
const DoorStep = () => {
  return (
    <>
      {/* ===== this is slider as per figma in desk ====== */}
      <section className='doorStepStyleSection py-10 md:py-20'>
        <div className='container-fluid mx-auto'>
          <div className=''>
            <div className='mb-5'>
              <h2 className='font-pangrammedium md:font-pangramregular text-left text-font20 md:text-font28 tracking-wide text-secondarytext font-light'>Bringing Happiness To Your DoorStep</h2>
              <p className='font-pangramregular tracking-wide text-secondary600 mt-1 text-font13 md:text-font15'>
                We deliver your products safe and sound while being Free of
                Cost!
              </p>
              <span className='w-20 border border-primaryBg block mt-3'></span>
            </div>

            <div className={`door-slider `}>
              <Swiper
                spaceBetween={5}
                slidesPerView={1.1}
                grabCursor={true}
                navigation={true} // Enable navigation arrows
                modules={[Navigation]} // Use the Navigation module
                breakpoints={{
                  1366: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                  },
                }}
              >
                <SwiperSlide>
                  <div className=''>
                    <a className=''>
                      <div className=''>
                        <WsStaticImage
                          src={'/images/hotel-furniture/product1.jpg'}
                          width={400}
                          height={400}
                          alt="finishes-1"
                        />
                      </div>
                    </a>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className={`}`}>
                    <a className=''>
                      <div className=''>
                        <WsStaticImage
                          src={'/images/hotel-furniture/warehouse1.jpg'}
                          width={400}
                          height={400}
                          alt="finishes-1"
                        />
                      </div>
                    </a>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className=''>
                    <a className=''>
                      <div className=''>
                        <WsStaticImage
                          src={'/images/hotel-furniture/warehouse2.jpg'}
                          width={400}
                          height={400}
                          alt="finishes-1"
                        />
                      </div>
                    </a>
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DoorStep;
