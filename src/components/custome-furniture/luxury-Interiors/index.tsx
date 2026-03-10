import React from 'react';
import Link from 'next/link';
import Style from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const LuxuryInteriors = () => {
  return (
    <>
      <section className={Style['luxury-interiors-section']}>
        <div className="container-1240">
          <div className={Style['section-title']}>
            <h2>Custom Furniture for Your Luxury Interiors</h2>
            <p>Handcrafted Custom Products Made Just for You</p>
          </div>
          <div className={Style['luxury-interiors-details']}>
            <Link
              href="javascript:void(0)"
              className={Style['luxury-interiors-card']}
            >
              <div className={Style['card-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/luxury-interiors-img1.png'}
                  alt="custome furniture"
                  width={400}
                  height={280}
                />
              </div>
              <div className={Style['card-content']}>
                <h3>Jungle Lodge</h3>
              </div>
            </Link>
            <Link
              href="javascript:void(0)"
              className={Style['luxury-interiors-card']}
            >
              <div className={Style['card-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/luxury-interiors-img2.png'}
                  alt="custome furniture"
                  width={400}
                  height={280}
                />
              </div>
              <div className={Style['card-content']}>
                <h3>Jungle Lodge</h3>
              </div>
            </Link>
            <Link
              href="javascript:void(0)"
              className={Style['luxury-interiors-card']}
            >
              <div className={Style['card-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/luxury-interiors-img3.png'}
                  alt="custome furniture"
                  width={400}
                  height={280}
                />
              </div>
              <div className={Style['card-content']}>
                <h3>Jungle Lodge</h3>
              </div>
            </Link>
            <Link
              href="javascript:void(0)"
              className={Style['luxury-interiors-card']}
            >
              <div className={Style['card-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/luxury-interiors-img4.png'}
                  alt="custome furniture"
                  width={400}
                  height={280}
                />
              </div>
              <div className={Style['card-content']}>
                <h3>Jungle Lodge</h3>
              </div>
            </Link>
            <Link
              href="javascript:void(0)"
              className={Style['luxury-interiors-card']}
            >
              <div className={Style['card-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/luxury-interiors-img5.png'}
                  alt="custome furniture"
                  width={400}
                  height={280}
                />
              </div>
              <div className={Style['card-content']}>
                <h3>Jungle Lodge</h3>
              </div>
            </Link>
            <Link
              href="javascript:void(0)"
              className={Style['luxury-interiors-card']}
            >
              <div className={Style['card-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/luxury-interiors-img6.png'}
                  alt="custome furniture"
                  width={400}
                  height={280}
                />
              </div>
              <div className={Style['card-content']}>
                <h3>Jungle Lodge</h3>
              </div>
            </Link>
            <Link
              href="javascript:void(0)"
              className={Style['luxury-interiors-card']}
            >
              <div className={Style['card-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/luxury-interiors-img7.png'}
                  alt="custome furniture"
                  width={400}
                  height={280}
                />
              </div>
              <div className={Style['card-content']}>
                <h3>Jungle Lodge</h3>
              </div>
            </Link>
            <Link
              href="javascript:void(0)"
              className={Style['luxury-interiors-card']}
            >
              <div className={Style['card-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/luxury-interiors-img8.png'}
                  alt="custome furniture"
                  width={400}
                  height={280}
                />
              </div>
              <div className={Style['card-content']}>
                <h3>Jungle Lodge</h3>
              </div>
            </Link>
            <Link
              href="javascript:void(0)"
              className={Style['luxury-interiors-card']}
            >
              <div className={Style['card-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/luxury-interiors-img9.png'}
                  alt="custome furniture"
                  width={400}
                  height={280}
                />
              </div>
              <div className={Style['card-content']}>
                <h3>Jungle Lodge</h3>
              </div>
            </Link>
            <Link
              href="javascript:void(0)"
              className={Style['luxury-interiors-card']}
            >
              <div className={Style['card-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/luxury-interiors-img10.png'}
                  alt="custome furniture"
                  width={400}
                  height={280}
                />
              </div>
              <div className={Style['card-content']}>
                <h3>Jungle Lodge</h3>
              </div>
            </Link>
            <Link
              href="javascript:void(0)"
              className={Style['luxury-interiors-card']}
            >
              <div className={Style['card-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/luxury-interiors-img11.png'}
                  alt="custome furniture"
                  width={400}
                  height={280}
                />
              </div>
              <div className={Style['card-content']}>
                <h3>Jungle Lodge</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default LuxuryInteriors;
