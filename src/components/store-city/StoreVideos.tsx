import React, { useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
const WsModal = dynamic(() => import('@/components/common/WsModal'));

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
import { PlayCircle } from 'lucide-react';

interface SeeInspiresProps {
  videos?: any[];
  // data: React.ReactNode[];
}
const SeeInspires: React.FC<SeeInspiresProps> = ({ videos }) => {
  const flattenedEvents = videos?.flatMap((event) => {
    const videoIds = event.videoId.split(',');
    return videoIds.map((id: any) => ({
      ...event,
      videoId: id.trim(), // trim to remove spaces, if any
    }));
  });
  const inspirationJson = {
    title: 'See What Inspires You',
    subtitle: 'Join Our In-depth Store Experience',
    events: flattenedEvents ?? [],
  };
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [video, setVideo] = useState('');

  const handleOpenModal = (video: any) => {
    setVideo(video);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setVideo('');
  };

  const getYouTubeThumbnailUrl = (videoId: string): string => {
    return `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`;
  };

  return (
    <>
      {/* svcs-store */}
      <section className='bg-white py-6 md:py-14 border-t border-secondary200'>
        <div className="container-fluid">
          <div className='text-center mb-5 md:mb-8'>
            <p className='text-secondarytext text-xl md:text-2xl font-redhatMedium tracking-wide'>
              {inspirationJson.title}
            </p>
            <p className='text-secondary600 text-sm font-redhatRegular tracking-wide'>{inspirationJson.subtitle}</p>
          </div>
          <Swiper
            slidesPerView={1.3}
            spaceBetween={10}
            navigation={true}
            loop={true}
            breakpoints={{
              768: {
                slidesPerView: 3,
                spaceBetween: 18,
              },
            }}
            modules={[Navigation]}
            className="mySwiper"
          >
            {inspirationJson.events.map((event, i) => (
              <SwiperSlide key={i}>
                <div
                  className='group'
                  onClick={(e) => {
                    e.preventDefault(),
                      handleOpenModal(
                        `https://www.youtube.com/embed/${event.videoId}`
                      );
                  }}
                >
                  <div className='relative cursor-pointer'>
                    <Image
                      className='w-full h-44  md:h-64 object-cover mb-2 rounded-md'
                      src={getYouTubeThumbnailUrl(event.videoId)}
                      quality={100}
                      height={290}
                      width={514}
                      alt={`WoodenStreet ${event.title}`}
                    />
                    <span className='absolute left-0 right-0 top-[44%] text-center'>
                      <PlayCircle className='text-primaryBg w-12 h-12 mx-auto' />
                    </span>
                  </div>
                  <p className='text-secondarytext group-hover:text-primaryBg font-redhatMedium text-sm md:text-base transition-all tracking-wide'>{event.title}</p>
                </div>
              </SwiperSlide>
            ))}

          </Swiper>
        </div>
      </section>
      <WsModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        mainClass={'see-store-modal'}
        title="Example Modal"
      >
        <iframe
          className="customer-video see-store-video "
          src={video}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        ></iframe>
      </WsModal>
    </>
  );
};

export default SeeInspires;
