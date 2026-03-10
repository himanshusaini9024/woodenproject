import { useAddToCart } from '@/hooks/useAddToCart';
import { useEnhancedProduct } from '@/hooks/useEnhancedProduct';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import 'react-toastify/dist/ReactToastify.css';
import styles from './style.module.scss';

interface Props {
  product: any;
  quantity: number;
}

const ShopButtons: React.FC<Props> = ({ product, quantity }) => {
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  // const cart = useSelector((state: RootState) => state.cart);
  const router = useRouter();
  const isOutOfStock = product.quantity <= 0;


  useEffect(() => {
    setIsAddedToCart(false);
  }, [product]);
  const { addToCart } = useAddToCart();

  // const handleAddToCartClick = async () => {
  //   if (isAddedToCart) {
  //     router.push('/cart');
  //   } else {
  //     const item = {
  //       product_id: product.product_id,
  //       name: product.name,
  //       special_price: product.special_price,
  //       price: product.price,
  //       quantity: quantity,
  //       flat_off: product.flat_off,
  //       image: product.image,
  //       url: product.url,
  //     };
  //     dispatch(addItem(item));
  //     const post = {
  //       quantity: item.quantity?.toString(),
  //       productId: item.product_id?.toString(),
  //       comboId: '0',
  //     };
  //     dispatch(addtoCart(post));
  //     toast.success(
  //       <div className={styles['toast-content']}>
  //         <div className={styles['toast-right']}>
  //           <span className='block'>{item.name}</span>
  //           <Link href="/cart" className='underline mt-1 block'>Go to cart</Link>
  //         </div>
  //       </div>,
  //       {
  //         position: 'top-right',
  //         autoClose: 2000,
  //         hideProgressBar: true,
  //         closeOnClick: true,
  //         pauseOnHover: true,
  //         draggable: true,
  //         progress: undefined,
  //         theme: 'dark',
  //         transition: Bounce,
  //       }
  //     );
  //     setIsAddedToCart(true);
  //   }
  // };
  const enhancedProduct = useEnhancedProduct(product);




  return (
    <div className={styles.shopBtn}>
      {isOutOfStock ? (
        <button
          className={`${styles.buyNow} ${styles.buttonBuyNow} !bg-gray-400 cursor-not-allowed`}
          disabled
        >
          Add to Cart
        </button>
      ) :
        <button
          className={`${styles.buyNow} ${styles.buttonAddCart} !bg-primaryBg`}
          id="button-cart-buy-now"
          onClick={() => {
            if (isAddedToCart) {
              router.push('/cart');
            } else {
              addToCart(enhancedProduct, quantity, true);
              setIsAddedToCart(true);
            }
          }}
        >
          {isAddedToCart ? 'Go To Cart' : 'Add to Cart'}
        </button>}
      {isOutOfStock ? (
        <button
          className={`${styles.buyNow} ${styles.buttonBuyNow} !bg-gray-400 cursor-not-allowed`}
          disabled
        >
          Buy Now
        </button>
      ) : <Link
        href="/cart"
        className={`${styles.buyNow} ${styles.buttonBuyNow} !bg-primaryBg`}
        id="button-cart"
        onClick={() => {
          addToCart(enhancedProduct, quantity, false);
        }}
      >
        Buy Now
      </Link>}
      {/* 
        <ToastContainer
          position="top-right"
          autoClose={500000}
          hideProgressBar
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          transition={Bounce}
        /> */}
    </div>
  );
};

export default ShopButtons;
