import React from 'react';
import categoriesStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Categories = () => {
  return (
    <>
      <section className={categoriesStyle['categories-section']}>
        <div className="container-1240 px-sm-0">
          <div className={categoriesStyle['section-title']}>
            <h2>Sofa Sets</h2>
            <p>
              Sofa set is the most raided part of the Living room. It can add an
              everlasting appeal to your{' '}
              <a className={categoriesStyle['read-more']}>Read More...</a>
            </p>
          </div>
          <div className={categoriesStyle['categories-inner']}>
            <div className={categoriesStyle['categories-card']}>
              <a>
                <div className={categoriesStyle['categories-card-img']}>
                  <WsStaticImage
                    src={'/images/sofa-sets/categories-img1.PNG'}
                    width={206}
                    height={168}
                    alt="Picture of the author"
                  />
                </div>
                <div className={categoriesStyle['categories-card-text']}>
                  <h6>Wooden Sofa</h6>
                </div>
              </a>
            </div>
            <div className={categoriesStyle['categories-card']}>
              <a>
                <div className={categoriesStyle['categories-card-img']}>
                  <WsStaticImage
                    src={'/images/sofa-sets/categories-img2.PNG'}
                    width={206}
                    height={168}
                    alt="Picture of the author"
                  />
                </div>
                <div className={categoriesStyle['categories-card-text']}>
                  <h6>Fabric Sofas</h6>
                </div>
              </a>
            </div>
            <div className={categoriesStyle['categories-card']}>
              <a>
                <div className={categoriesStyle['categories-card-img']}>
                  <WsStaticImage
                    src={'/images/sofa-sets/categories-img3.PNG'}
                    width={206}
                    height={168}
                    alt="Picture of the author"
                  />
                </div>
                <div className={categoriesStyle['categories-card-text']}>
                  <h6>L Shaped Sofa</h6>
                </div>
              </a>
            </div>
            <div className={categoriesStyle['categories-card']}>
              <a>
                <div className={categoriesStyle['categories-card-img']}>
                  <WsStaticImage
                    src={'/images/sofa-sets/categories-img4.PNG'}
                    width={206}
                    height={168}
                    alt="Picture of the author"
                  />
                </div>
                <div className={categoriesStyle['categories-card-text']}>
                  <h6>Chesterfield Sofa</h6>
                </div>
              </a>
            </div>
            <div className={categoriesStyle['categories-card']}>
              <a>
                <div className={categoriesStyle['categories-card-img']}>
                  <WsStaticImage
                    src={'/images/sofa-sets/categories-img5.PNG'}
                    width={206}
                    height={168}
                    alt="Picture of the author"
                  />
                </div>
                <div className={categoriesStyle['categories-card-text']}>
                  <h6>Lounge Chairs</h6>
                </div>
              </a>
            </div>
            <div className={categoriesStyle['categories-card']}>
              <a>
                <div className={categoriesStyle['categories-card-img']}>
                  <WsStaticImage
                    src={'/images/sofa-sets/categories-img6.PNG'}
                    width={206}
                    height={168}
                    alt="Picture of the author"
                  />
                </div>
                <div className={categoriesStyle['categories-card-text']}>
                  <h6>3 Seater Sofa</h6>
                </div>
              </a>
            </div>
            <div className={categoriesStyle['categories-card']}>
              <a>
                <div className={categoriesStyle['categories-card-img']}>
                  <WsStaticImage
                    src={'/images/sofa-sets/categories-img7.PNG'}
                    width={206}
                    height={168}
                    alt="Picture of the author"
                  />
                </div>
                <div className={categoriesStyle['categories-card-text']}>
                  <h6>Fabric Sofas</h6>
                </div>
              </a>
            </div>
            <div className={categoriesStyle['categories-card']}>
              <a>
                <div className={categoriesStyle['categories-card-img']}>
                  <WsStaticImage
                    src={'/images/sofa-sets/categories-img8.PNG'}
                    width={206}
                    height={168}
                    alt="Picture of the author"
                  />
                </div>
                <div className={categoriesStyle['categories-card-text']}>
                  <h6>Fabric Sofas</h6>
                </div>
              </a>
            </div>
            <div className={categoriesStyle['categories-card']}>
              <a>
                <div className={categoriesStyle['categories-card-img']}>
                  <WsStaticImage
                    src={'/images/sofa-sets/categories-img9.PNG'}
                    width={206}
                    height={168}
                    alt="Picture of the author"
                  />
                </div>
                <div className={categoriesStyle['categories-card-text']}>
                  <h6>Fabric Sofas</h6>
                </div>
              </a>
            </div>
            <div className={categoriesStyle['categories-card']}>
              <a>
                <div className={categoriesStyle['categories-card-img']}>
                  <WsStaticImage
                    src={'/images/sofa-sets/categories-img10.PNG'}
                    width={206}
                    height={168}
                    alt="Picture of the author"
                  />
                </div>
                <div className={categoriesStyle['categories-card-text']}>
                  <h6>Fabric Sofas</h6>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Categories;
