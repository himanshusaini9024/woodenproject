import React from 'react';
import Style from './style.module.scss';
import Link from 'next/link';
import WsStaticImage from '@/components/common/WsStaticImage';
const Inquire = () => {
  return (
    <>
      <section className={Style['inquire-section']}>
        <div className="container-1240">
          <div className={Style['inquire-details']}>
            <h2>CREATE YOUR OWN PACK</h2>
            <p>
              Can’t find what you’re looking for? Customize your own bulk
              furniture package from thousands of individual designs! Contact
              our customer support team today!
            </p>
            <Link href="/" className={Style['inquiry-btn']}>
              Inquire Now
            </Link>
            <Link href="/" className={Style['inquiry-img-desk']}>
              <WsStaticImage
                src={'/images/furniture-packages/stripe.jpg'}
                width={1220}
                height={75}
                alt="Furniture Package"
              />
            </Link>
            <Link href="/" className={Style['inquiry-img-mobile']}>
              <WsStaticImage
                src={'/images/furniture-packages/stripe-mob.jpg'}
                width={500}
                height={75}
                alt="Furniture Package"
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Inquire;
