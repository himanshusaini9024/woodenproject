// WSInfoSection.tsx

import dynamic from 'next/dynamic';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useAddToCart } from '@/hooks/useAddToCart';
import { AppDispatch, RootState } from '@/store';
import {
  setQuantities,
  updateQuantity,
} from '@/store/features/customSetQuantitiesSlice';
import formatCurrency, {
  calculateEMI,
  decodeHTMLEntities,
  parseHtml,
} from '@/utils/common';
import EmiCalculatorMobile from '../mobile/main/emi-calculator';
import { AddToCartInput } from '../special-combo';
import styles from './style.module.scss';
const QtyInc = dynamic(() => import('@/components/common/qty-inc'));
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
interface CreateOwnSetProps {
  data?: any;
}

const CreateOwnSet: React.FC<CreateOwnSetProps> = ({ data }) => {


  const [added, setadded] = useState(false);
  const [buyClick, setBuy] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { quantities, totalPrice, totalDiscount, c_displaysetname } =
    useSelector((state: RootState) => state.customSetQuantities);
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const { addToCart } = useAddToCart();

  const { product_id, customSofaSetProducts } = data;

  useEffect(() => {
    if (customSofaSetProducts) {
      const initialQuantities = customSofaSetProducts.map((product: any) => ({
        product_id: product.product_id,
        quantity: product.product_id == product_id ? 1 : 0,
        price: product.price,
        special_price: product.special_price,
        displaysetname: product.displaysetname,
        url: product.url,
        image: product.image,
        flat_off: product.flat_off,
        name: product.name,
      }));

      dispatch(setQuantities(initialQuantities));
    }
  }, [product_id, customSofaSetProducts, dispatch]);

  const handleQuantityChange = (index: number, quantity: number) => {
    const currentQty = quantities?.[index]?.quantity;

    if (currentQty === quantity || quantity == null) return;
    setBuy(false);
    setadded(true);
    dispatch(updateQuantity({ index, quantity }));
  };

  const buyCartSets = () => {
    quantities.map(async (product: any) => {
      if (product.quantity > 0) {
        const item: AddToCartInput = {
          product_id: product.product_id,
          name: product.name,
          special_price: product.special_price,
          price: product.price,
          quantity: product.quantity,
          flat_off: product.flat_off,
          image: product.image,
          url: product.url,
          comboId: product.comboId || '0',
        };

        addToCart(item, product.quantity, false);
      }
    });
  };

  const checkSetDiscountAvailable = () => {
    const { furniture_type, customSofaSetProducts } = data;
    if (furniture_type !== 4 || !Array.isArray(customSofaSetProducts)) return false;
    const productCount = customSofaSetProducts.length;
    if (productCount === 0 || productCount >= 4) return false;
    const materialTypes = customSofaSetProducts.map(p => p.material_type);
    const allowedTypes = ['ZFG1', 'ZFG2', 'ZFG4'];
    const allValid = materialTypes.every(type => allowedTypes.includes(type));
    const allSame = new Set(materialTypes).size === 1;
    return allValid && allSame;
  };
  if (!checkSetDiscountAvailable()) {
    return null;
  }
  return (
    <>
      <section className={styles['choose-set-section']}>
        <div className="container-fluid px-sm-0">
          <div
            className={`${styles['choose-set']} ${styles['customSet']}`}
            id="customSet"
          >
            <p
              className={`${styles['heading-product']} ${styles['product-Choose']}`}
            >
              Create your own set
            </p>
            <div className={styles['choose']}>
              <div className="wdRow ">
                <div className="wdCol-xl-8 wdCol-lg-9 wdCol-md-12 wdCol-12 px-sm-0">
                  <ul className={`${styles['list']} ${styles['createSets']}`}>
                    {data.customSofaSetProducts.map(
                      (product: any, inx: number) => (
                        <li
                          className={`${styles['own-set']} ${quantities.length && quantities[inx]?.quantity > 0 ? styles['active'] : ''}`}
                          key={inx}
                        >
                          <Image
                            quality={75}
                            // loading="lazy"
                            width={248}
                            height={200}
                            src={`${imageBaseUrl?.replaceAll('cache/', '')}${product.icon}`}
                            alt={product.name}
                          />
                          <p className={styles['heading']}>
                            {product.displaysetname
                              ? product.displaysetname
                              : parseHtml(decodeHTMLEntities('&nbsp;'))}
                            <span className={styles['price']}>
                              {formatCurrency(product.special_price)}
                            </span>
                          </p>

                          <QtyInc
                            onQuantityChange={(quantity) =>
                              handleQuantityChange(inx, quantity)
                            }
                            defaultValue={
                              product.product_id == data.product_id ? 1 : 0
                            }
                          />
                        </li>
                      )
                    )}
                  </ul>
                </div>
                <div className="wdCol-xl-4 wdCol-lg-3 wdCol-md-12 wdCol-12 px-sm-0 !my-auto">
                  <div
                    className={`${styles['choose-price']}`}
                  >
                    <p className={styles['title-set']}>Custom Set</p>
                    <span id="CustomChooseSetName" className={styles['lead']}>
                      {c_displaysetname !== ''
                        ? `${c_displaysetname} Seater`
                        : 'Select Any One'}
                    </span>
                    {c_displaysetname !== '' && (
                      <>
                        <p className={styles['retail-price']}>
                          {formatCurrency(totalPrice)}{' '}
                          <del className={styles['offprice']}>
                            {formatCurrency(totalPrice + totalDiscount)}
                          </del>
                        </p>
                        <p className={styles['green-text']}>
                          You Saved {formatCurrency(totalDiscount)}
                        </p>
                      </>
                    )}
                    <div
                      className={`${styles['BuyTogether']} ${styles['shop-btn']}`}
                    >
                      <div className={styles['total-combo']}>
                        <span
                          className={`${styles['buy-now']} ${c_displaysetname !== '' ? '' : styles['disabled']}`}
                          id="button-cartSets"
                          onClick={buyCartSets}
                        >
                          {!added
                            ? 'Create Your Own Set'
                            : !buyClick
                              ? 'Buy This Set'
                              : 'Set Added To Cart'}
                        </span>
                        {c_displaysetname !== '' && (
                          <p
                            className={styles['EMIFrom']}
                            onClick={() => setIsModalOpen(true)}
                          >
                            <small>EMI</small> Starting From
                            <span className={styles['comboEmi']}>
                              {formatCurrency(calculateEMI(totalPrice, 13, 12))}
                            </span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WsSidebar
        mainSideBarClass={[`filter-mobile-sidebar`, 'emi-payment-modal']}
        title={'Easy EMI Payment Options'}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      >
        <EmiCalculatorMobile price={data.special_price - data.flat_off || 0} />
      </WsSidebar>

      {/* <WsSidebar
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={'Easy EMI Payment Options'}
      >
        <EmiCalculator price={data.special_price - data.flat_off} />
      </WsSidebar> */}
    </>
  );
};

export default CreateOwnSet;
