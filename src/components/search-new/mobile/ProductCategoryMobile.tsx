import React from 'react';
import MainCard from '../MainCard';
import styles from './style.module.scss';
import { gridView } from '@/store/features/viewColumnSlice';
import { useSelector } from 'react-redux';

export default function ProductCategoryMobile({
  productData,
  onProductClick
}: {
  productData: any;
  onProductClick:any
}) {
  const isGridView = useSelector(gridView);
  return (
    <section
      id="ws-category-products"
      className={styles['fabric-sofas-view-section']}
    >
      <div className={styles['fabric-sofas-view-content']}>
        <div
          className={`wdRow ${isGridView ? 'wdRow-cols-1' : 'wdRow-cols-2'} wdg-1`}
        >
          {productData?.map((product: any) => {
            return <MainCard product={product} key={product?.uniqueId}  onProductClick={onProductClick}/>
            ;
          })}
        </div>
      </div>
    </section>
  );
}
