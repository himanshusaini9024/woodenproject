import aboutStyle from './style.module.scss';

const Findstore = () => {
  return (
    <>
      <div className={aboutStyle['main-wrapper']}>
        <section
          className={`${aboutStyle['section-find-store']} ${aboutStyle['find-store-mobile-hide']}`}
        >
          <div className={aboutStyle['find-store-details']}>
            <div className={aboutStyle['find-store-content']}>
              <h2>Visit our nearest store</h2>
              <p>
                and get Extra upto <span>₹25,000*</span>
                Instant Discount
              </p>
              <a className={aboutStyle['find-store-btn']}>Find Store</a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Findstore;
