import React from 'react';
import Style from './style.module.scss';
import dynamic from 'next/dynamic';
import WsStaticImage from '@/components/common/WsStaticImage';
const BreadCrumbs = dynamic(() => import('@/components/common/bread-crumb'));

const Banner = () => {
  return (
    <>
      <BreadCrumbs isSetPath />
      <section className={Style['banner']}>
        {/* <div className="container-1240 px-sm-0"><div className={Style['banner-breadcump']}><ul><li><Link href="#" className={Style['breadcump-list']}>Home
                </Link></li><li> Furniture Package </li></ul></div></div> */}
        <div className={Style['banner-img-desk']}>
          <WsStaticImage
            src={'/images/furniture-packages/banner-img.jpg'}
            width={1220}
            height={455}
            alt="Furniture Package"
          />
        </div>
        <div className={Style['banner-img-mobile']}>
          <WsStaticImage
            src={'/images/furniture-packages/banner-mob.jpg'}
            width={1220}
            height={455}
            alt="Furniture Package"
          />
        </div>
      </section>
    </>
  );
};

export default Banner;
