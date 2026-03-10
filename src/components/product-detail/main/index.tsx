import MainDetail from '@/components/product-detail/main/main-detail';
import RightSlider from '@/components/product-detail/main/right-slider';
import styles from '@/components/product-detail/main/style.module.scss';
import { useUIVariant } from '@/providers/UIVariantContext';
import ImageSection from '../Luxe/ImageSection';
interface ProductMainProps {
  product: any;
  completeProductDetails: any;
}

const ProductMain: React.FC<ProductMainProps> = ({ product, completeProductDetails }) => {
  const { isopenImageUI } = useUIVariant();
  return (
    <div>
      <div className={`${styles['productFlex']} ${styles['visible']} !flex-nowrap gap-6`} data-productid={product.product_id}>
        {isopenImageUI ? <div className={`${styles['product-main']} !w-[54%]`}>
          <ImageSection product={product} />
        </div> :
          <div className={`${styles['product-main']} !w-[54%]`}>
            <RightSlider product={product} />
          </div>}

        <div className={`${styles['mainDetail']} !w-[44%]`}>
          <MainDetail product={product} completeProductDetails={completeProductDetails} />
        </div>
      </div>
    </div>
  );
};

export default ProductMain;
