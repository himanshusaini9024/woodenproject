import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import WsStaticImage from '@/components/common/WsStaticImage';

interface FabricSofasProps {
  // data: React.ReactNode[];
}
const FabricSofas: React.FC<FabricSofasProps> = () => {
  return (
    <>
      <section className={styles.fabricsofasection}>
        <div className={styles.fabricsofainner}>
          <div className="container-1100 ">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles.fabricsofaheading}>
                  <h2>Fabric Sofas</h2>
                  <p>510 Products</p>
                  <div className={styles.textreadmore}>
                    <p>
                      Fabric sofa sets are the perfect addition to the home
                      décor because they never fail to add that extra
                      <span className={styles.readmore}>Read More</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.fabricsofacontent}>
              <div className="wdRow">
                <div className="wdCol-lg-2 wdCol-md-3 wdCol-sm-4 wdCol-6">
                  <a className={styles.fabricsofacard}>
                    <div className={styles.fabricsofaimg}>
                      <Image
                        src="https://images.woodenstreet.de/image/cache/data%2Ffilter-icons%2Fupdated+images2%2F3-seater-fabric-sofa-140x154.jpg"
                        alt="sofa"
                        quality={75}
                        width={140}
                        height={154}
                      />
                      <div className={styles.sofashover}>
                        <WsStaticImage
                          src={'/images/fabric-sofas/fill-tik.svg'}
                          alt="hoverimg"
                          quality={75}
                          width={30}
                          height={30}
                        />
                      </div>
                    </div>
                    <div className={styles.fabricsofatext}>
                      <p>Fabric Sofas</p>
                    </div>
                  </a>
                </div>
                <div className="wdCol-lg-2 wdCol-md-3 wdCol-sm-4 wdCol-6">
                  <a className={styles.fabricsofacard}>
                    <div className={styles.fabricsofaimg}>
                      <Image
                        src="https://images.woodenstreet.de/image/cache/data%2Fhome-temple%2F2-140x154.jpg"
                        alt="sofa"
                        quality={75}
                        width={140}
                        height={154}
                      />
                      <div className={styles.sofashover}>
                        <WsStaticImage
                          src={'/images/fabric-sofas/fill-tik.svg'}
                          alt="hoverimg"
                          quality={75}
                          width={30}
                          height={30}
                        />
                      </div>
                    </div>
                    <div className={styles.fabricsofatext}>
                      <p>3 Seater fabric Sofas</p>
                    </div>
                  </a>
                </div>
                <div className="wdCol-lg-2 wdCol-md-3 wdCol-sm-4 wdCol-6">
                  <a className={styles.fabricsofacard}>
                    <div className={styles.fabricsofaimg}>
                      <Image
                        src="https://images.woodenstreet.de/image/cache/data%2Fhome-temple%2F2-se-140x154.jpg"
                        alt="sofa"
                        quality={75}
                        width={140}
                        height={154}
                      />
                      <div className={styles.sofashover}>
                        <WsStaticImage
                          src={'/images/fabric-sofas/fill-tik.svg'}
                          alt="hoverimg"
                          quality={75}
                          width={30}
                          height={30}
                        />
                      </div>
                    </div>
                    <div className={styles.fabricsofatext}>
                      <p>2 Seater Fabric Sofas</p>
                    </div>
                  </a>
                </div>
                <div className="wdCol-lg-2 wdCol-md-3 wdCol-sm-4 wdCol-6">
                  <a className={styles.fabricsofacard}>
                    <div className={styles.fabricsofaimg}>
                      <Image
                        src="https://images.woodenstreet.de/image/cache/data%2Fhome-temple%2F1-1-1-1-140x154.jpg"
                        alt="sofa"
                        quality={75}
                        width={140}
                        height={154}
                      />
                      <div className={styles.sofashover}>
                        <WsStaticImage
                          src={'/images/fabric-sofas/fill-tik.svg'}
                          alt="hoverimg"
                          quality={75}
                          width={30}
                          height={30}
                        />
                      </div>
                    </div>
                    <div className={styles.fabricsofatext}>
                      <p>1 Seater Fabric Sofas</p>
                    </div>
                  </a>
                </div>
                <div className="wdCol-lg-2 wdCol-md-3 wdCol-sm-4 wdCol-6">
                  <a className={styles.fabricsofacard}>
                    <div className={styles.fabricsofaimg}>
                      <Image
                        src="https://images.woodenstreet.de/image/cache/data%2Ffilter-icons%2Fupdated+images2%2Fl-shape-sofa1-140x154.jpg"
                        alt="sofa"
                        quality={75}
                        width={140}
                        height={154}
                      />
                      <div className={styles.sofashover}>
                        <WsStaticImage
                          src={'/images/fabric-sofas/fill-tik.svg'}
                          alt="hoverimg"
                          quality={75}
                          width={30}
                          height={30}
                        />
                      </div>
                    </div>
                    <div className={styles.fabricsofatext}>
                      <p>L shape fabric sofa</p>
                    </div>
                  </a>
                </div>
                <div className="wdCol-lg-2 wdCol-md-3 wdCol-sm-4 wdCol-6">
                  <a className={styles.fabricsofacard}>
                    <div className={styles.fabricsofaimg}>
                      <Image
                        src="https://images.woodenstreet.de/image/cache/data%2Fnew-filter-icons%2Fupdated-2022%2F3-1-1-sofa-sets-140x154.jpg"
                        alt="sofa"
                        quality={75}
                        width={140}
                        height={154}
                      />
                      <div className={styles.sofashover}>
                        <WsStaticImage
                          src={'/images/fabric-sofas/fill-tik.svg'}
                          alt="hoverimg"
                          quality={75}
                          width={30}
                          height={30}
                        />
                      </div>
                    </div>
                    <div className={styles.fabricsofatext}>
                      <p>3+1+1 Sofa Sets</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FabricSofas;
