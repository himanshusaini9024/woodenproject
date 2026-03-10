import React from 'react';
import Style from './style.module.scss';
interface Props {
  handleModal: () => void;
}
const BannerMobile: React.FC<Props> = ({ handleModal }) => {
  return (
    <>
      <section className={Style['banner-section']}>
        <div className="container-1240">
          <div className={Style['banner-content']}>
            <h1>
              <span>Custom</span> Furniture Creations
            </h1>
            <span className={Style['banner-btn']} onClick={handleModal}>
              Customize Now
            </span>
          </div>
        </div>
      </section>
    </>
  );
};

export default BannerMobile;
