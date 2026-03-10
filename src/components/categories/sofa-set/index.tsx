import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));

interface SofaSetProps {
  name?: any;
  data: any;
}
const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const SofaSet: React.FC<SofaSetProps> = ({ name, data }) => {
  const sofasets = data.items;
  const length = sofasets?.length;

  return (
    <>
      <section className={styles.sofasetsection}>
        <div className={styles.sofasetinner}>
          <div className="container-1200 ">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles.sofasetheading}>
                  <h2>{name ?? 'Sofa Set'}</h2>
                  {data.description && (
                    <TextExpand content={data.description} isHtml />
                  )}
                </div>
              </div>
            </div>

            <div className={styles.sofasetcontent}>
              <div
                className={`wdRow wdRow-cols-2 wdRow-cols-sm-2 wdRow-cols-md-3 wdRow-cols-lg-${(length % 2 ? length + 1 : length) / 2} wdgx-1`}
              >
                {sofasets?.map((sofaset: any, index: number) => (
                  <div className="wdCol" key={index}>
                    <Link
                      href={sofaset.href}
                      className={styles.sofasetcard}
                      id={'sfvs' + sofaset.imgSrc}
                    >
                      <Image
                        src={`${imageBaseUrl?.replaceAll('cache/', '')}${sofaset.imgSrc || sofaset.mimage}`}
                        alt={sofaset.altText}
                        title={sofaset.title}
                        // loading="lazy"
                        quality={100}
                        width={198}
                        height={168}
                      />
                      <div className={styles.sofasettext}>
                        <h4>{sofaset.title?.replace(/&amp;/g, '&') ?? ''}</h4>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SofaSet;
