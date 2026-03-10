import React from 'react';
import productStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const Productmobile = () => {
  return (
    <>
      <section className={productStyle['section-product']}>
        <div className="container-1240 px-sm-0">
          <div className={productStyle['section-title']}>
            <h2>Popular Picks in Sofa Sets</h2>
          </div>
          <div className={productStyle['product-tab-list']}>
            <ul>
              <li>
                <a
                  className={`${productStyle['active']} ${productStyle['tab-link']} `}
                >
                  All Sofas
                </a>
              </li>
              <li>
                <a className={productStyle['tab-link']}>Wooden Sofas</a>
              </li>
              <li>
                <a className={productStyle['tab-link']}>Fabric Sofa</a>
              </li>
              <li>
                <a className={productStyle['tab-link']}>L Shape Sofa</a>
              </li>
              <li>
                <a className={productStyle['tab-link']}>Sofa Cum Beds</a>
              </li>
              <li>
                <a className={productStyle['tab-link']}>Recliners</a>
              </li>
            </ul>
          </div>
          <div className={productStyle['product-tab-content']}>
            <div
              className={`${productStyle['product-tab-content-details']} ${productStyle['product-tab-content-details-desk']} `}
            >
              <div className={productStyle['product-card']}>
                <a>
                  <div className={productStyle['product-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/product-categories1.png'}
                      width={300}
                      height={267}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={productStyle['product-content']}>
                    <h5>Osbert 3 Seater Curved Sofa</h5>
                    <p className={productStyle['offer-price']}>
                      ₹ 54,999{' '}
                      <span className={productStyle['old-price']}>
                        ₹ 99,999
                      </span>{' '}
                      <span className={productStyle['offer-percent']}>
                        35% OFF
                      </span>
                    </p>
                  </div>
                </a>
              </div>
              <div className={productStyle['product-card']}>
                <a>
                  <div className={productStyle['product-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/product-categories2.png'}
                      width={300}
                      height={267}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={productStyle['product-content']}>
                    <h5>Berlin 3 Seater Sofa</h5>
                    <p className={productStyle['offer-price']}>
                      ₹ 54,999{' '}
                      <span className={productStyle['old-price']}>
                        ₹ 99,999
                      </span>{' '}
                      <span className={productStyle['offer-percent']}>
                        35% OFF
                      </span>
                    </p>
                  </div>
                </a>
              </div>
              <div className={productStyle['product-card']}>
                <a>
                  <div className={productStyle['product-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/product-categories3.png'}
                      width={300}
                      height={267}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={productStyle['product-content']}>
                    <h5>Marriott 3 Seater Wooden Sofa</h5>
                    <p className={productStyle['offer-price']}>
                      ₹ 54,999{' '}
                      <span className={productStyle['old-price']}>
                        ₹ 99,999
                      </span>{' '}
                      <span className={productStyle['offer-percent']}>
                        35% OFF
                      </span>
                    </p>
                  </div>
                </a>
              </div>
              <div className={productStyle['product-card']}>
                <a>
                  <div className={productStyle['product-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/product-categories4.png'}
                      width={300}
                      height={267}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={productStyle['product-content']}>
                    <h5>Henry 3 Seater Sofa (Velvet, Chestnut Bro)</h5>
                    <p className={productStyle['offer-price']}>
                      ₹ 54,999{' '}
                      <span className={productStyle['old-price']}>
                        ₹ 99,999
                      </span>{' '}
                      <span className={productStyle['offer-percent']}>
                        35% OFF
                      </span>
                    </p>
                  </div>
                </a>
              </div>
              <div className={productStyle['product-card']}>
                <a>
                  <div className={productStyle['product-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/product-categories5.png'}
                      width={300}
                      height={267}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={productStyle['product-content']}>
                    <h5>Raiden Wooden Sofa Set with Washable </h5>
                    <p className={productStyle['offer-price']}>
                      ₹ 54,999{' '}
                      <span className={productStyle['old-price']}>
                        ₹ 99,999
                      </span>{' '}
                      <span className={productStyle['offer-percent']}>
                        35% OFF
                      </span>
                    </p>
                  </div>
                </a>
              </div>
              <div className={productStyle['product-card']}>
                <a>
                  <div className={productStyle['product-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/product-categories6.png'}
                      width={300}
                      height={267}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={productStyle['product-content']}>
                    <h5>Parker 3 Seater Sofa</h5>
                    <p className={productStyle['offer-price']}>
                      ₹ 54,999{' '}
                      <span className={productStyle['old-price']}>
                        ₹ 99,999
                      </span>{' '}
                      <span className={productStyle['offer-percent']}>
                        35% OFF
                      </span>
                    </p>
                  </div>
                </a>
              </div>
              <div className={productStyle['product-card']}>
                <a>
                  <div className={productStyle['product-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/product-categories7.png'}
                      width={300}
                      height={267}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={productStyle['product-content']}>
                    <h5>Rhine L-Shaped Sheesham Wood Multifu</h5>
                    <p className={productStyle['offer-price']}>
                      ₹ 54,999{' '}
                      <span className={productStyle['old-price']}>
                        ₹ 99,999
                      </span>{' '}
                      <span className={productStyle['offer-percent']}>
                        35% OFF
                      </span>
                    </p>
                  </div>
                </a>
              </div>
              <div className={productStyle['product-card']}>
                <a>
                  <div className={productStyle['product-img']}>
                    <WsStaticImage
                      src={'/images/sofa-sets/product-categories8.png'}
                      width={300}
                      height={267}
                      alt="Picture of the author"
                    />
                  </div>
                  <div className={productStyle['product-content']}>
                    <h5>Henry L - Shape Right Aligned Corner Sofa</h5>
                    <p className={productStyle['offer-price']}>
                      ₹ 54,999{' '}
                      <span className={productStyle['old-price']}>
                        ₹ 99,999
                      </span>{' '}
                      <span className={productStyle['offer-percent']}>
                        35% OFF
                      </span>
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className={productStyle['product-mobile']}>
              <div className={productStyle['product-tab-content-details']}>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories1.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Osbert 3 Seater Curved Sofa</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories2.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Berlin 3 Seater Sofa</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories3.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Marriott 3 Seater Wooden Sofa</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories4.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Henry 3 Seater Sofa (Velvet, Chestnut Bro)</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories5.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Raiden Wooden Sofa Set with Washable </h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories6.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Parker 3 Seater Sofa</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories7.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Rhine L-Shaped Sheesham Wood Multifu</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories8.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Henry L - Shape Right Aligned Corner Sofa</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
              </div>
              <div className={productStyle['product-tab-content-details']}>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories1.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Osbert 3 Seater Curved Sofa</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories2.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Berlin 3 Seater Sofa</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories3.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Marriott 3 Seater Wooden Sofa</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories4.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Henry 3 Seater Sofa (Velvet, Chestnut Bro)</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories5.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Raiden Wooden Sofa Set with Washable </h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories6.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Parker 3 Seater Sofa</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories7.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Rhine L-Shaped Sheesham Wood Multifu</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
                <div className={productStyle['product-card']}>
                  <a>
                    <div className={productStyle['product-img']}>
                      <WsStaticImage
                        src={'/images/sofa-sets/product-categories8.png'}
                        width={300}
                        height={267}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={productStyle['product-content']}>
                      <h5>Henry L - Shape Right Aligned Corner Sofa</h5>
                      <p className={productStyle['offer-price']}>
                        ₹ 54,999{' '}
                        <span className={productStyle['old-price']}>
                          ₹ 99,999
                        </span>{' '}
                        <span className={productStyle['offer-percent']}>
                          35% OFF
                        </span>
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className={productStyle['bottom-view-all-btn']}>
              <a className={productStyle['product-category-all']}>
                View All Sofas
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Productmobile;
