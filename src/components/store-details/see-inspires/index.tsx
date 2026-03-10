import React, { useState } from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import dynamic from 'next/dynamic';
const WsModal = dynamic(() => import('@/components/common/WsModal'));

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
import WsStaticImage from '@/components/common/WsStaticImage';

interface SeeInspiresProps {
  // data: React.ReactNode[];
}
const SeeInspires: React.FC<SeeInspiresProps> = () => {
  // modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const [isModalOpen2, setIsModalOpen2] = useState(false);

  const handleOpenModal2 = () => {
    setIsModalOpen2(true);
  };

  const handleCloseModal2 = () => {
    setIsModalOpen2(false);
  };

  // modal

  return (
    <>
      {/* svcs-store */}
      <section className={styles['see-insp-section']}>
        <div className={styles['see-insp-inner']}>
          <div className="container-fluid">
            <div className="wdRow">
              <div className="wdCol-12">
                <div className={styles['heading']}>
                  <h2>See What Inspires You</h2>
                  <p>Join Our In-depth Store Experience</p>
                </div>
              </div>
            </div>
            <div className={styles['see-insp-content']}>
              <div className="see-insp-slider">
                <Swiper
                  slidesPerView={1.3}
                  spaceBetween={10}
                  navigation={true}
                  breakpoints={{
                    768: {
                      slidesPerView: 3,
                      spaceBetween: 15,
                    },
                  }}
                  modules={[Navigation]}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <Link
                      href={''}
                      className={styles['cust-video']}
                      onClick={handleOpenModal}
                    >
                      <div className={styles['cust-video-img']}>
                        <WsStaticImage
                          className={styles['cust-video-img']}
                          src={'/images/store/mqdefault.jpg'}
                          quality={75}
                          height={290}
                          width={514}
                          alt="furniture"
                        />
                        <span className={styles['cust-video-play']}>
                          <WsStaticImage
                            src={'/images/store/Vector-play.svg'}
                            quality={75}
                            height={20}
                            width={20}
                            alt="furniture"
                          />
                        </span>
                      </div>
                      <p>Furniture Store in Whitefield Bangalore</p>
                    </Link>
                  </SwiperSlide>
                  <SwiperSlide>
                    <Link
                      href={''}
                      className={styles['cust-video']}
                      onClick={handleOpenModal2}
                    >
                      <div className={styles['cust-video-img']}>
                        <WsStaticImage
                          className={styles['cust-video-img']}
                          src={'/images/store/mqdefault2.jpg'}
                          quality={75}
                          height={290}
                          width={514}
                          alt="furniture"
                        />
                        <span className={styles['cust-video-play']}>
                          <WsStaticImage
                            src={'/images/store/Vector-play.svg'}
                            quality={75}
                            height={20}
                            width={20}
                            alt="furniture"
                          />
                        </span>
                      </div>
                      <p>Furniture Store in HSR Layout Bangalore</p>
                    </Link>
                  </SwiperSlide>
                  <SwiperSlide>
                    <a className={styles['cust-video']}>
                      <div className={styles['cust-video-img']}>
                        <WsStaticImage
                          className={styles['cust-video-img']}
                          src={'/images/store/mqdefault3.jpg'}
                          quality={75}
                          height={290}
                          width={514}
                          alt="furniture"
                        />
                        <span className={styles['cust-video-play']}>
                          <WsStaticImage
                            src={'/images/store/Vector-play.svg'}
                            quality={75}
                            height={20}
                            width={20}
                            alt="furniture"
                          />
                        </span>
                      </div>
                      <p>Furniture Store in JP Nagar Bangalore</p>
                    </a>
                  </SwiperSlide>
                  <SwiperSlide>
                    <a className={styles['cust-video']}>
                      <div className={styles['cust-video-img']}>
                        <WsStaticImage
                          className={styles['cust-video-img']}
                          src={'/images/store/mqdefault4.jpg'}
                          quality={75}
                          height={290}
                          width={514}
                          alt="furniture"
                        />
                        <span className={styles['cust-video-play']}>
                          <WsStaticImage
                            src={'/images/store/Vector-play.svg'}
                            quality={75}
                            height={20}
                            width={20}
                            alt="furniture"
                          />
                        </span>
                      </div>
                      <p>Furniture Store in Sadashiv Nagar Bangalore</p>
                    </a>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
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
          src="https://www.youtube.com/embed/GiMmUmYOjGA?si=I4tFeSdfjA7q6TVT"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        ></iframe>
      </WsModal>
      <WsModal
        isOpen={isModalOpen2}
        onClose={handleCloseModal2}
        mainClass={'see-store-modal'}
        title="Example Modal"
      >
        <iframe
          className="customer-video see-store-video "
          src="https://www.youtube.com/embed/ofyooK417ow?si=p_WwwnzV5AjaeeQD"
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        ></iframe>
      </WsModal>
    </>
  );
};

export default SeeInspires;
