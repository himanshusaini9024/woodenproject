import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import WsImage from '@/components/common/WsImage';
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));
const Offer = dynamic(() => import('@/components/infomation/Offer'));

interface CategoryDescriptionProps {
  name?: any;
  data: any;
  isMobile?: any;
}
const CategoryDescription: React.FC<CategoryDescriptionProps> = ({
  data,
  isMobile,
}) => {
  const sofasets = data.items;
  const length = sofasets?.length;

  return (
    <>
      <section className={styles.sofasetsection}>
        <div className="container-1240">
          <div className="wdRow">
            <div className={`wdCol-lg-12 ${styles['sofaset-heading']}`}>
              <h1 className={styles['title']}>{data?.title}</h1>
              {data.description && (
                <TextExpand content={data.description} isHtml />
              )}
            </div>
          </div>
          <div className={styles.sofasetcontent}>
            <div
              className={`wdRow wdRow-cols-6 wdRow-cols-lg-${(length % 2 ? length + 1 : length) / 2} wdgx-1 `}
            >
              {sofasets?.map((sofaset: any, index: number) => (
                <div className={`wdCol ${styles['category-card']}`} key={index}>
                  <Link
                    href={sofaset.href}
                    className={styles.sofasetcard}
                    id={'sfvs' + sofaset.imgSrc}
                  >
                    <div
                      className={styles.sofasetimg}
                      id={'sfvs' + sofaset.imgSrc}
                    >
                      <figure>
                        <WsImage
                          customerLoader={false}
                          src={sofaset.imgSrc || sofaset.mimage}
                          // src={`${imageBaseUrl?.replaceAll('cache/', '')}${sofaset.imgSrc || sofaset.mimage}`}
                          alt={sofaset.altText}
                          title={sofaset.title}
                          // loading="lazy"
                          quality={75}
                          width={245}
                          height={225}
                        />
                      </figure>
                    </div>
                    <div className={styles.sofasettext}>
                      <p className={styles['category-name']}>
                        {sofaset.title?.replace(/&amp;/g, '&') ?? ''}
                      </p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Offer isMobile={isMobile} />
    </>
  );
};

export default CategoryDescription;
