import React, { useEffect, useState } from 'react';
import styles from './style.module.scss';

import CustomLink from '@/components/CustomLink';
import { decodeHTMLEntities } from '@/utils/common';

interface FilterMobileProps {
  data: any;
  slug?: any;
}

const FilterMobile: React.FC<FilterMobileProps> = ({ data, slug }) => {
  const [isOutOfView, setIsOutOfView] = useState(false);

  useEffect(() => {
    const targetdiv = document?.getElementById('category-detail');
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOutOfView(!entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0,
      }
    );

    if (targetdiv) {
      observer.observe(targetdiv);
    }

    return () => {
      if (targetdiv) observer.unobserve(targetdiv);
    };
  }, []);

  const isParent = data?.main_category_path !== '';

  let categoryLists = JSON.parse(data?.related_cat_info);
  categoryLists = isParent
    ? [
      categoryLists[categoryLists.length - 1],
      categoryLists[0],
      ...categoryLists.slice(1, categoryLists.length),
    ]
    : categoryLists;
  return (
    <div className={`bg-white relative border-b border-commonBorder`}>
      <div
        className={`bg-white px-4 py-4 ${isOutOfView ? styles['shrink-h'] : ''}`}
        id="filter-list"
      >
        <ul
          className={`{styles['filter-tab']} inline-block overflow-x-auto whitespace-nowrap overscroll-none`}
        >
          {categoryLists.slice(0, 6).map((category: any, index: number) => (
            <>
              {((isParent && index !== 0) || !isParent) && (
                <li key={index} className="inline-block">
                  <CustomLink
                    href={`/${category.keyword}`}
                    className={`px-2 rounded-radius3 text-center text-secondarytext mr-2 border border-secondary700 w-auto whitespace-normal py-2 block ${slug === category.keyword ? 'bg-primaryBg border-0' : ''
                      }`}
                  >
                    <p
                      className={`text-font14 font-pangrammedium tracking-wide ${slug === category.keyword
                          ? 'text-white'
                          : 'text-secondarytext'
                        }`}
                    >
                      {decodeHTMLEntities(category.name)}
                    </p>
                  </CustomLink>
                </li>
              )}
            </>
          ))}
        </ul>
      </div >
    </div >
  );
};

export default FilterMobile;
