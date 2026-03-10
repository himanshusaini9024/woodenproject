import React from 'react';
import styles from './style.module.scss';

interface BuyFurnitureMobileProps {
  // data: React.ReactNode[];
}

const BuyFurnitureMobile: React.FC<BuyFurnitureMobileProps> = () => {
  return (
    <>
      <section className={styles.buyfurmobsection}>
        <div className="wdRow ">
          <div className="wdCol-lg-12">
            <div className={styles.buyfurmobcontent}>
              <h2>Buy Furniture Online in India to Redefine your Homes!</h2>
              <p>
                Getting the wooden furniture online, which perfectly blends with
                your home decor is now easy. Wooden Street provides you with
                ready-made and customized solid wood furniture online. At
                WoodenStreet, we are committed to serve our customers the
                exclusive range in home furniture products like sofa sets,
                coffee tables, wardrobes, dining tables, all crafted from
                premium-quality solid-wood. Along with this, you can explore our
                home decor range which includes wall art, photo frames, indoor
                plants, tableware, glassware, kitchen organizer and many more
                are just few clicks away from you.
              </p>
              <p>
                Wooden Street houses an extensive range of furniture and
                furnishing, available in various designs to meet every liking.{' '}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BuyFurnitureMobile;
