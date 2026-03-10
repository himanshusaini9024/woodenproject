"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import WsHttpsImage from "../common/WsStaticImage/WsHttpsImage";

const images = [
    "/images/interior-new/gallery1.jpg",
    "/images/interior-new/gallery2.jpg",
    "/images/interior-new/gallery3.jpg",
    "/images/interior-new/gallery1.jpg",
    "/images/interior-new/gallery2.jpg",
    "/images/interior-new/gallery3.jpg",
];

export default function GallerySlider({title}: any) {
    return (
        <div className="w-full py-7 md:py-14 my-5">
            <div className="text-center mb-6">

                <div className='mb-8 text-center'>
                    <h2 className="text-xl md:text-2xl font-redhatMedium tracking-wide text-secondarytext">
                        Beautiful Spaces Await you {title ? `In ${title}` : ''}
                    </h2>
                    <p className="font-redhatRegular tracking-wide text-secondary700"> Discover how every corner can become a story of style and comfort</p>
                </div>


            </div>

            <Swiper
                modules={[Autoplay, FreeMode]}
                spaceBetween={20}
                slidesPerView={1.2}
                loop={true}
                freeMode={true}
                speed={2000} // controls scroll speed
                autoplay={{
                    delay: 0, // continuous, no delay
                    disableOnInteraction: false,
                }}
                breakpoints={{
                    1024: { slidesPerView: 1 },
                    1280: { slidesPerView: 3 },
                }}
            >
                {images.map((src, i) => (
                    <SwiperSlide key={i}>
                        <div className="overflow-hidden rounded-2xl shadow-sm">
                            <WsHttpsImage
                                src={src}
                                alt={`space-${i}`}
                                width={800}
                                height={400}
                                className="w-full h-fit transition-transform duration-500 aspect-square object-cover"
                            />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
