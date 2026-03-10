import React from 'react';
import careerStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Gallery = () => {
  return (
    <div className={careerStyle.mainWrapper}>
      <section className={careerStyle.careerGallerySection}>
        <div className={careerStyle.galleryDetails}>
          <div className={careerStyle.custContainer}>
            <div className={careerStyle.careerGalleryTitle}>
              <h2>Life at WoodenStreet</h2>
              <p>
                From working together to celebrating together, life at Wooden
                Street blooms to be challenging, creative, and collaborative!
              </p>
            </div>
            <div className="container-1200">
              <WsStaticImage
                src={'/images/about/career-gallery-img.png'}
                alt="Career Gallery"
                width={1240}
                height={544}
              />
            </div>
          </div>
        </div>
        <div className={careerStyle.careerGalleryBtm}>
          <div className={careerStyle.CustContainer}>
            <div className={careerStyle.careerGallerySlide}>
              <ul>
                <li>
                  <WsStaticImage
                    src={'/images/about/career-arrow1.svg'}
                    alt="Previous Arrow"
                    width={24}
                    height={24}
                  />
                </li>
                <li>PHOTO GALLERY</li>
                <li>
                  <WsStaticImage
                    src={'/images/about/caree-arrow2.svg'}
                    alt="Next Arrow"
                    width={24}
                    height={24}
                  />
                </li>
              </ul>
            </div>
            <div className={careerStyle.careerGalleryQuote}>
              <h2>
                “ More than anything, we want people to succeed, professionally
                and personally. ”
              </h2>
              <h6 className={careerStyle.careerGalleryPostWeb}>
                LOKENDRA RANAWAT, CHIEF EXECUTIVE OFFICER
              </h6>
              <h6 className={careerStyle.careerGalleryPostMobile}>
                LOKENDRA RANAWAT <span>CEO & Co-Founder</span>
              </h6>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
