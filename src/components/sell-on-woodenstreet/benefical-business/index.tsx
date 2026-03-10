import React from 'react';
import Style from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

const BeneficialBusness = () => {
  return (
    <>
      {/* Desktop */}
      <section className={Style['beneficial-section']}>
        <div className="container-1100">
          <div className={Style['heading']}>
            <h2 className={Style['common-text']}>
              How will WoodenStreet prove beneficial for
              <strong> your business?</strong>
            </h2>
            <p>
              By breaking physical boundaries and helping you expand your
              business
            </p>
            <i className={Style['sellon-icons-heading']}></i>
          </div>

          <ul className={Style['service']}>
            <li>
              <i className={Style['sellon-icons-cart']}></i>
              <span>Your Virtual Store</span>
              <p>
                Through our tried and tested eCommerce platform, your products
                will be showcased, ready to be sold across India. Easy profit.
              </p>
            </li>
            <li>
              <i className={Style['sellon-icons-payement-two']}></i>
              <span>Hassle-Free Payments</span>
              <p>
                Our fee will be deducted only after you make a sale, ensuring
                you get timely payments.
              </p>
            </li>
            <li>
              <i className={Style['sellon-icons-sell']}></i>
              <span>A New Frontier</span>
              <p>
                Expose your products to a new market, increasing your customer
                base and expanding business.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* Mobile */}
      <section className={Style['beneficial-section-mobile']}>
        <div className="container-fluid">
          <div className={Style['heading']}>
            <h2 className={Style['common-text']}>
              How will WoodenStreet prove beneficial for
            </h2>
            <p>
              By breaking physical boundaries and helping you expand your
              business
            </p>
          </div>

          <div className={Style['business-option']}>
            <ul className={Style['common-slider']}>
              <li>
                <WsStaticImage
                  src="images/sell-on-wooden/store.svg"
                  alt="Your Virtual Store"
                  width={60} // Provide appropriate width
                  height={60} // Provide appropriate height
                />
                <span>Your Virtual Store</span>
                <p>
                  Through our tried and tested eCommerce platform, your products
                  will be showcased, ready to be sold across India. Easy profit.
                </p>
              </li>
              <li>
                <WsStaticImage
                  src="images/sell-on-wooden/credit-card.svg"
                  alt="Hassle-Free Payments"
                  width={60} // Provide appropriate width
                  height={60} // Provide appropriate height
                />
                <span>Hassle-Free Payments</span>
                <p>
                  Our fee will be deducted only after you make a sale, ensuring
                  you get timely payments.
                </p>
              </li>
              <li>
                <WsStaticImage
                  src="images/sell-on-wooden/consulting.svg"
                  alt="A New Frontier"
                  width={60} // Provide appropriate width
                  height={60} // Provide appropriate height
                />
                <span>A New Frontier</span>
                <p>
                  Expose your products to a new market, increasing your customer
                  base and expanding business.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default BeneficialBusness;
