import React from 'react';
import dynamic from 'next/dynamic';

import styles from './style.module.scss';
import 'react-toastify/dist/ReactToastify.css';
const Detail = dynamic(() => import('./detail'));
const BrandProducts = dynamic(() => import('./products'));
const OffersMobile = dynamic(() => import('./mobile/offers'));
const NearestStore = dynamic(() => import('./mobile/nearest-store'));
import PopularCategory from '@/components/category/mobile/popular-category';
// const CategoryFooterMobile = dynamic(() => import('./mobile/category-filter'));
// const CategoryProductsMob = dynamic(() => import('./mobile/category-products'));
const FindYouLookingFor = dynamic(
  () => import('@/components/category/find-you-looking-for')
);

interface CategoryProps {
  slug?: string;
  data?: any; // You can replace `any` with a more specific type if you know the shape of `data`
  id?: string;
  type?: string;
  count?: number;
  search?: string;
  isMobile?: boolean;
  brandName?: string;
  isLoading: boolean;
}

const Brand: React.FC<CategoryProps> = ({
  data,
  isMobile,
  isLoading,
  search,
  // slug,
}) => {
  // const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
  const brands: any[] = [];
  const categories: any[] = [];
  data?.forEach((a: any) => {
    if (!categories.find((x: any) => a.category.category_id === x.category_id))
      a.category.name !== 'Wall Decor' &&
        a.category.name !== 'Home Decor' &&
        categories.push(a.category);
    if (a.brand?.trim() !== '' && !brands.includes(a.brand))
      brands.push(a.brand);
  });
  return (
    <>
      {isMobile ? (
        <>
          <div className={styles['category-wrapper']}>
            {!isLoading && (
              <Detail count={data.length} search={search} data={categories} />
            )}
            {/* <div className="category-main">
              <CategoryProductsMob categoryData={data} slug={slug} />
            </div> */}
            <PopularCategory />
            <NearestStore />
            <OffersMobile />
            {/* <CategoryFooterMobile data={data} slug={slug} /> */}
          </div>
        </>
      ) : (
        <>
          <section className={styles.fabricsofasection}>
            <div className={styles.fabricsofainner}>
              <div className="container-1100">
                {!isLoading && (
                  <Detail
                    search={search}
                    data={categories}
                    count={data.length}
                  />
                )}
              </div>
            </div>
          </section>

          <div className="category-main">
            <BrandProducts
              brands={brands}
              isLoading={isLoading}
              categories={categories}
              categoryData={{ products: data }}
            />
          </div>

          <FindYouLookingFor data={data} />
        </>
      )}
    </>
  );
};

export default Brand;
