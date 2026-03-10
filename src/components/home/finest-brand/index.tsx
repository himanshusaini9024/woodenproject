import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useSelector } from 'react-redux';
import { getRequestedSettings } from '@/store/features/commonSlice';
import { getSettingByKeyValue, updateImageVersion } from '@/utils/common';
import WsStaticImage from '@/components/common/WsStaticImage';
import WsFillImage from '@/components/common/WsFillImage';
// import Description from './description';

const Description = dynamic(() => import('./description'), { ssr: false });

interface FinestBrandProps {
  data: any;
}
const FinestBrand: React.FC<FinestBrandProps> = ({ data }) => {
  const requestedSettings = useSelector(getRequestedSettings);
  const imgVer = getSettingByKeyValue(requestedSettings, 'config_imgvrsn');
  data.items = updateImageVersion(data?.items, 'v', imgVer);
  return (
    <>
      <section className={styles.finestbrandsection}>
        <div className="container-fluid">
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.finestbrandheading}>
                <div className={styles.title}>
                 <h2> India's Finest Online Furniture Brand</h2>
                </div>
                <Description description={data?.description} />
              </div>
            </div>
          </div>
          <div className={styles.finestbrandcontent}>
            <div className="wdRow wdgx-lg-4 wdgx-md-3">
              {data?.items?.map((poster: any, index: number) => (
                <div
                  className="wdCol-lg-4 wdCol-md-4 wdCol-sm-6 wdCol-12"
                  key={index}
                >
                  <Link
                    href={poster.href}
                    className={styles.finestbrandcard}
                    aria-label={poster.ariaLabel}
                  >
                    <div className={styles.finestbrandimg}>
                      <figure>
                        {/* <WsStaticImage
                            src={poster.imgSrc}
                            alt={poster.alt}
                            title={poster.title}
                            width={585}
                            height={508}
                            quality={75}
                           // loading="lazy"
                          /> */}
                        <WsFillImage
                          src={poster.imgSrc}
                          alt={poster.alt}
                          title={poster.title}
                          // width={585}
                          // height={508}
                          // quality={100}
                          // loading="lazy"
                        />
                      </figure>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className={styles.seasonsection}>
        <div className={styles.seasoninner}>
          <div className="container-fluid">
            <div className={styles.seasonimg}>
              <Link href="/offline-furniture-store">
                <WsStaticImage
                  quality={75}
                  // loading="lazy"
                  width={1827}
                  height={206}
                  alt=""
                  src={`/images/offer/strip-furniture.jpg`}
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FinestBrand;
