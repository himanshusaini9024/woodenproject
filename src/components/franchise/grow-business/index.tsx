import React from 'react';
import Style from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const GrowBusiness = () => {
  return (
    <>
      <div className={Style['banner-bottom']}>
        <div className="container-1250">
          <div className={Style['grow-business']}>
            <WsStaticImage
              src={'/images/franchise/banner-b.jpg'}
              alt="Close"
              width={124}
              height={116}
            />
            <div className={Style['details']}>
              <p className={Style['des']}>
                If you want to grow your business, WoodenStreet can really be
                your go-to platform. For me, they have helped my company grow to
                different cities and reach out to newer audiences.
              </p>
              <div className={Style['name']}>
                <span>Gourab Banik</span>
                <p>Ranchi, Jharkhand</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GrowBusiness;
