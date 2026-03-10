import React, { useState } from 'react';
import styles from './style.module.scss';
import dynamic from 'next/dynamic';
import WsStaticImage from '@/components/common/WsStaticImage';
import Image from 'next/image';
const WsModal = dynamic(() => import('@/components/common/WsModal'));

interface StoreTourProps {
  data: any;
}
const StoreTour: React.FC<StoreTourProps> = ({ data }) => {
  const [isModalOpen, setIsModalOpen2] = useState(false);
  const videoId = data?.description?.video_key;

  const getYouTubeThumbnailUrl = (videoId: string): string => {
    return `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
  };

  const handleOpenModal = () => {
    setIsModalOpen2(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen2(false);
  };
  return (
    <>
      {videoId && (
        <>
          {/* svcs-store */}
          <section className={`${styles['store-tour-section']} mt-5`}>
            <div className={styles['store-tour-inner']}>
              <div className="container-1250">
                <div className={styles['store-tour-content']}>
                  <div className="wdRow">
                    <div className="wdCol-lg-6 wdCol-md-6 wdCol-12">
                      <div className={styles['store-tour-heading']}>
                        {/* <h2>Wooden Street Store Tour Kalyan Nagar, Bangalore</h2> */}
                        <div className={styles['store-tour-title']}>
                          Wooden Street Store Tour{' '}
                          {data?.description?.title?.replace(
                            'Furniture Store in',
                            ''
                          )}
                        </div>
                        <p>
                          Designs and service you can trust – just ask our
                          customers.
                        </p>
                      </div>
                    </div>
                    <div className="wdCol-lg-6 wdCol-md-6 wdCol-12">
                      <span
                        className={styles['store-tour-img']}
                        onClick={handleOpenModal}
                      >
                        <div className={styles['cust-video-img']}>
                          <Image
                            src={getYouTubeThumbnailUrl(videoId?.split(',')[0])}
                            className={styles['store-video-img']}
                            quality={75}
                            height={277}
                            width={500}
                            alt="Store Tour"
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
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <WsModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            mainClass={'see-store-modal'}
            title="Wooden Street Store Tour"
          >
            <iframe
              className="customer-video see-store-video "
              src={`https://www.youtube.com/embed/${videoId?.split(',')[0]}?si=3fh1SgOPX3ke-6PC`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            ></iframe>
          </WsModal>
        </>
      )}
    </>
  );
};

export default StoreTour;
