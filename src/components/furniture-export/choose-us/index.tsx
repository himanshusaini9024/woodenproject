import React from 'react';
import chooseUsStyle from '../choose-us/style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
// import Link from 'next/link';
const ChooseUs = () => {
  return (
    <section className={chooseUsStyle.chooseUsSection}>
      <div className={chooseUsStyle.container}>
        <div className={chooseUsStyle.chooseUsInner}>
          <div className={chooseUsStyle.sectionTitle}>
            <h2>
              Why <strong>Choose Us?</strong>
            </h2>
            <p>
              Wooden Street works on a trustworthy policy where you get wooden
              furniture that is crafted with high-quality material.
            </p>
          </div>

          <div className={chooseUsStyle.chooseUsRow}>
            <div className="wdRow wdgx-lg-4 wdgx-sm-2 wdgx  -2">
              <div className="wdCol-lg-3 wdCol-md-3 wdCol-sm-6 wdCol-6">
                <div className={chooseUsStyle.chooseUsCol}>
                  <div className={chooseUsStyle.chooseUsColIn}>
                    <div className={chooseUsStyle.chooseUsImg}>
                      <WsStaticImage
                        src={'/images/furniture-export/choose1.jpg'}
                        width={1100}
                        height={600}
                        alt="FURNITURE DESIGNS"
                      />
                    </div>
                    <div className={chooseUsStyle.chooseUsCont}>
                      <h3>400+</h3>
                      <p>FURNITURE DESIGNS</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="wdCol-lg-3 wdCol-md-3 wdCol-sm-6 wdCol-6">
                <div className={chooseUsStyle.chooseUsCol}>
                  <div className={chooseUsStyle.chooseUsColIn}>
                    <div className={chooseUsStyle.chooseUsImg}>
                      <WsStaticImage
                        src={'/images/furniture-export/choose2.jpg'}
                        width={1100}
                        height={600}
                        alt="FABRIC CHOICES"
                      />
                    </div>
                    <div className={chooseUsStyle.chooseUsCont}>
                      <h3>200+</h3>
                      <p>FABRIC CHOICES</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="wdCol-lg-3 wdCol-md-3 wdCol-sm-6 wdCol-6">
                <div className={chooseUsStyle.chooseUsCol}>
                  <div className={chooseUsStyle.chooseUsColIn}>
                    <div className={chooseUsStyle.chooseUsImg}>
                      <WsStaticImage
                        src={'/images/furniture-export/choose3.jpg'}
                        width={1100}
                        height={600}
                        alt="WOOD FINISH CHOICES"
                      />
                    </div>
                    <div className={chooseUsStyle.chooseUsCont}>
                      <h3>25+</h3>
                      <p>WOOD FINISH CHOICES</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="wdCol-lg-3 wdCol-md-3 wdCol-sm-6 wdCol-6">
                <div className={chooseUsStyle.chooseUsCol}>
                  <div className={chooseUsStyle.chooseUsColIn}>
                    <div className={chooseUsStyle.chooseUsImg}>
                      <WsStaticImage
                        src={'/images/furniture-export/choose4.jpg'}
                        width={1100}
                        height={600}
                        alt="EXPORT MARKETS"
                      />
                    </div>
                    <div className={chooseUsStyle.chooseUsCont}>
                      <h3>12+</h3>
                      <p>EXPORT MARKETS</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChooseUs;
