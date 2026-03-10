import React from 'react';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';

interface TopBannerProps {
  items?: any;
  slug?: any;
  isMobile?: any;
}

const TopBanner: React.FC<TopBannerProps> = ({
  items,
  slug,
  isMobile,
}) => {
  const item = items[0];

  return (
    <div className='!pt-0 md:pt-[61px]'>
      <section className={styles.sofabannersection}>
        <div className={styles.sofabannerinner}>
          <div className="container-fluid px-sm-0">
            <div className="wdRow">
              <div className="wdCol-lg-12 wdCol-md-12 wdCol-sm-12 wdCol-12">
                <CustomLink href={item.href} className={styles.sofabannerimg}>
                  <WsStaticImage
                    src={`${isMobile ? item.mimage : item.image}?v=${Math.random()}`}
                    alt={item.alt}
                    title={item.title}
                    width={895}
                    height={410}
                    key={slug}
                  />
                </CustomLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TopBanner;
