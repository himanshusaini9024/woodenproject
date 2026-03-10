import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { decodeHTMLEntities } from '@/utils/common';
import CustomLink from '@/components/CustomLink';
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));

interface CategoryDescriptionProps {
  name?: any;
  data?: any;
}
// const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const CategoryDescription: React.FC<CategoryDescriptionProps> = () => {
  const data = {
    title: 'Mattress and Bedding',
    description:
      'A night of comfortable sleep is directly proportional to a comfortable mattress. The plush, fluffiness, health benefits, etc. factors are responsible for initiating a bed that is always snugly. With this, the bed can be inviting and attractive too, if it is quoted with stylish bedding like bed sheets and quilts. WoodenStreet has commenced a range of mattress and bedding that are truly worthwhile for a beautiful and dutiful bedroom. Swipe below to have a glance at the same!',
    categories: [
      {
        name: 'Single Size Mattress',
        url: 'single-bed-mattress',
        image: '/images/matters/icon1.jpg',
        alt: 'Buy Online Single Size Mattress',
      },
      {
        name: 'King Size Mattress',
        url: 'king-size-mattress',
        image: '/images/matters/icon3.jpg',
        alt: 'Buy Online King Size Mattress',
      },
      {
        name: 'Queen Size Mattress',
        url: 'queen-size-mattress',
        image: '/images/matters/icon2.jpg',
        alt: 'Buy Online Queen Size Mattress',
      },
      {
        name: 'Double Size Mattress',
        url: 'double-bed-mattress',
        image: '/images/matters/icon4.jpg',
        alt: 'Buy Online Double Size Mattress',
      },
      {
        name: 'Pillow',
        url: 'pillow',
        image: '/images/matters/icon5.jpg',
        alt: 'Buy Online Pillow',
      },
      {
        name: 'Mattress Protectors',
        url: 'mattress-protectors',
        image: '/images/matters/icon6.jpg',
        alt: 'Buy Online Mattress Protectors',
      },
      {
        name: 'Mattress Toppers',
        url: 'mattress-toppers',
        image: '/images/matters/icon7.jpg',
        alt: 'Buy Online Mattress Toppers',
      },
      {
        name: 'Bed Wedges',
        url: 'wedge-pillow',
        image: '/images/matters/icon8.jpg',
        alt: 'Buy Online Bed Wedges',
      },
      {
        name: 'Foldable Mattresses',
        url: 'foldable-mattresses',
        image: '/images/matters/icon9.jpg',
        alt: 'Buy Online Foldable Mattresses',
      },
      {
        name: 'Baby Mattress',
        url: 'baby-mattress',
        image: '/images/matters/icon10.jpg',
        alt: 'Buy Online Baby Mattress',
      },
    ],
  };

  const sofasets = data.categories;
  const length = sofasets?.length;

  return (
    <>
      <section className={styles.sofasetsection}>
        <div className={styles.sofasetinner}>
          <div className="container-fluid ">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles.sofasetheading}>
                  <h1>{data.title ?? 'Sofa Set'}</h1>
                  {data.description && (
                    <TextExpand
                      content={data.description}
                      isHtml
                      className="mx-650"
                    />
                  )}
                </div>
              </div>
            </div>

            <div className={styles.sofasetcontent}>
              <div
                className={`wdRow wdRow-cols-3 wdRow-cols-sm-2 wdRow-cols-md-3 wdRow-cols-lg-${length > 9 ? length / 2 : 6} wdgx-1`}
              >
                {sofasets?.map((sofaset: any, index: number) => (
                  <div className="wdCol" key={index}>
                    <CustomLink
                      href={sofaset.url}
                      className={styles.sofasetcard}
                    >
                      <Image
                        src={sofaset.image}
                        alt={sofaset.alt}
                        title={sofaset.title}
                        quality={100}
                        width={198}
                        height={168}
                      />
                      <h4 className={styles.sofasettext}>
                        {decodeHTMLEntities(sofaset.name) ?? ''}
                      </h4>
                    </CustomLink>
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

export default CategoryDescription;
