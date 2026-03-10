import React from 'react';
// Import Swiper core and required modules
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import StarRating from './StarRating';
import CustomerVideo from './CustomerVideo';

const CustomerReview = () => {

    return (
        <>
            <section className='customerReviewSection py-8 md:py-20 md:pb-8'>
                <div className='container-fluid mx-auto'>
                    <div className='md:flex justify-between mb-5'>
                        <div>
                            <h2 className='font-pangrammedium text-center md:text-left text-font20 md:text-font24 tracking-wide text-secondarytext'>Why They Love Us</h2>
                            <p className='font-pangramregular text-center md:text-left text-font13 md:text-font15 text-secondary600 tracking-wide mt-1'>Thoughtful designs. Exceptional service.</p>
                            <span className="w-20 mx-auto md:ml-0 border border-primaryBg block mt-3"></span>
                        </div>
                    </div>
                    <div
                        className='customer-review-slider'
                    >
                        <Swiper
                            spaceBetween={0}
                            slidesPerView={1}
                            grabCursor={true}
                            navigation={true} // Enable navigation arrows
                            modules={[Navigation]} // Use the Navigation module
                        >
                            <SwiperSlide>
                                <div className='block md:flex justify-between'>
                                    <div className='w-full md:w-2/4 md:-mr-32 z-10 my-0 md:my-8'>
                                        {/* <WsStaticImage
                                            src={'/images/hotel-furniture/cust-review-img.png'}
                                            width={700}
                                            height={500}
                                            alt="The Lotuc County"
                                            className='md:rounded-3xl ml-auto w-full h-auto'
                                        /> */}
                                        <CustomerVideo />
                                    </div>
                                    <div className='bg-[#4E678C] px-5 md:px-10 py-5 md:py-24 md:rounded-3xl w-full md:w-3/4 md:pl-48 md:mr-11'>
                                        <h2 className='font-pangrammedium text-white tracking-wide text-font20 md:text-font24 mb-3'>Saffron Stays Camelott by the Lake, Udaipur</h2>
                                        <q className='font-pangramregular text-white tracking-wide text-font13 md:text-sm md:w-3/4 mb-5 leading-5'>
                                            I was looking for furniture that would bring out the charm of my homestay—and Wooden Street truly delivered. From the bedroom to the patio, every piece fits perfectly. Great quality, beautiful designs, and a smooth shopping experience. Couldn’t have asked for more!
                                        </q>
                                        <span className='block w-20 border border-slate-400 my-8'></span>
                                        <div className='flex items-center gap-3 mb-3'>
                                            <h3 className='text-white font-pangramregular text-font15 md:text-font17 tracking-wide'>Rishabh Verdia</h3>
                                            <span className='text-white font-pangramregular text-font13 md:text-sm tracking-wide !font-light'>- CEO & Founder</span>
                                        </div>
                                        <StarRating />
                                    </div>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                    </div>
                </div>
            </section>
        </>
    );
};

export default CustomerReview;