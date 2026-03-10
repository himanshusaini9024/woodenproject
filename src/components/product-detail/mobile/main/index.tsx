import React, { useEffect, useState } from 'react';
import styles from './style.module.scss';
import WsSidebar from '@/components/common/WsSidebar';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import BankOffers from '../../main/bank-offers';
import OutOfStock from '../../main/out-of-stock';
import BookModal from './booka-visit-modal';
import DeliveryForm from '@/components/product-detail/main/delivery-form';

import EmiCalculatorMobile from './emi-calculator';
import ExtraDiscount from './extra-discount';
import RightSlider from './right-slider';
import NeedHelp from '@/components/product-detail/need-help';

import PriceDetails from '../../main/price-details';
import { openStoreVisitModal } from '@/store/modal/storeVisitModalContainerSlice';
import { useDispatch } from 'react-redux';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import Options from '@/components/product-detail/main/options';
import ProductSliderSection from '@/components/common/ProductSliderSection';
import ProductSold from '@/components/product-detail/main/product-sold';
import ImageSection from '../../Luxe/ImageSection';
import { useUIVariant } from '@/providers/UIVariantContext';
const ProductHeadings = dynamic(() => import('../../main/product-heading'));

const Qty = dynamic(() => import('../../main/qty'));
const ServiceHighlights = dynamic(() => import('../../main/ServiceHighlights'));

const SpecialCombo = dynamic(() => import('../../special-combo'));
const MoreDetails = dynamic(() => import('./more-details'));
const Overview = dynamic(() => import('./overview'));
const ShopButtons = dynamic(() => import('../../main/shop-buttons'));

interface ProductMainmobileProps {
  product: any;
  completeProductDetails: any;
}

const ProductMainmobile: React.FC<ProductMainmobileProps> = ({
  product,
  completeProductDetails,
}) => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quantity, setQuantity] = useState<number>(1);
  const { name, star, rating, product_id, orderCount } = product;
  const handleCloseModal = () => setIsModalOpen(false);
  const handleToggle = () => {
    setShowModal2(false);
  };

  const [isModalOpen2, setShowModal2] = useState(false);
  const [hasScrolledOnce, setHasScrolledOnce] = useState(false);

  const handleQuantityChange = (newQuantity: number) => {
    setQuantity(newQuantity);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      if (scrollPosition > 500 && !hasScrolledOnce) {
        const storeVisit = sessionStorage.getItem('storeVisit');
        if (!storeVisit) {
          setShowModal2(true);
          setHasScrolledOnce(true);
          sessionStorage.setItem('storeVisit', 'true');
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasScrolledOnce]);

  const dispatch = useDispatch();
  const handleBookNowClick = () => {
    dispatch(openStoreVisitModal());
  };

  useEffect(() => {
    if (isModalOpen2) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen2]);
  const { isopenImageUI } = useUIVariant();
 

  return (
    <>
      {isopenImageUI ?
        <div className='bg-white border-t'>
          <ProductHeadings
            name={name}
            star={star}
            rating={rating}
            productId={product_id}
            count={orderCount}
          />
          <ImageSection product={product} />
          <ProductSold count={orderCount} />
        </div> :
        <>
          <div className={styles['productFlex']}>
            <div className={`bg-white ${styles['product-main']}`}>
              <RightSlider product={product} key={router.asPath} />
            </div>
          </div>
          <ProductSold count={orderCount} />
          <ProductHeadings
            name={name}
            star={star}
            rating={rating}
            productId={product_id}
            count={orderCount}
          />
        </>
      }

      <div className={styles['productFlex']}>
        <Options product={product} />

        {/* {product?.special_price - (product?.flat_off || 0) > 2000 && (
          <>
            <SnapmintLoader />          
            <SnapmintCard
              effectivePrice={product?.special_price - (product?.flat_off || 0)}
            />
          </>
        )} */}

        <PriceDetails product={product} />

        <BankOffers
          product={product}
          completeProductDetails={completeProductDetails}
        />
        <div className="my-3 bg-white">
          {product.quantity > 0 && <DeliveryForm product={product} />}
        </div>

        <div className="bg-white py-2 shadow md:shadow-none">
          {product.quantity > 0 ? (
            <>
              <Qty product={product} onQuantityChange={handleQuantityChange} />
              <ShopButtons product={product} quantity={quantity} />
            </>
          ) : (
            <OutOfStock product={product} />
          )}
        </div>

        <ServiceHighlights warranty={product?.warranty} />

        {product?.comboProductDetails?.length > 0 && (
          <SpecialCombo data={product} />
        )}

        {product.similarProductDetails?.length > 0 &&
          product.combop?.length > 0 && (
            <ExtraDiscount product={product} quantity={quantity} />
          )}
        <NeedHelp />

        <ProductSliderSection
          title={`Visually Similar ${product.primary_category}`}
          products={completeProductDetails?.similarProductDetails}
        />
        <Overview product={product} />
        <MoreDetails
          product={product}
          completeProductDetails={completeProductDetails}
        />
        <ProductSliderSection
          title={`People Who Purchased This Also Bought`}
          products={completeProductDetails?.frequentlyBoughtTogetherResult}
        />
      </div>
      <WsSidebar
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        mainSideBarClass={[`filter-mobile-sidebar`, 'emi-payment-modal']}
        title={'Easy EMI Payment Options'}
        link={{
          title: 'T&C',
          href: '/no-cost-emi-offer-terms-and-conditions',
        }}
      >
        <EmiCalculatorMobile price={product.special_price - product.flat_off} />
      </WsSidebar>

      <Sheet open={isModalOpen2} onOpenChange={handleToggle} modal={true}>
        <SheetContent side="bottom" className="rounded-t-xl p-3">
          <BookModal
            handleFastClose={handleToggle}
            isOpen={isModalOpen2}
            product={product}
            onBookNowClick={handleBookNowClick}
          />
        </SheetContent>
      </Sheet>
    </>
  );
};

export default ProductMainmobile;
