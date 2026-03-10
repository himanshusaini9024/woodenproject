import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';
import { decodeHTMLEntities } from '@/utils/common';
import React from 'react';
import styles from './style.module.scss';

interface LargeDecoratingProps {
  items: any;
}

const chunkArray = (arr: any[], chunkSize: number) => {
  const result = [];
  for (let i = 0; i < arr.length; i += chunkSize) {
    result.push(arr.slice(i, i + chunkSize));
  }
  return result;
};
const LargeDecoratingMobile: React.FC<LargeDecoratingProps> = ({ items }) => {
  const chunks = chunkArray(items?.items || [], 2);
  return (
    <>
      <section className={styles.exploresofasection} style={items?.style}>
        <div className={styles.exploresofainner}>
          <div className="wdRow ">
            <div className="wdCol-lg-12">
              <div className={styles.exploresofaheading}>
                <div className={styles['subtitle']}>{items.title}</div>
                <p>{items.description}</p>
              </div>
            </div>
          </div>
          <div className={styles.exploresofacontent}>
            {chunks.map((chunk, rowIndex) => (
              <div key={rowIndex} className={styles.row}>
                {chunk.map((list: any, index: number) => (
                  <CustomLink
                    href={list.href}
                    className={styles.exploresofacard}
                    key={index}
                  
                    webengageEvent="Banner Clicked"
                    webengageProps={{
                      bannerIndex: index,
                      "Banner Name": decodeHTMLEntities(list.title),
                      'Banner Category': 'Home Banner set budget',
                      "section": "set budget",
                      Source: 'Home'
                    }}
                  >
                    <div className={styles.exploresofaimg}>
                      <figure>
                        <WsStaticImage
                          src={list.image}
                          alt={list.alt}
                          width={500}
                          height={500}
                          quality={100}
                          // loading="lazy"
                          style={{ width: '100%' }}
                        />
                      </figure>
                    </div>
                    <div className={styles.exploresofatext}>
                      <p className={styles['prices']}>
                        {decodeHTMLEntities(list.title)}
                      </p>
                      <p>{list.label}</p>
                    </div>
                  </CustomLink>
                ))}
              </div>
            ))}
          </div>
          {items.viewMore && (
            <div className={styles.viewmorebtndiv}>
              <CustomLink
                href={items.viewMore}
                className={`${styles['view-all-furni']} btn view-all-btn`}
              >
                View More Categories
                <WsStaticImage
                  src="/images/home-new1/ArrowRight.svg"
                  alt="ArrowRight"
                  width={24}
                  height={20}
                  quality={75}
                //loading="lazy"
                />
              </CustomLink>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default LargeDecoratingMobile;
