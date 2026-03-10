import React from 'react';
import Link from 'next/link';
import Style from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
interface Props {
  handleModal: () => void;
}
const CustomizeProductMobile: React.FC<Props> = ({ handleModal }) => {
  const toggleModal = (e: any) => {
    e.preventDefault();
    handleModal();
  };
  return (
    <>
      <section className={Style['custome-product-section']}>
        <div className="container-1240 px-sm-0">
          <div className={Style['section-title']}>
            <h2>All You Need to Build your Perfect Space</h2>
            <p>
              From unlimited furniture & fabric styles to wood and finish of
              your choice there’s room for everything more!{' '}
            </p>
          </div>
          <div className={Style['custome-product-details']}>
            <div className={Style['custome-product-card']}>
              <Link href="javascript:void(0)">
                <div className={Style['card-img']}>
                  <WsStaticImage
                    src={'/images/custome-furniture/custome-product-img1.png'}
                    alt="custome-furniture"
                    width={284}
                    height={226}
                  />
                </div>
                <div className={Style['card-content']}>
                  <h3>Wood Types</h3>
                  <p>
                    Choose your furniture wood wisel for the perfect end result.
                  </p>
                </div>
              </Link>
            </div>
            <div className={Style['custome-product-card']}>
              <Link href="javascript:void(0)">
                <div className={Style['card-img']}>
                  <WsStaticImage
                    src={'/images/custome-furniture/custome-product-img2.png'}
                    alt="custome-furniture"
                    width={284}
                    height={226}
                  />
                </div>
                <div className={Style['card-content']}>
                  <h3>Unique Design</h3>
                  <p>
                    Get the newly customized furniture for your desired style.
                  </p>
                </div>
              </Link>
            </div>
            <div className={Style['custome-product-card']}>
              <Link href="javascript:void(0)">
                <div className={Style['card-img']}>
                  <WsStaticImage
                    src={'/images/custome-furniture/custome-product-img3.png'}
                    alt="custome-furniture"
                    width={284}
                    height={226}
                  />
                </div>
                <div className={Style['card-content']}>
                  <h3>Finish Options</h3>
                  <p>
                    The right finishing gives elegant and alluring look to your
                    furniture design.
                  </p>
                </div>
              </Link>
            </div>
            <div className={Style['custome-product-card']}>
              <Link href="javascript:void(0)">
                <div className={Style['card-img']}>
                  <WsStaticImage
                    src={'/images/custome-furniture/custome-product-img4.png'}
                    alt="custome-furniture"
                    width={284}
                    height={226}
                  />
                </div>
                <div className={Style['card-content']}>
                  <h3>Fabric Options</h3>
                  <p>Make Your Home Luxurious by Choosing Premium Fabric.</p>
                </div>
              </Link>
            </div>
          </div>

          <div className={Style['bottom-btn']}>
            <Link
              href="javascript:void(0)"
              className={Style['customize-btn']}
              onClick={toggleModal}
            >
              Customize Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomizeProductMobile;
