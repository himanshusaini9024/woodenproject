import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';

import { showLoginModal } from '@/store/features/loginSlice';
import WsStaticImage from '@/components/common/WsStaticImage';
import Ratings from '@/components/common/Ratings';
import BreadCrumb from '@/components/common/bread-crumb';

const WsModal = dynamic(() => import('@/components/common/WsModal'));
const WriteReview = dynamic(
  () => import('@/components/product-detail/reviews/WriteReview')
);

const CustStoryBanner: React.FC<any> = ({ mainData }) => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const playerRef = useRef<any>(null);

  const handleModal = () => {
    if (localStorage.customerDetails || isModalOpen) {
      setIsModalOpen(!isModalOpen);
    } else dispatch(showLoginModal());
  };

  const handlePlayVideo = () => {
    setIsVideoPlaying(true);
  };

  const handlePauseVideo = () => {
    if (playerRef.current) {
      playerRef.current.contentWindow.postMessage(
        '{"event":"command","func":"pauseVideo","args":""}',
        '*'
      );
      setIsVideoPlaying(false);
    }
  };

  // load YouTube API for postMessage controls
  useEffect(() => {
    if (isVideoPlaying) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(tag);
    }
  }, [isVideoPlaying]);

  return (
    <>
      <BreadCrumb isSetPath />
      <section className={styles['cust-banner-section']}>
        <div className="container-1100">
          <div className={styles['cust-banner-inner']}>
            <div className="wdRow">
              {/* Text Section */}
              <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-12">
                <div className={styles['cust-banner-content']}>
                  <h3>{mainData?.h3}</h3>
                  <h2>{mainData?.h2}</h2>
                  <div className={styles['rating-div']}>
                    <Ratings star={mainData?.avgStar} />
                    <span className="text-secondary600 text-sm font-pangramregular ml-2 font-normal">
                      {mainData?.totalCount}
                    </span>
                  </div>

                  <button
                    onClick={handleModal}
                    className="btn-primary rounded-full px-5 py-2"
                  >
                    Write A Review
                  </button>
                </div>
              </div>

              {/* Video Section */}
              <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-12">
                <div
                  className={`${styles['cust-video-card']} relative`}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                >
                  {!isVideoPlaying ? (
                    <div className={styles['cust-video']}>
                      <WsStaticImage
                        className={styles['cust-video-img']}
                        src="/images/customer/customer-video.jpg"
                        quality={75}
                        height={290}
                        width={514}
                        alt="customer video thumbnail"
                      />
                      <span
                        className={styles['cust-video-play']}
                        onClick={handlePlayVideo}
                      >
                        <WsStaticImage
                          src="/images/customer/play-icon.svg"
                          quality={75}
                          height={31}
                          width={37}
                          alt="play video"
                        />
                      </span>
                    </div>
                  ) : (
                    <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg">
                      <iframe
                        ref={playerRef}
                        className="absolute top-0 left-0 w-full h-full"
                        src={`https://www.youtube.com/embed/kmklSOjqjMs?autoplay=1&controls=0&modestbranding=1&rel=0&showinfo=0&enablejsapi=1`}
                        title="Customer Story Video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      ></iframe>

                      {/* Pause Button on Hover */}
                      {isHovering && (
                        <button
                          onClick={handlePauseVideo}
                          className="absolute top-2 right-2 bg-black/60 text-white px-3 py-1 rounded-full text-sm transition-opacity hover:bg-black/80"
                        >
                          ❚❚ Pause
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Write Review Modal */}
      <WsModal
        isOpen={isModalOpen}
        onClose={handleModal}
        mainClass="write-review-modal"
        size="small"
      >
        <WriteReview />
      </WsModal>
    </>
  );
};

export default CustStoryBanner;
