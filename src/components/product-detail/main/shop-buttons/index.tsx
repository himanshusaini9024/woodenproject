import { useAddToCart } from '@/hooks/useAddToCart';
import { useEnhancedProduct } from '@/hooks/useEnhancedProduct';
import useIsMobile from '@/hooks/useMediaQuery';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import 'react-toastify/dist/ReactToastify.css';
import styles from './style.module.scss';
import { VideoIcon } from 'lucide-react';

interface Props {
  product: any;
  quantity: number;
}

const ShopButtons: React.FC<Props> = ({ product, quantity }) => {
  const router = useRouter();
  const isMobile = useIsMobile();
  const { addToCart } = useAddToCart();
  const enhancedProduct = useEnhancedProduct(product);
  const [isAddedToCart, setIsAddedToCart] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsAddedToCart(false);
  }, [product?.product_id]);


  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 0) {
        setIsVisible(true);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };
  // back-to-top
  // sticky
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    window.addEventListener('scroll', () => setScrollY(window.scrollY));
    return () => window.removeEventListener('scroll', () => setScrollY(0));
  }, []);
  return (
    <>
      <div
        className={`${styles['shopBtn']} ${styles['shop-btn-sticky']} ${scrollY > 2400 && !isMobile ? styles['shopBtn-sticky'] : ''}`}
      >
        <div className="container-fluid">
          {isVisible && !isMobile && (
            <div className={`${styles['shop-btn-inner']}`}>
              <div className={`${styles['shop-btn-left']}`}>
                <button className={styles.scrollButton} onClick={scrollToTop}>
                  <svg
                    className="backtotop-icon"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 20.25V3.75"
                      stroke="#515151"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                    <path
                      d="M5.25 10.5L12 3.75L18.75 10.5"
                      stroke="#515151"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                  Back To product Information
                </button>
              </div>
              <div className="w-[45%] flex justify-end items-center gap-2">
                <button
                  id="button-cart-buy-now"
                  onClick={() => {
                    if (isAddedToCart) {
                      router.push('/cart');
                    } else {
                      addToCart(enhancedProduct, quantity, true);
                      setIsAddedToCart(true);
                    }
                  }}
                  className="w-full max-w-64 px-6 py-2 border border-primaryBg text-primaryBg uppercase text-lg md:text-xl font-pangrammedium rounded-[2px] transition hover:text-[#cf5e25]"
                >
                  {isAddedToCart ? 'Go To Cart' : 'Add to Cart'}
                </button>

                <button
                  id="button-cart"
                  onClick={() => addToCart(enhancedProduct, quantity, false)}
                  className="w-full max-w-60 px-6 py-2 bg-primaryBg border border-primaryBg text-white text-lg md:text-xl uppercase font-pangrammedium rounded-[2px] transition hover:bg-[#cf5e25]"
                >
                  Buy Now
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-evenly lg:justify-between gap-3 p-4 md:px-0">
        <button
          id="button-cart-buy-now"
          onClick={() => {
            if (isAddedToCart) {
              router.push('/cart');
            } else {
              addToCart(enhancedProduct, quantity, true);
              setIsAddedToCart(true);
            }
          }}
          className="w-full md:max-w-80 px-6 py-3 !border border-primaryBg bg-primaryBg text-white uppercase text-base md:text-lg font-pangrammedium rounded-[4px] transition line-clamp-1"
        >
          {isAddedToCart ? 'Go To Cart' : 'Add to Cart'}
        </button>

        <button
          id="button-cart"
          onClick={() => addToCart(enhancedProduct, quantity, false)}
          className="hidden md:block w-full md:max-w-80 px-6 py-3 bg-white text-primaryBg border border-primaryBg text-base md:text-lg uppercase font-pangrammedium rounded-[4px] transition line-clamp-1"
        >
          Buy Now
        </button>
        <button
          onClick={() => window.Popin?.('open')}
          className="w-full flex md:hidden justify-center items-center gap-2 md:max-w-80 px-6 py-3 bg-white text-primaryBg border border-primaryBg text-base md:text-lg uppercase font-pangrammedium rounded-[4px] transition hover:bg-pr line-clamp-1"

        >
          <p className="w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center">
            {/* Replace with any video icon/image */}
            <VideoIcon className="text-white w-5 h-5 fill-white animate-pulse" />
          </p>
          Live Video Call
        </button>
      </div>
    </>
  );
};

export default ShopButtons;
