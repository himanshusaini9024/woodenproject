import React, { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import Style from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const RequestModal = dynamic(
  () => import('@/components/common/request-call/requestModal')
);
const ProjectLogo = () => {
  const [isModalOpen, setToggle] = useState(false);
  const handleModal = (e?: any) => {
    e?.preventDefault();
    setToggle(!isModalOpen);
  };
  return (
    <>
      <section className={Style['project-logo-section']}>
        <div className={Style['project-logo-details']}>
          <div className={Style['project-logo-right']}>
            <Link href="javascript:void(0)">
              <div className={Style['right-img']}>
                <WsStaticImage
                  src={'/images/custome-furniture/project-logo-right-img.jpg'}
                  alt="Picture of the author"
                  width={636}
                  height={570}
                />
                <div className={Style['overlay']}>
                  <div className={Style['overlay-text']}>
                    <h3>As Featured On</h3>
                    <span>View All</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
          <div className={Style['project-logo-left']}>
            <div className={Style['logo-card']}>
              <ul>
                <li>
                  <Link href="javascript:void(0)">
                    <WsStaticImage
                      src={'/images/custome-furniture/project-logo-1.svg'}
                      alt="Picture of the author"
                      width={110}
                      height={90}
                    />
                  </Link>
                </li>
                <li>
                  <Link href="javascript:void(0)">
                    <WsStaticImage
                      src={'/images/custome-furniture/project-logo-2.svg'}
                      alt="Picture of the author"
                      width={110}
                      height={90}
                    />
                  </Link>
                </li>
                <li>
                  <Link href="javascript:void(0)">
                    <WsStaticImage
                      src={'/images/custome-furniture/project-logo-3.svg'}
                      alt="Picture of the author"
                      width={110}
                      height={90}
                    />
                  </Link>
                </li>
                <li>
                  <Link href="javascript:void(0)">
                    <WsStaticImage
                      src={'/images/custome-furniture/project-logo-4.svg'}
                      alt="Picture of the author"
                      width={110}
                      height={90}
                    />
                  </Link>
                </li>
                <li>
                  <Link href="javascript:void(0)">
                    <WsStaticImage
                      src={'/images/custome-furniture/project-logo-5.svg'}
                      alt="Picture of the author"
                      width={110}
                      height={90}
                    />
                  </Link>
                </li>
                <li>
                  <Link href="javascript:void(0)">
                    <WsStaticImage
                      src={'/images/custome-furniture/project-logo-6.svg'}
                      alt="Picture of the author"
                      width={110}
                      height={90}
                    />
                  </Link>
                </li>
                <li>
                  <Link href="javascript:void(0)">
                    <WsStaticImage
                      src={'/images/custome-furniture/project-logo-7.svg'}
                      alt="Picture of the author"
                      width={110}
                      height={90}
                    />
                  </Link>
                </li>
                <li>
                  <Link href="javascript:void(0)">
                    <WsStaticImage
                      src={'/images/custome-furniture/project-logo-8.svg'}
                      alt="Picture of the author"
                      width={110}
                      height={90}
                    />
                  </Link>
                </li>
              </ul>
            </div>
            <div className={Style['contact-btm']}>
              <Link
                href="javascript:void(0)"
                className={Style['request-btn']}
                onClick={handleModal}
              >
                request a callback
              </Link>
              <span>or</span>
              <Link
                href={'https://wa.me/919314444747'}
                className={Style['whatsapp-cont']}
                target="_blank"
              >
                <div className={Style['whatsapp-icon']}>
                  <WsStaticImage
                    src={'/images/custome-furniture/whatsapp.svg'}
                    alt="Picture of the author"
                    width={30}
                    height={30}
                  />
                </div>
                <div className={Style['number']}>
                  <p>Chat with us </p>
                  <h3>+91-9314444747</h3>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
      {isModalOpen && <RequestModal onClose={handleModal} />}
    </>
  );
};

export default ProjectLogo;
