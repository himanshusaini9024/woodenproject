import React from 'react';
import MainCard from './MainCard';
import SortBy from './SortBy';
import styles from './style.module.scss';
import ProductCategoryMobile from './mobile/ProductCategoryMobile';

interface ProductCardProps {
  productData?: any[]; // You can add a more specific type here
  setSortBy: (sort: string) => void;
  sortBy: string;
  isMobile: boolean;
  onProductClick: (url: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  productData = [],
  setSortBy,
  sortBy,
  isMobile,
  onProductClick
}) => {
  return (
    <>
      {isMobile ? (
        <ProductCategoryMobile
          productData={productData}
          onProductClick={onProductClick}
        
        />
      ) : (
        <section
          id="ws-category-products"
          className={`${styles['fabric-sofas-view-section']} w-full md:w-3/4 lg:block`}
        >
          <SortBy setSortBy={setSortBy} sortBy={sortBy} />
          <div className={`wdRow wdg-3 wdRow-cols-${3} pt-1`}>
            {productData?.map((product: any) => (
              <MainCard
                product={product}
                key={product?.uniqueId}
                onProductClick={onProductClick}
               />
            ))}
          </div>
        </section>
      )}
    </>
  );
};

export default ProductCard;
