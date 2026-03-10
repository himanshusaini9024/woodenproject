import React, { useEffect, useState } from 'react';
import {
  addCoordinatesToImagePath,
  decodeHTMLEntities,
} from '../../../utils/common';
import CategoryCard from './CategoryCard';

interface ChildCategoryProps {
  data: any;
  isMobile?: boolean;
}

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL!;
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL!;
const bucketBaseUrl = process.env.NEXT_PUBLIC_IMAGE_S3_BUCKET_BASE_URL!;

const ChildCategory: React.FC<ChildCategoryProps> = ({ data, isMobile }) => {
  const [isOutOfView, setIsOutOfView] = useState(false);
  const isParent = !!data?.main_category_path;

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


  let categoryList: any[] = [];
  try {
    categoryList = JSON.parse(data?.related_cat_info || '[]') || [];
  } catch (err: any) {
    console.error(
      'Invalid JSON in related_cat_info',
      err.message,
      data?.category_id
    );
  }

  if (categoryList.length === 0) return null;

  const filteredCategoryList = isParent ? categoryList.slice(0, 5) : categoryList.slice(0, 6)

  if (filteredCategoryList.length === 0) return null;

  return (
    <div className={`mt-0 !md:mt-5 md:pt-5 pt-4 border-0 w-full md:w-10/12 mx-auto md:border-t px-[15px] pr-5 border-secondary200 bg-white justify-start flex items-center mb-0 md:px-0 md:mb-7 min-h[190px]  ${isMobile && isOutOfView && 'shrink-h'}`}>
      <div className="w-full md:w-11/12 md:min-h-36">
        <div className={`${!isMobile && 'wdRow wdRow-cols-6'} pl-0 !ml-0 border-commonBorder md:ml-0 relative items-center justify-center`}>
          {isMobile ? (
            <ul className="block overflow-y-hidden overflow-x-auto whitespace-nowrap p-0 scrollbar-hide">
              {isParent &&
                <li className="inline-block mr-2">
                  <CategoryCard
                    key={`view-all`}
                    href={`${baseUrl}/${data.main_category_path}`}
                    imageSrc={`${bucketBaseUrl}/images/category-new/view-all.jpg`}
                    altText={`View All ${data?.name} `}
                    title="View All"
                    isActive={data?.keyword == data.main_category_path}
                    isMobile={isMobile}
                  />
                </li>
              }
              {filteredCategoryList?.map((category: any, index: number) => {
                const isSelected = data?.category_id == category.category_id;

                return (
                  <li
                    key={index}
                    className="inline-block mr-2"
                    ref={el => {
                      if (isMobile && isSelected && el) {
                        setTimeout(() => {
                          el.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
                        }, 100);
                      }
                    }}
                  >
                    <CategoryCard
                      key={`category-${index}`}
                      href={`${baseUrl}/${category.keyword}`}
                      imageSrc={`${imageBaseUrl}${addCoordinatesToImagePath(category.filter_image, 140, 154)}`}
                      altText={category.alt}
                      title={decodeHTMLEntities(category.name)}
                      isActive={isSelected}
                      isMobile={isMobile}
                    />
                  </li>
                );
              })}
            </ul>
          ) : (
            <>
              {isParent &&
                <CategoryCard
                  key={`view-all`}
                  href={`${baseUrl}/${data.main_category_path}`}
                  imageSrc={`${bucketBaseUrl}/images/category-new/view-all.jpg`}
                  altText={`View All ${data?.name} `}
                  title="View All"
                  isActive={data?.keyword == data.main_category_path}
                />
              }

              {filteredCategoryList?.map((category: any, index: number) => {
                // Parent view-all

                return (
                  <CategoryCard
                    key={`category-${index}`}
                    href={`${baseUrl}/${category.keyword}`}
                    imageSrc={`${imageBaseUrl}${addCoordinatesToImagePath(category.filter_image, 140, 154)}`}
                    altText={category.alt}
                    title={decodeHTMLEntities(category.name)}
                    isActive={data?.category_id == category.category_id}
                  />
                );
              })}
            </>
          )}

        </div>
      </div>

    </div>
  );
};

export default ChildCategory;