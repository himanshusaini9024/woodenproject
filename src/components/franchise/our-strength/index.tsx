import React from 'react';
import Style from './style.module.scss';
import Link from 'next/link';
import Image from 'next/image';

interface Props {
  handleModal: () => void;
  // data: React.ReactNode[];
}
const OurStrength: React.FC<Props> = ({ handleModal }) => {
  const scrollToTop = (e: any) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };
  return (
    <>
      <section className={Style['strength-section']}>
        <div className="container-1200">
          <div className={Style['heading']}>
            <h2>Our Strength: R&D</h2>
            <p>
              <span>10,000</span> visitors per month in our stores and Stores
              are located at premium locations, which drive visibility and Brand
              recognition
            </p>
          </div>
        </div>

        {/* Strength */}
        <div className={`container-1200 px-sm-0`}>
          <div
            className={`${Style['strength-main']} ${Style['logistic-common']}`}
          >
            <div className={Style['logisctic-card']}>
              <div className={Style['logisctic-flex']}>
                <div className={Style['logisctic-item']}>
                  <div className={Style['img-main']}>
                    <Image
                      src={'/images/franchise/strength/1.png'}
                      alt="Layout"
                      width={285}
                      height={271}
                    />
                  </div>
                </div>

                <div className={Style['logisctic-item']}>
                  <div className={Style['img-main']}>
                    <Image
                      src={'/images/franchise/strength/2.png'}
                      alt="Layout"
                      width={285}
                      height={271}
                    />
                  </div>
                </div>
                <div className={Style['logisctic-item']}>
                  <div className={Style['img-main']}>
                    <Image
                      src={'/images/franchise/strength/3.png'}
                      alt="Layout"
                      width={285}
                      height={271}
                    />
                  </div>
                </div>
                <div className={Style['logisctic-item']}>
                  <div className={Style['img-main']}>
                    <Image
                      src={'/images/franchise/strength/4.png'}
                      alt="Layout"
                      width={285}
                      height={271}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Logistic */}
        <div className={`container-1200 px-sm-0`}>
          <div
            className={`${Style['logisctic-main']} ${Style['logistic-common']}`}
          >
            <div className="wdRow wdg-3 aligns-items-center">
              <div className="wdCol-xl-5 wdCol-lg-4 wdCol-md-12 col-12">
                <div className={Style['logisctic-content']}>
                  <h3>Logistics and Warehousing</h3>
                  <p>
                    WMS system across all Warehouses, GPS enables End mile
                    delivery, basis Route planning model Fully digital
                    scheduling for all repairs, Lowest Return ratio in the
                    Industry 1%, Increased customer satisfaction
                  </p>
                  <span className={Style.strength}>
                    30+ Distribution Center
                  </span>
                  <span className={Style.strength}>150 Vehicle</span>
                </div>
              </div>
              <div className="wdCol-xl-7 wdCol-lg-8 wdCol-md-12 col-12">
                <div className={Style['logisctic-card']}>
                  <div
                    className={`${Style['logisctic-flex']} ${Style['warehousing-flex']}`}
                  >
                    <div className={Style['logisctic-item']}>
                      <div className={Style['img-main']}>
                        <Image
                          src={'/images/franchise/strength/5.jpg'}
                          alt="Layout"
                          width={285}
                          height={271}
                        />
                      </div>
                    </div>
                    <div className={Style['logisctic-item']}>
                      <div className={Style['img-main']}>
                        <Image
                          src={'/images/franchise/strength/6.jpg'}
                          alt="Layout"
                          width={285}
                          height={271}
                        />
                      </div>
                    </div>
                    <div className={Style['logisctic-item']}>
                      <div className={Style['img-main']}>
                        <Image
                          src={'/images/franchise/strength/7.jpg'}
                          alt="Layout"
                          width={285}
                          height={271}
                        />
                      </div>
                    </div>
                    <div className={Style['logisctic-item']}>
                      <div className={Style['img-main']}>
                        <Image
                          src={'/images/franchise/strength/8.jpg'}
                          alt="Layout"
                          width={285}
                          height={271}
                        />
                      </div>
                    </div>
                    <div className={Style['logisctic-item']}>
                      <div className={Style['img-main']}>
                        <Image
                          src={'/images/franchise/strength/9.jpg'}
                          alt="Layout"
                          width={285}
                          height={271}
                        />
                      </div>
                    </div>
                    <div className={Style['logisctic-item']}>
                      <div className={Style['img-main']}>
                        <Image
                          src={'/images/franchise/strength/10.jpg'}
                          alt="Layout"
                          width={285}
                          height={271}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile register */}
          <div className={Style['Register-main']}>
            <Link
              href={`${process.env.NEXT_PUBLIC_BASE_URL}/register`}
              className={`${Style['join-btn']} btn-primary`}
              onClick={handleModal}
            >
              Register Now
            </Link>
            <p>OR</p>
            <span>Email us</span>
            <Link
              href="mailto:franchise@woodenstreet.com"
              className={Style['mail']}
            >
              franchise@woodenstreet.com
            </Link>
          </div>
        </div>
        <div className={Style['button-main']}>
          <Link
            href={`${process.env.NEXT_PUBLIC_BASE_URL}/register`}
            onClick={scrollToTop}
            className={`${Style['join-btn']} btn-primary`}
          >
            Register Now
          </Link>
        </div>
        {/* Mobile register
        <div className={`${Style['register-main']} ${Style['button-main']}`}>
          <Link href=""className={`${Style['join-btn']} btn-primary`}onClick={handleModal}>Register Now</Link></div> */}
      </section>
    </>
  );
};

export default OurStrength;
