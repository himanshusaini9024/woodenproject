import React from 'react';
import Style from './style.module.scss';
interface Props {
  handleModal: () => void;
  // handleModal: () => void;
}
const Banner: React.FC<Props> = ({ handleModal }) => {
  const toggleModal = (e: any) => {
    e.preventDefault();
    handleModal();
  };
  return (
    <>
      <section className={Style['banner-section']}>
        <div className="container-1240">
          <div className={Style['banner-details']}>
            <div className="wdRow">
              <div className={`wdCol-xl-7 wdCol-lg-6 wdCol-md-5`}></div>
              <div className={`wdCol-xl-5 wdCol-lg-6 wdCol-md-7`}>
                <div className={Style['banner-content']}>
                  <h1>
                    <span>Custom</span> Furniture Creations
                  </h1>
                  <p>
                    Share your Design Idea & Our Expert will Get Back With The
                    Best Possible Custom Made Furniture Suggestions Online
                  </p>
                  <span className={Style['banner-btn']} onClick={toggleModal}>
                    Customize Now
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Banner;
