import React from 'react';
import aboutStyle from './style.module.scss';

const Sustainable = () => {
  const sustainableFutureJson = {
    titleLineOne: 'Your Furniture',
    titleLineTwo: 'Made Sustainable!',
    description: `By implementing zero waste policy in our factory units and sourcing our raw material sustainably, we are working for the betterment of our mother nature. Our various initiatives like more in less help us make the difference.`,
  };
  return (
    <>
      <div className={aboutStyle['main-wrapper']}>
        <section className={aboutStyle['section-sustainable']}>
          <div className="container-1200">
            <div className={aboutStyle['section-sustainable-details']}>
              <h2>
                {sustainableFutureJson.titleLineOne}
                <span> {sustainableFutureJson.titleLineTwo}</span>
              </h2>
              <p>{sustainableFutureJson.description}</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Sustainable;
