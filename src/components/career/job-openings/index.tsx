import React, { useEffect, useState } from 'react';
import careerStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const JobOpening = () => {
  const [activeTab, setActiveTab] = useState('stores');
  const [tabScroll, setTabScroll] = useState(false);
  const handleTabScroll = (e: any, id: string) => {
    setTabScroll(true);
    e.preventDefault();
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      const elementRect = element.getBoundingClientRect();
      const elementY = elementRect.top + window.scrollY;
      window.scrollTo({
        top: elementY - 50,
        behavior: 'smooth',
      });
      setTimeout(() => {
        setTabScroll(false);
      }, 500);
    }
  };

  const handleScroll = () => {
    const sections = [
      'stores',
      'technology',
      'creative',
      'supply-chain',
      'e-commerce',
      'finance',
    ];
    let currentSection = '';
    sections.forEach((sectionId) => {
      const section = document.getElementById(sectionId);
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
          currentSection = sectionId;
        }
      }
    });
    if (currentSection && activeTab != currentSection) {
      setActiveTab(currentSection);
    }
  };

  useEffect(() => {
    if (!tabScroll) window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [tabScroll]);

  return (
    <div className={careerStyle.mainWrapper}>
      <section className={careerStyle['section-job-opening']}>
        <div className="container-1200">
          <div className={careerStyle['section-job-opening-title']}>
            <h2>Latest Job Openings</h2>
            <p>
              Join the WoodenStreet family where creativity thrives! If you're
              eager to be part of a dynamic team, explore our latest job
              openings.
            </p>
          </div>
        </div>
        <div className={careerStyle['tabing-career']}>
          <div className="container-1200">
            <div className={careerStyle['job-opening-tab']}>
              <ul className={careerStyle['tab-list']}>
                {[
                  'stores',
                  'technology',
                  'creative',
                  'supply-chain',
                  'e-commerce',
                  'finance',
                ].map((tab) => (
                  <li
                    key={tab}
                    className={activeTab === tab ? careerStyle['active'] : ''}
                  >
                    <a onClick={(e) => handleTabScroll(e, tab)}>
                      {tab.charAt(0).toUpperCase() +
                        tab.slice(1).replace('-', ' ')}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={careerStyle['opening-tab-details']}>
          <div className={careerStyle.openingTabContent} id="stores">
            <div className={careerStyle['tab-pane']}>
              <div className={careerStyle['tab-pane-column']}>
                <div className={careerStyle['tab-pane-img']}>
                  <WsStaticImage
                    src={'/images/about/opening-tab-img1.jpg'}
                    alt="Stores Woodenstreet"
                    width={652}
                    height={340}
                  />
                </div>
                <div className={careerStyle['tab-pane-content']}>
                  <h3>Stores Woodenstreet</h3>
                  <p>20+ Open Positions</p>
                  <ul>
                    <li>Store Manager</li>
                    <li>Visual Merchandiser</li>
                    <li>Kitchen Sales Designer</li>
                    <li>Assistant Store Manager</li>
                  </ul>
                  <div className={careerStyle['tab-pane-content-btm']}>
                    <a>View All Jobs</a>
                    <a className={careerStyle['join-us-btn-mobile']}>Join Us</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={`${careerStyle.openingTabContent} ${careerStyle.tabDirection} ${careerStyle.tabContentMobileHide}`}
            id="technology"
          >
            <div className={careerStyle['tab-pane']}>
              <div className={careerStyle['tab-pane-column']}>
                <div className={careerStyle['tab-pane-img']}>
                  <WsStaticImage
                    src={'/images/about/opening-tab-img2.jpg'}
                    alt="Technology"
                    width={652}
                    height={340}
                  />
                </div>
                <div className={careerStyle['tab-pane-content']}>
                  <h3>Technology</h3>
                  <p>10+ Open Positions</p>
                  <ul>
                    <li>Senior Software Engineer, PHP</li>
                    <li>Flutter Developer</li>
                    <li>Node JS Developer</li>
                    <li>React Developer & More</li>
                  </ul>
                  <div className={careerStyle['tab-pane-content-btm']}>
                    <a>View All Jobs</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={`${careerStyle.openingTabContent} ${careerStyle.tabContentMobileHide}`}
            id="creative"
          >
            <div className={careerStyle['tab-pane']}>
              <div className={careerStyle['tab-pane-column']}>
                <div className={careerStyle['tab-pane-img']}>
                  <WsStaticImage
                    src={'/images/about/opening-tab-img3.jpg'}
                    alt="Creative & Visual Design"
                    width={652}
                    height={340}
                  />
                </div>
                <div className={careerStyle['tab-pane-content']}>
                  <h3>Creative & Visual Design</h3>
                  <p>5+ Open Positions</p>
                  <ul>
                    <li>Senior Graphic Designer</li>
                    <li>Senior Product Design Lead</li>
                    <li>Interior Designer</li>
                    <li>UI/UX Designer</li>
                  </ul>
                  <div className={careerStyle['tab-pane-content-btm']}>
                    <a>View All Jobs</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={`${careerStyle.openingTabContent} ${careerStyle.tabDirection} ${careerStyle.tabContentMobileHide}`}
            id="supply-chain"
          >
            <div className={careerStyle['tab-pane']}>
              <div className={careerStyle['tab-pane-column']}>
                <div className={careerStyle['tab-pane-img']}>
                  <WsStaticImage
                    src={'/images/about/opening-tab-img4.jpg'}
                    alt="Technology"
                    width={652}
                    height={340}
                  />
                </div>
                <div className={careerStyle['tab-pane-content']}>
                  <h3>Distribution & Warehousing</h3>
                  <p>15+ Open Positions</p>
                  <ul>
                    <li>Warehouse Team Lead</li>
                    <li>Equipment Operators</li>
                    <li>Senior Operations Manager</li>
                    <li>Shipping Coordinator</li>
                  </ul>
                  <div className={careerStyle['tab-pane-content-btm']}>
                    <a>View All Jobs</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={`${careerStyle.openingTabContent} ${careerStyle.tabContentMobileHide}`}
            id="e-commerce"
          >
            <div className={careerStyle['tab-pane']}>
              <div className={careerStyle['tab-pane-column']}>
                <div className={careerStyle['tab-pane-img']}>
                  <WsStaticImage
                    src={'/images/about/opening-tab-img3.jpg'}
                    alt="Creative & Visual Design"
                    width={652}
                    height={340}
                  />
                </div>
                <div className={careerStyle['tab-pane-content']}>
                  <h3>E-commerce</h3>
                  <p>5+ Open Positions</p>
                  <ul>
                    <li>Senior Graphic Designer</li>
                    <li>Senior Product Design Lead</li>
                    <li>Interior Designer</li>
                    <li>UI/UX Designer</li>
                  </ul>
                  <div className={careerStyle['tab-pane-content-btm']}>
                    <a>View All Jobs</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={`${careerStyle.openingTabContent} ${careerStyle.tabDirection} ${careerStyle.tabContentMobileHide}`}
            id="finance"
          >
            <div className={careerStyle['tab-pane']}>
              <div className={careerStyle['tab-pane-column']}>
                <div className={careerStyle['tab-pane-img']}>
                  <WsStaticImage
                    src={'/images/about/opening-tab-img4.jpg'}
                    alt="Finance"
                    width={652}
                    height={340}
                  />
                </div>
                <div className={careerStyle['tab-pane-content']}>
                  <h3>Finance</h3>
                  <p>15+ Open Positions</p>
                  <ul>
                    <li>Warehouse Team Lead</li>
                    <li>Equipment Operators</li>
                    <li>Senior Operations Manager</li>
                    <li>Shipping Coordinator</li>
                  </ul>
                  <div className={careerStyle['tab-pane-content-btm']}>
                    <a>View All Jobs</a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`${careerStyle.openingTabBottomBtn} ${careerStyle.tabContentMobileHide}`}
          >
            <a className={careerStyle['join-us-btn']}>JOIN US</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JobOpening;
