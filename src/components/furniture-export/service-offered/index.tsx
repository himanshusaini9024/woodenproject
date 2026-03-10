import React from 'react';
import serviceOfferedStyle from '../service-offered/style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
// import Link from 'next/link';
const ServiceOffered = () => {
  return (
    <section className={serviceOfferedStyle.serviceOfferedSection}>
      <div className={serviceOfferedStyle.container}>
        <div className={serviceOfferedStyle.serviceOfferedInner}>
          <div className={serviceOfferedStyle.sectionTitle}>
            <h2>
              Services <strong>Offered</strong>
            </h2>
            <p>Exclusively designed furniture made with expert craftsmanship</p>
          </div>

          <div className={serviceOfferedStyle.serviceOfferedRow}>
            <div className="wdRow wdgx-lg-5">
              <div className="wdCol-lg-12 wdCol-md-12 wdCol-sm-12 wdCol-12">
                <div className={serviceOfferedStyle.offerCol}>
                  <WsStaticImage
                    src={'/images/furniture-export/unit.jpg'}
                    width={1100}
                    height={600}
                    alt="Picture of the author"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceOffered;
