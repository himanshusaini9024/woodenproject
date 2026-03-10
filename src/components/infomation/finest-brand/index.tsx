import WsFillImage from '@/components/common/WsFillImage';
import CustomLink from '@/components/CustomLink';
import React from 'react';
import Description from './description';
import styles from './style.module.scss';

interface FinestBrandProps {
  items: any;
}
const FinestBrand: React.FC<FinestBrandProps> = ({ items }) => {

  return (
    <>
      <section className={styles.finestbrandsection}>
        <div className="container-fluid">
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={`container-1200 ${styles.finestbrandheading}`}>
                <div className={styles.title}>
                  India's Finest<h2> Online Furniture</h2> Brand
                </div>
                {items?.description && (
                  <Description description={items?.description} />
                )}
              </div>
            </div>
          </div>
          <div className={styles.finestbrandcontent}>
            <div className="wdRow wdgx-lg-4 wdgx-md-3">
              {items?.items?.map((poster: any, index: number) => (
                <div
                  className="wdCol-lg-4 wdCol-md-4 wdCol-sm-6 wdCol-12"
                  key={index}
                >
                  <CustomLink
                    webengageEvent="Banner Clicked"
                    webengageProps={{
                      bannerIndex: index,
                      "Banner Name": poster.alt,
                      'Banner Category': 'Home Banner Home Banner',
                      "section": "Home Banner",
                      Source: 'Home'
                    }}
                    href={poster.href}
                    className={styles.finestbrandcard}
                    aria-label={poster.alt}
                  >
                    <div className={styles.finestbrandimg}>
                      <figure>
                        <WsFillImage
                          src={poster.image}
                          alt={poster.alt}
                          title={poster.alt}
                          //// loading="lazy"
                          quality={100}
                        />
                      </figure>
                    </div>
                  </CustomLink>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FinestBrand;
