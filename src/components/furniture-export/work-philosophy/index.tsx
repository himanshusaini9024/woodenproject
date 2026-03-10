import React, { useState } from 'react';
import workPhilosophyStyle from '../work-philosophy/style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

const WorkPhilosophy = () => {
  const [activeTab, setActiveTab] = useState('tab1');

  const handleTabClick = (tabId: any) => {
    setActiveTab(tabId);
  };
  return (
    <section className={workPhilosophyStyle.workPhilosophySection}>
      <div className={workPhilosophyStyle.container}>
        <div className={workPhilosophyStyle.workPhilosophyInner}>
          <div className={workPhilosophyStyle.sectionTitle}>
            <h2>
              Our <strong>Work Philosophy</strong>
            </h2>
            <p>
              Wooden Street has a dedicated team of furniture designers and
              craftsmen who aim to bring you innovative designs with guaranteed
              client satisfaction.
            </p>
          </div>

          <div className={workPhilosophyStyle.workPhilosophyRow}>
            <div className={workPhilosophyStyle.workPhilosophyImg}>
              <WsStaticImage
                src={'/images/furniture-export/products.jpg'}
                width={600}
                height={600}
                alt="Picture of the author"
              />
            </div>

            <div className={workPhilosophyStyle.Tabs}>
              <div className={workPhilosophyStyle.TabBtns}>
                <button
                  className={`${workPhilosophyStyle.tabButton}  ${activeTab === 'tab1' ? workPhilosophyStyle.active : ''}`}
                  onClick={() => handleTabClick('tab1')}
                >
                  Work Philosophy
                </button>
                <button
                  className={`${workPhilosophyStyle.tabButton} ${activeTab === 'tab2' ? workPhilosophyStyle.active : ''}`}
                  onClick={() => handleTabClick('tab2')}
                >
                  End to End Sourcing Solution
                </button>
                <button
                  className={`${workPhilosophyStyle.tabButton} ${activeTab === 'tab3' ? workPhilosophyStyle.active : ''}`}
                  onClick={() => handleTabClick('tab3')}
                >
                  Value for money products
                </button>
                <button
                  className={`${workPhilosophyStyle.tabButton} ${activeTab === 'tab4' ? workPhilosophyStyle.active : ''}`}
                  onClick={() => handleTabClick('tab4')}
                >
                  On time services
                </button>
              </div>

              <div className={workPhilosophyStyle.tabContent}>
                {activeTab === 'tab1' && (
                  <div id="tab1">
                    <div className={workPhilosophyStyle.tabContentInner}>
                      <div className={workPhilosophyStyle.tabContentCont}>
                        <p>
                          We are dedicated furniture manufacturers working with
                          a team of skilled & professional craftsmen serving a
                          very large clientele base across the globe, who are in
                          search of home furniture suppliers to fulfill their
                          furniture requirements.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                {activeTab === 'tab2' && (
                  <div id="tab2">
                    <div className={workPhilosophyStyle.tabContentInner}>
                      <div className={workPhilosophyStyle.tabContentCont}>
                        <p>
                          tab2 We are dedicated furniture manufacturers working
                          with a team of skilled & professional craftsmen
                          serving a very large clientele base across the globe,
                          who are in search of home furniture suppliers to
                          fulfill their furniture requirements.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                {activeTab === 'tab3' && (
                  <div id="tab3">
                    <div className={workPhilosophyStyle.tabContentInner}>
                      <div className={workPhilosophyStyle.tabContentCont}>
                        <p>
                          tab3 We are dedicated furniture manufacturers working
                          with a team of skilled & professional craftsmen
                          serving a very large clientele base across the globe,
                          who are in search of home furniture suppliers to
                          fulfill their furniture requirements.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                {activeTab === 'tab4' && (
                  <div id="tab4">
                    <div className={workPhilosophyStyle.tabContentInner}>
                      <div className={workPhilosophyStyle.tabContentCont}>
                        <p>
                          tab4 We are dedicated furniture manufacturers working
                          with a team of skilled & professional craftsmen
                          serving a very large clientele base across the globe,
                          who are in search of home furniture suppliers to
                          fulfill their furniture requirements.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkPhilosophy;
