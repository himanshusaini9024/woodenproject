import React from 'react';
import Link from 'next/link';
import Style from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

interface Props {
  handleSell: () => void;
}
const GrowBusiness: React.FC<Props> = ({ handleSell }) => {
  return (
    <>
      {/* desktop section */}
      <section className={Style['grow-business-section']}>
        <div className="container-1300 px-md-0">
          <div className={Style['grow-business-inner']}>
            <div className={Style['heading']}>
              <h2 className={Style['common-text']}>
                Grow Your
                <strong> Business</strong>
              </h2>
              <p>
                Collaborate with us and sell your products on a leading
                eCommerce portal that attracts thousands of visitors every day.
              </p>
              <i className={Style['sellon-icons-heading']}></i>
            </div>
            <div className={Style['grow-circle-main']}>
              <WsStaticImage
                src={'/images/sell-on-wooden/grow-2.png'}
                alt="Grow"
                className={Style['grow-img']}
                width={1005}
                height={444}
              />
              <ul className={Style['grow-process']}>
                <li className={Style['million']}>
                  <span>Serving Millions</span>
                  <p>
                    Expand your reach to all over India and serve millions of
                    customers.
                  </p>
                </li>
                <li className={Style['support']}>
                  <span>24x7 Support</span>
                  <p>
                    Always ready to help you and your customers, just a call
                    away.
                  </p>
                </li>
                <li className={Style['shipping']}>
                  <span>Fast & Reliable Logistics</span>
                  <p>
                    With our robust network of logistics across the nation,
                    delivery will always be stress-free.
                  </p>
                </li>
                <li className={Style['contact']}>
                  <span className={Style['number']}>
                    Call Us
                    <small>+91-9314444747</small>
                  </span>
                  <Link
                    href="/"
                    onClick={handleSell}
                    className={Style['btn-selling']}
                  >
                    START SELLING
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile section */}
      <section className={Style['grow-business-mobile']}>
        <div className="container-fluid">
          <div className={Style['heading']}>
            <h2 className={Style['common-text']}>Grow Your Business</h2>
            <p>
              Collaborate with us and sell your products on a leading eCommerce
              portal that attracts thousands of visitors every day.
            </p>
          </div>

          <div className={Style['business-option']}>
            <ul className={Style['common-slider']}>
              <li>
                <WsStaticImage
                  src="images/sell-on-wooden/skyline.svg"
                  alt="Serving Millions"
                  width={60} // Provide appropriate width
                  height={60} // Provide appropriate height
                />
                <span>Serving Millions</span>
                <p>
                  Expand your reach to all over India and serve millions of
                  customers.
                </p>
              </li>
              <li>
                <WsStaticImage
                  src="images/sell-on-wooden/consulting.svg"
                  alt="24x7 Support"
                  width={60} // Provide appropriate width
                  height={60} // Provide appropriate height
                />
                <span>24x7 Support</span>
                <p>
                  Always ready to help you and your customers, just a call away.
                </p>
              </li>
              <li>
                <WsStaticImage
                  src="images/sell-on-wooden/delivery.svg"
                  alt="Fast & Reliable Logistics"
                  width={60} // Provide appropriate width
                  height={60} // Provide appropriate height
                />
                <span>Fast &amp; Reliable Logistics</span>
                <p>
                  With our robust network of logistics across the nation,
                  delivery will always be stress-free.
                </p>
              </li>
            </ul>
          </div>
          <Link href="/" onClick={handleSell} className={Style['btn']}>
            Start Selling
          </Link>
          <p className={Style['number']}>
            <span>Call Us</span> +91-9314444747
          </p>
        </div>
      </section>
    </>
  );
};

export default GrowBusiness;
