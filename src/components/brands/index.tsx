import React, { useEffect } from 'react';
import FindYouLookingFor from '../category/find-you-looking-for';
import CitysliderMobile from '../category/mobile/City-Slider/Cityslider';
import Detail from './detail';
import CategoryFooterMobile from './mobile/category-filter';
import CategoryProductsMob from './mobile/category-products';
import NearestStore from './mobile/nearest-store';
import OffersMobile from './mobile/offers';
import BrandProducts from './products';
import PopularCategory from '../category/mobile/popular-category';

interface CategoryProps {
  slug?: string;
  data?: any;
  id?: string;
  type?: string;
  isMobile?: boolean;
  brandName?: string;
  loading?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
}

const Brand: React.FC<CategoryProps> = ({
  data,
  isMobile,
  slug,
  loading = false,
  hasMore = true,
  onLoadMore,
}) => {
  useEffect(() => {
    if (!isMobile || !onLoadMore || !hasMore) return;
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - 500 &&
        !loading
      ) {
        onLoadMore();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading, hasMore, isMobile, onLoadMore]);

  return (
    <>
      {isMobile ? (
        <div className={`styles['category-wrapper'] brandpage`}>
          <Detail brandDetails={data?.brandDetails} productCount={data?.count} />
          <div className="category-main">
            <CategoryProductsMob categoryData={data} slug={slug} />
          </div>
          <PopularCategory />
          <CitysliderMobile />
          <NearestStore />
          <OffersMobile />
          <CategoryFooterMobile data={data} slug={slug} />
        </div>
      ) : (
        <>
          <section className='py-5'>
            <div className=''>
              <div className="container-1200">
                <Detail brandDetails={data?.brandDetails} productCount={data?.count} />
              </div>
            </div>
          </section>
          <div className="category-main">
            <BrandProducts
              categoryData={data}
              slug={slug}
              loading={loading}
              hasMore={hasMore}
              onLoadMore={onLoadMore}
            />
          </div>
          <FindYouLookingFor data={data} />
        </>
      )}
    </>
  );
};

export default Brand;
