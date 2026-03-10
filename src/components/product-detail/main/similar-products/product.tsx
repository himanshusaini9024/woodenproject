import WsImage from '@/components/common/WsImage';
import { AppDispatch } from '@/store';
import { addItem, addtoCart } from '@/store/features/cartSlice';
import formatCurrency, { loaderSvg } from '@/utils/common';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Bounce, toast } from 'react-toastify';
import styles from './style.module.scss';

const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface ProductsProps {
  product: any;
  primary_category?: boolean;
}

const Product: React.FC<ProductsProps> = ({
  product,
  primary_category = true,
}) => {
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const perOff = primary_category
    ? (
        ((product.product_detail.price - product.product_detail.special_price) /
          product.product_detail.price) *
        100
      ).toFixed(0)
    : (((product.price - product.special_price) / product.price) * 100).toFixed(
        0
      );

  const handleAddToCartClick = async () => {
    if (isAddedToCart) {
      router.push('/cart');
    } else {
      const item = {
        product_id: product.product_id,
        name: product.name,
        special_price: product.special_price,
        price: product.price,
        quantity: 1,
        flat_off: perOff,
        image: product.image,
        url: product.url,
        productType: product?.furnitureType || '',
        primary_category: product?.primary_category || '',
        sku: product?.sku || product.product_id,
      };
      dispatch(addItem(item));
      const post = {
        quantity: item.quantity?.toString(),
        productId: item.product_id?.toString(),
        comboId: '0',
      };
      dispatch(addtoCart(post));
      setIsAddedToCart(true);
      toast.success(
        <div className={styles['toast-content']}>
          <div className={styles['toast-left']}>
            <WsImage
              src={item?.image}
              customerLoader={false}
              // src={`${imageBaseUrl}${addCoordinatesToImagePath(item.image, 100, 100)}`}
              alt="hoverimg"
              quality={75}
              width={50}
              height={50}
              // loading={'lazy'}
              priority={false}
              key={item?.product_id}
            />
          </div>
          <div className={styles['toast-right']}>
            <span>{item.name} added to cart</span>
            <br />
            <Link href="/cart">Go to cart</Link>
          </div>
        </div>,
        {
          position: 'top-right',
          autoClose: 2000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: 'dark',
          transition: Bounce,
        }
      );
    }
  };

  return (
    <div className="wdCol">
      <div className={styles['fabric-sofas-view-card']}>
        <Link
          href={
            primary_category
              ? `/product/${product.product_detail.url}`
              : `/product/${product.url}`
          }
          className={styles['fabric-sofas-view-img']}
        >
          <WsImage
            src={
              primary_category ? product.product_detail.image : product.image
            }
            customerLoader={false}
            // src={`${imageBaseUrl}${addCoordinatesToImagePath(product.product_detail.image, 750, 650)}`}
            alt="hoverimg"
            quality={75}
            width={500}
            height={500}
            // loading="lazy"
            key={product?.product_id}
            placeholder="blur"
            blurDataURL={loaderSvg}
          />
        </Link>
        <div className={styles['quick-view-hover']}>
          <WsButton
            className="btn btn-primary quickview-btn"
            onClick={handleAddToCartClick}
            // onClick={() => setIsModalOpen(true)}
          >
            {isAddedToCart ? 'Go To Cart' : 'Add to Cart'}
          </WsButton>
        </div>

        <div className={styles['fabric-sofas-view-text']}>
          <Link
            href={
              primary_category
                ? `/product/${product.product_detail.url}`
                : `/product/${product.url}`
            }
          >
            <p>
              {primary_category ? product.product_detail.name : product.name}
            </p>
          </Link>
          <div className={styles['product-price']}>
            {primary_category
              ? formatCurrency(
                  product.product_detail.special_price -
                    (product.product_detail.flat_off || 0)
                )
              : formatCurrency(product.special_price - (product.flat_off || 0))}
            <del className={styles['off-price']}>
              {primary_category
                ? formatCurrency(product.product_detail.price)
                : formatCurrency(product.price)}
            </del>
            {perOff != '0' && (
              <span className={styles['discount-off']}>{perOff}% off</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
