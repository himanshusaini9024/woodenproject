import React from 'react';
import Style from './style.module.scss';

const FindStore = () => {
  return (
    <>
      <section
        className={`${Style['section-find-store']} ${Style['find-store-mobile']}`}
      >
        <div className="container">
          <div className={Style['find-store-content']}>
            <div className={Style['find-store-detail']}>
              <h2>Visit our nearest store</h2>
              <p>
                and get Extra <span>Upto ₹25,000* </span>
                Instant Discount
              </p>
              <a className={Style['find-store-btn']}>Find Store</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FindStore;
