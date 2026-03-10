import React from 'react';
import Link from 'next/link';
import Style from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const ManufactureMobile = () => {
  return (
    <>
      <section className={Style['manufacture-section']}>
        <div className="container-1240">
          <div className={Style['section-title']}>
            <h2>Range of Custom Made “ Furniture”</h2>
            <p>
              Our dedicated team ensures that all our products are cutting edge
              and top of the line.
            </p>
          </div>
          <div className={Style['manufacure-details']}>
            <Link
              href="javascript:void(0)"
              className={Style['manufacure-card-one']}
            >
              <div className={Style['top-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/manufacture-img3.png'}
                  alt="custome furniture"
                  width={340}
                  height={286}
                />
                <div className={Style['overlay']}>
                  <WsStaticImage
                    src={'/images/custome-furniture/Zoom-in-icon.svg'}
                    alt="custome furniture"
                    width={36}
                    height={36}
                  />
                </div>
              </div>
            </Link>
            <Link
              href="javascript:void(0)"
              className={Style['manufacure-card-two']}
            >
              <div className={Style['top-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/manufacture-img1.png'}
                  alt="custome furniture"
                  width={165}
                  height={135}
                />

                <div className={Style['overlay']}>
                  <WsStaticImage
                    src={'/images/custome-furniture/Zoom-in-icon.svg'}
                    alt="custome furniture"
                    width={36}
                    height={36}
                  />
                </div>
              </div>
              <div className={Style['btm-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/manufacture-img2.png'}
                  alt="custome furniture"
                  width={165}
                  height={135}
                />
                <div className={Style['overlay']}>
                  <WsStaticImage
                    src={'/images/custome-furniture/Zoom-in-icon.svg'}
                    alt="custome furniture"
                    width={36}
                    height={36}
                  />
                </div>
              </div>
            </Link>

            <Link
              href="javascript:void(0)"
              className={Style['manufacure-card-three']}
            >
              <div className={Style['top-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/manufacture-img4.png'}
                  alt="custome furniture"
                  width={165}
                  height={135}
                />
                <div className={Style['overlay']}>
                  <WsStaticImage
                    src={'/images/custome-furniture/Zoom-in-icon.svg'}
                    alt="custome furniture"
                    width={36}
                    height={36}
                  />
                </div>
              </div>
              <div className={Style['btm-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/manufacture-img5.png'}
                  alt="custome furniture"
                  width={165}
                  height={135}
                />
                <div className={Style['overlay']}>
                  <WsStaticImage
                    src={'/images/custome-furniture/Zoom-in-icon.svg'}
                    alt="custome furniture"
                    width={36}
                    height={36}
                  />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ManufactureMobile;
