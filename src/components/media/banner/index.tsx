import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';

import mediaStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const MediaModal = dynamic(() => import('./MediaModal'));
const ContactModal = dynamic(() => import('../contactModal'));
const Thankyou = dynamic(() => import('@/components/common/thankyou'));
const Breadcrumbs = dynamic(() => import('@/components/common/bread-crumb'));
interface Props {
  isMobile: boolean;
}
const breadcrumbs = [{ label: 'Media Section Wooden Street ', url: '/media' }];
const Banner: React.FC<Props> = ({ isMobile }) => {
  const [isOpen, setOpen] = useState(false);
  const [isThankOpen, setIsModalOpen] = useState(false);
  const handleModal = (e?: any) => {
    e?.preventDefault();
    setOpen(!isOpen);
  };
  const setThankVisibility = () => {
    setOpen(false);
    setIsModalOpen(!isThankOpen);
    !isThankOpen &&
      setTimeout(() => {
        setIsModalOpen(false);
      }, 3000);
  };
  return (
    <>
      <section className={`${mediaStyle['breadcrumb-section']}`}>
        <Breadcrumbs addHome data={{ breadcrumbs }} />
      </section>
      <section
        className={`${mediaStyle['media-banner']} ${mediaStyle['desktop-banner']}`}
      >
        <div className={mediaStyle['media-inquery-sticky-btn']}>
          <a className={mediaStyle['media-inquery-btn']} onClick={handleModal}>
            Media Inquiries
          </a>
        </div>

        <div className="container-1200">
          <div className={mediaStyle['heading']}>
            <h1>
              <WsStaticImage
                src={'/images/media/woodenstreet_text.png'}
                alt="Date"
                width={300}
                height={60}
              />
              in the News
            </h1>
            <p>See where we’ve been making the headlines</p>
          </div>
          <div className={mediaStyle['media-inquery-btn-main']}>
            <a
              className={mediaStyle['media-inquery-btn']}
              onClick={handleModal}
            >
              Media Inquiries
            </a>
          </div>
          <div className={mediaStyle['banner-list-main']}>
            <div className="wdRow wdg-3">
              <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-6">
                <div className={mediaStyle['video-card-1']}>
                  <div className={mediaStyle['video-card']}>
                    <Link
                      href="https://www.youtube.com/watch?v=IkdNYtSNpac&t=254s"
                      target="_blank"
                    >
                      <WsStaticImage
                        src="/images/media/video1.jpg?v=11"
                        alt=""
                        height={266}
                        width={582}
                        className='rounded-md'
                      />
                      <div className={mediaStyle['video-card-text']}>
                        <p>Top Quantity Furniture Store</p>
                        <span>27 July 2021</span>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-6">
                <div className={mediaStyle['video-card-1']}>
                  <div className={mediaStyle['video-card']}>
                    <Link
                      href="https://www.youtube.com/watch?v=O0l9-rHDEOc"
                      target="_blank"
                    >
                      <div className={mediaStyle['video-card']}>
                        <WsStaticImage
                          src="/images/media/video2.jpg?v=12"
                          alt="video2"
                          height={266.656}
                          width={539}
                          className='rounded-md'
                        />
                        <div className={mediaStyle['video-card-text']}>
                          <p>WoodenStreet Covered by CNBC Aawaz</p>
                          <span>9 November 2019</span>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Mobile */}

      <section
        className={`${mediaStyle['media-banner']} ${mediaStyle['mobile-banner']}`}
      >
        <div className="container-1200">
          <div className={mediaStyle['heading']}>
            <h2>
              {' '}
              <WsStaticImage
                src={'/images/media/woodenstreet_text.png'}
                alt="Date"
                width={300}
                height={60}
                className='mx-auto'
              />{' '}
            </h2>
            <h2> in the News</h2>
            <p>See where we’ve been making the headlines</p>
          </div>
          <div className={mediaStyle['media-inquery-btn-main']}>
            <a
              className={mediaStyle['media-inquery-btn']}
              onClick={handleModal}
            >
              Media Inquiries
            </a>
          </div>
        </div>
      </section>
      <div className={mediaStyle['media-video-main']}>
        <h2 className={mediaStyle['heading']}>Covered By</h2>
        <div className={mediaStyle['banner-video-mobile']}>
          <Link
            target="_blank"
            className={mediaStyle['video-card-1']}
            href="https://www.youtube.com/watch?v=IkdNYtSNpac&t=254s"
          >
            <div className={mediaStyle['video-card']}>
              <WsStaticImage
                src="/images/media/video1.jpg?v=11"
                alt=""
                height={146}
                width={582}
              />
            </div>
            <div className={mediaStyle['video-card-text']}>
              <p>Top Quantity Furniture Store</p>
              <span>27 July 2021</span>
            </div>
          </Link>
          <Link
            target="_blank"
            className={mediaStyle['video-card']}
            href="https://www.youtube.com/watch?v=O0l9-rHDEOc"
          >
            <div className={mediaStyle['video-card']}>
              <WsStaticImage
                src="/images/media/video2.jpg?v=12"
                alt=""
                height={146}
                width={539}
              />
            </div>

            <div className={mediaStyle['video-card-text']}>
              <p>WoodenStreet Covered by CNBC Aawaz</p>
              <span>
                9 November 2019
              </span>
            </div>
          </Link>
        </div>
      </div>
      {isMobile && (
        <ContactModal isVisible={isOpen} handleModal={handleModal} />
      )}
      {isOpen && !isMobile && (
        <MediaModal
          handleModal={handleModal}
          setThankVisibility={setThankVisibility}
        />
      )}
      {isThankOpen && (
        <Thankyou
          btn="Close"
          handleModal={setThankVisibility}
          mainClass="writeReviewmodal"
        />
      )}
    </>
  );
};

export default Banner;
