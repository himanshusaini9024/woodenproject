import React from 'react';
import woodenFurnitureStyle from '../wooden-furniture/style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

const data = [
  {
    finish: '4+',
    appearance: 'Other',
    alt: 'buy beds for hotel',
    material: 'Sheesham wood',
    title: 'Bedroom Furniture',
    thumb1: '/images/furniture-export/bed-thumb1.jpg',
    thumb2: '/images/furniture-export/bed-thumb2.jpg',
    thumb3: '/images/furniture-export/bed-thumb3.jpg',
    src: '/images/furniture-export/hotel-bed.jpg',
    sub: 'Bedroom furniture made in solidwood carrying natural finishes',
    inq: 'Perk up your bedroom with beautifully designed wooden bedroom units that would enhance your space immediately.',
  },
  {
    finish: '4+',
    appearance: 'Other',
    material: 'Sheesham wood',
    alt: 'tv units for hotels',
    thumb1: '/images/furniture-export/tvunit-thumb1.jpg',
    thumb2: '/images/furniture-export/tvunit-thumb2.jpg',
    thumb3: '/images/furniture-export/tvunit-thumb3.jpg',
    title: 'Living Room Furniture',
    src: '/images/furniture-export/tv-unit.jpg',
    sub: 'Wide range of well-finished living room furniture units',
    inq: 'Beautifully designed living room furniture to spruce up your space and enhance your decor.',
  },
  {
    finish: '4+',
    appearance: 'Other',
    material: 'Sheesham wood',
    thumb1: '/images/furniture-export/dining-thumb1.jpg',
    thumb2: '/images/furniture-export/dining-thumb2.jpg',
    thumb3: '/images/furniture-export/dining-thumb3.jpg',
    title: 'Dining Room Furniture',
    alt: 'dining furniture for hotels',
    src: '/images/furniture-export/hotel-dining.jpg',
    sub: 'Durable and sturdy dining room furniture at affordable rates',
    inq: 'Choose from a broad range of dining room furniture products that would change the look of your interiors.',
  },
  {
    Fabrics: '10+',
    material: 'fabric',
    appearance: 'Other',
    alt: 'sofas for hotel',
    thumb1: '/images/furniture-export/sofa-thumb1.jpg',
    thumb2: '/images/furniture-export/sofa-thumb3.jpg',
    thumb3: '/images/furniture-export/sofa-thumb3.jpg',
    title: 'All Types of Sofas',
    src: '/images/furniture-export/hotel-sofa.jpg',
    sub: 'Scintillating sofa designs to suit any theme of your home',
    inq: 'Select from a stylish sofa designs that would change the outlook of your living room.',
  },
  {
    finish: '4+',
    title: 'Chairs',
    appearance: 'Other',
    thumb1: '/images/furniture-export/chairs-thumb1.jpg',
    thumb2: '/images/furniture-export/chairs-thumb2.jpg',
    thumb3: '/images/furniture-export/chairs-thumb3.jpg',
    alt: 'Chairs for hotels',
    material: 'Sheesham wood',
    src: '/images/furniture-export/chairs.jpg',
    sub: 'Chairs made with hardwood and eye-catchy designs',
    inq: 'Browse through our collection of chairs to brighten up your corners.',
  },
  {
    finish: '4+',
    appearance: 'Other',
    title: 'Study Tables',
    material: 'Sheesham wood',
    alt: 'dining furniture for hotels',
    src: '/images/furniture-export/study.jpg',
    thumb1: '/images/furniture-export/study-thumb1.jpg',
    thumb2: '/images/furniture-export/study-thumb2.jpg',
    thumb3: '/images/furniture-export/study-thumb3.jpg',
    sub: 'Ergonomically designed study tables to suit your sitting posture',
    inq: 'Select from an exclusive range of designer-made study tables that provides a comfortable seating arrangement.',
  },
];

const WoodenFurniture = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 500,
      behavior: 'smooth',
    });
  };
  return (
    <section className={woodenFurnitureStyle.woodenFurnitureSection}>
      <div className={woodenFurnitureStyle.container}>
        <div className={woodenFurnitureStyle.woodenFurnitureInner}>
          <div className={woodenFurnitureStyle.sectionTitle}>
            <h2>
              Designer-Made <strong>Wooden Furniture</strong>
            </h2>
            <p>
              Wooden Street offers a wide range of designer-made wooden
              furniture across India at the most exclusive prices.
            </p>
          </div>

          <div className={woodenFurnitureStyle.woodenFurnitureRow}>
            <div className="wdRow wdgx-lg-5">
              {data.map((item: any, i: number) => (
                <div
                  className="wdCol-lg-6 wdCol-md-6 wdCol-sm-12 wdCol-12"
                  key={'itm' + i}
                >
                  <div className={woodenFurnitureStyle.wfCol}>
                    <div className={woodenFurnitureStyle.wfColInner}>
                      <div className={woodenFurnitureStyle.title}>
                        <h3>{item.title}</h3>
                      </div>
                      <div className={woodenFurnitureStyle.wfColRow}>
                        <div className={woodenFurnitureStyle.wfColLeftImg}>
                          <WsStaticImage
                            src={item.src}
                            width={200}
                            height={200}
                            alt="Picture of the author"
                          />
                        </div>
                        <div className={woodenFurnitureStyle.wfColMiddle}>
                          <article>
                            <p>
                              <strong>Finish:</strong> {item.finish}
                            </p>
                            <p>
                              <strong>Material:</strong> {item.material}
                            </p>
                            <p>
                              <strong>Appearance:</strong> {item.appearance}
                            </p>
                          </article>
                          <article>
                            <p className={woodenFurnitureStyle.desc}>
                              {item.sub}
                            </p>
                          </article>
                        </div>
                        <div className={woodenFurnitureStyle.wfColrightImgs}>
                          <ul className={woodenFurnitureStyle.imgsList}>
                            <li>
                              <WsStaticImage
                                src={item.thumb1}
                                width={80}
                                height={80}
                                alt="Picture of the author"
                              />
                            </li>
                            <li>
                              <WsStaticImage
                                src={item.thumb2}
                                width={80}
                                height={80}
                                alt="Picture of the author"
                              />
                            </li>
                            <li>
                              <WsStaticImage
                                src={item.thumb3}
                                width={80}
                                height={80}
                                alt="Picture of the author"
                              />
                            </li>
                          </ul>
                        </div>
                      </div>
                      <div className={woodenFurnitureStyle.inquireRow}>
                        <div className={woodenFurnitureStyle.inquireCont}>
                          <p>{item.inq}</p>
                        </div>

                        <div className={woodenFurnitureStyle.inquireBtn}>
                          <span className="btn" onClick={scrollToTop}>
                            Inquire Now
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WoodenFurniture;
