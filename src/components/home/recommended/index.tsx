import React from 'react'
import styles from './style.module.scss';
import CustomLink from '@/components/CustomLink';
import { useRecentCategory } from '@/utils/trackRecentProduct';
import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';
export default function Recommended() {
  const recentData = useRecentCategory();
  if (recentData.length < 5) return null;

  return (
    <section className={styles.recommendedsection}>
      <div className="container-fluid">
        <div className="wdRow ">
          <div className="wdCol-lg-12">
            <div className={styles.recommendedheading}>
              <p className={styles.heading}>Recommended For You</p>
              <p>Dive into Your Tailored Selections Today!</p>
            </div>
          </div>
        </div>
        <div className={styles.recommendedcontent}>
          <div className="wdRow">
            {recentData[0] && (
              <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-12 wdCol-12">
                <CustomLink
                  href={`${process.env.NEXT_PUBLIC_BASE_URL}/product/${recentData[0].url}`}
                  className={`${styles.recomcard} ${styles.recomcardbig}`}
                >
                  <div className={`${styles.recomimg} ${styles.recomimgbig}`}>
                    <figure>
                      <WsHttpsImage
                        width={500}
                        height={500}
                        src={recentData[0].image}
                        alt={recentData[0].alt}
                        title={recentData[0].name}
                        quality={75}
                        className={styles.imgreco}
                      />
                    </figure>
                  </div>
                  <div className={styles.recomtext}>
                    <p>{recentData[0].name}</p>
                  </div>
                </CustomLink>
              </div>
            )}
            <div className="wdCol-lg-6 wdCol-md-6 wdCol-sm-12 wdCol-12">
              <div className="wdRow wdgx-md-3 wdgx-2">
                {recentData.slice(1, 5)?.map((item, index) => (
                  <div
                    className="wdCol-lg-6 wdCol-md-6 wdCol-sm-6 wdCol-6"
                    key={index}
                  >
                    <CustomLink
                      href={`${process.env.NEXT_PUBLIC_BASE_URL}/product/${item.url}`}
                      className={styles.recomcard}
                    >
                      <div className={styles.recomimg}>
                        <figure>
                          <WsHttpsImage
                            width={378}
                            height={327}
                            src={item.image}
                            alt={item.alt}
                            title={item.name}
                            quality={75}
                            className={styles.imgreco}
                          />
                        </figure>
                      </div>
                      <div className={styles.recomtext}>
                        <p>{item.name}</p>
                      </div>
                    </CustomLink>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}