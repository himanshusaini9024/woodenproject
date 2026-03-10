import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import WsStaticImage from '@/components/common/WsStaticImage';
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));

interface CategoryDescriptionProps {
  items?: any;
  slug?: any;
}
const BrandDescription: React.FC<CategoryDescriptionProps> = ({
  items,
  slug,
}) => {
  const formatString = (str: string): string => {
    return str
      .replace(/(?:^|\-)\w/g, (match) => match.toUpperCase())
      .replace(/\-/g, ' ');
  };
  return (
    <>
      <div className={styles.categorynemu}>
        <div className="container-1200">
          <ul className={styles.catgnemulist}>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href={`/${slug ? slug : ''}`} className={styles.active}>
                {formatString(slug)}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <section className={styles.sofasetsection}>
        <div className={styles.sofasetinner}>
          <div className="container-fluid ">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles.sofasetheading}>
                  <WsStaticImage
                    src={items.image}
                    alt={items.alt}
                    title={items?.alt}
                    // loading="lazy"
                    quality={100}
                    width={350}
                    height={84}
                  />
                  {items.description && (
                    <TextExpand
                      content={items.description}
                      isHtml
                      className="mx-650"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BrandDescription;
