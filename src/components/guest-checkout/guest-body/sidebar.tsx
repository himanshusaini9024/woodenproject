import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import { getWalletChecked } from '@/store/features/commonSlice';
import formatCurrency, { decodeHTMLEntities } from '@/utils/common';
import dynamic from 'next/dynamic';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import styles from './style.module.scss';
const WsButton = dynamic(import('@/components/common/WsButton'), {
  ssr: false,
});
// discount = { appliedCoupondiscount }
// discountName = { appliedCoupon }
interface Props {
  isContinued: boolean;
  priceDetails: any;
  requestedSettings: any;
  discount: any;
  discountName: any;
  sendWalletChecked: any;
  values: any;

  // Define the props for your component here
}

const Sidebar: React.FC<Props> = ({
  isContinued,
  priceDetails,
  requestedSettings,
  discountName,
  values,

  /* Destructure props here */
}) => {
  const walletChecked = useSelector(getWalletChecked);
  const [isContinueDisabled, setIsContinueDisabled] = React.useState(false);

  useEffect(() => {
    const isValidIndianPhone = (phone: string): boolean => {
      const indianPhoneRegex = /^[6-9]\d{9}$/; // Starts with 6-9 and is 10 digits
      return indianPhoneRegex.test(phone);
    };

    const checkContinueValidity = () => {
      const isValid = isValidIndianPhone(values?.telephone);
      setIsContinueDisabled(!isValid);
    };

    checkContinueValidity();
  }, [values]);

  const {
    totals,
    products,
    count,
    couponMsg,
    priceToBePaid,

    addWallet,
    walletUsageFromCashback,
  } = priceDetails;
  const floorCharges =
    totals?.find((val: any) => val.code == 'floor_handling_charge')?.value || 0;
  const totalPayable =
    totals?.find((val: any) => val.code == 'total')?.value || 0;
  const todaysDeal =
    totals?.find((val: any) => val.code == 'today_deal')?.value || 0;
  const delCharge =
    totals?.find((val: any) => val.code == 'delCharge')?.value || 0;
  const couponPrice =
    totals?.find((val: any) => val.code == 'coupon')?.value || 0;
  const MRP = totals?.find((val: any) => val.code == 'subTotal')?.value || 0;
  const Discount =
    totals?.find((val: any) => val.code == 'offerPrice')?.value || 0;
  const isQuantityNotAvailable = products?.some((pr: any) => pr.quantity == 0);
  const savedAmount = MRP - (totalPayable - delCharge);
  const productDetails = priceDetails?.products;

  return (
    <div className={styles['sidebar']}>
      <div className={styles['in-ipad']}>
        <div className={styles['cart-coupon']}>
          <label>
            <WsStaticImage
              height={32}
              width={32}
              quality={75}
              //loading="eager"
              priority
              // className="cart-coupon-applied-icon ng-star-inserted"
              src={'/images/cart/couponorange.svg'}
              alt=""
            />
            <p className={styles['coupon-summer']}>
              {requestedSettings?.[0]?.value}
            </p>
          </label>
          <p className={styles['coupon-success']}>
            {couponMsg || `${requestedSettings?.[0]?.value} Sale Applied`}
          </p>
          <p className={styles['coupon-success']} style={{ display: 'none' }}>
            Your Cart is Almost There! Add 10k More &amp; Enjoy an Extra 3%
            Brand Discount
          </p>
        </div>
      </div>



      <div className="" id="order_summary_div" style={{ overflow: 'hidden' }}>
        <div
          className={`${styles['price-detail']} ${styles['d-none-sm']}`}
          id="ordersummary"
        // style={{ display: 'none' }}
        >
          <span className={styles['lead']}>Order Summary</span>
          <ul className={styles['order-list']}>
            {productDetails?.map((item: any, index: number) => (
              <li key={index}>
                <WsImage src={item?.image} width={100} height={100} alt="" />
                <div className={styles['detail']}>
                  <span>{decodeHTMLEntities(item.name)}</span>
                  <p className={styles['Quantity']}>
                    Quantity : {item.cartQuantity}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${styles['price-detail']} ${styles['d-none-sm']}`}>
          <p className={styles['lead']}>
            Price Detail
            <span className={styles['totol-items']}>({count} items)</span>
          </p>
          <p className={styles['lead-item']}>
            MRP <span> {formatCurrency(MRP)}</span>
          </p>
          {Discount > 0 && (
            <p className={styles['lead-item']}>
              Discount{' '}
              <span className={styles['discount']}>
                {' '}
                {/* - {formatCurrency(Discount)} */}
                {`- ${formatCurrency(Discount).replaceAll('-', '')}`}
              </span>
            </p>
          )}
          <p className={styles['lead-item']}>
            Coupon ( {discountName} ){' '}
            <span className={styles['discount']}>
              {' '}
              {/* - {formatCurrency(couponPrice)} */}
              {`- ${formatCurrency(couponPrice).replaceAll('-', '')}`}
            </span>
          </p>
          {todaysDeal > 0 && (
            <p className={styles['lead-item']}>
              Today Deal{' '}
              <span className={styles['discount']}>
                {' '}
                {/* - {formatCurrency(todaysDeal)} */}
                {`- ${formatCurrency(todaysDeal).replaceAll('-', '')}`}
              </span>
            </p>
          )}
          {walletChecked && (addWallet > 0 || walletUsageFromCashback > 0) && (
            <>
              {addWallet > 0 && (
                <p className={styles['lead-item']}>
                  Wallet
                  <span className={styles['discount']}>
                    {' -'}
                    {formatCurrency(addWallet)}
                  </span>
                </p>
              )}
              {walletUsageFromCashback > 0 && (
                <p className={styles['lead-item']}>
                  CashBack amount
                  <span className={styles['discount']}>
                    {' -'}
                    {formatCurrency(walletUsageFromCashback)}
                  </span>
                </p>
              )}
            </>
          )}
          {floorCharges != 0 && (
            <p className={styles['lead-item']}>
              Floor Handling Charge <span> {formatCurrency(floorCharges)}</span>
            </p>
          )}
          {delCharge > 0 && (
            <p className={styles['lead-item']}>
              Delivery Charge
              <span className={styles['delCharge']}>
                {' '}
                {formatCurrency(delCharge)}
              </span>
            </p>
          )}
          <p className={`${styles['lead-item']} ${styles['total']}`}>
            Total Payable
            <span className={styles['total-price']}>
              {formatCurrency(priceToBePaid <= 0 ? 0 : priceToBePaid)}
              <small>Inclusive of all taxes</small>
            </span>
          </p>
          {savedAmount > 0 && (
            <p className={styles['save-order']}>
              Congratulations! You've just saved {formatCurrency(savedAmount)}{' '}
              on your order.
            </p>
          )}
        </div>

        <div
          className={`${styles['payments-section']} ${styles['clearfix']}`}
          id="payment-method-new"
          style={{ display: 'none' }}
        >
          <div className={styles['payment-option-wrpr']} id="">
            <span className={styles['lead']}>Payment Option</span>
            <ul className={styles['order-list']}>
              <li className={styles['optionlist']}>
                <label></label>
                <input
                  type="radio"
                  className=""
                  name="payment_method"
                  id="cardPayment"
                  value="online"
                  checked
                />
                <span className={styles['checkmarkbtn']}></span>
                <div className={styles['detail']}>
                  <span>Cards, Netbanking &amp; More</span>
                  <small>Easy, secure &amp; fast payment modes</small>
                </div>
              </li>
              <li className={styles['optionlist']} id="cod_li">
                <input
                  type="radio"
                  className=""
                  name="payment_method"
                  id="codPayment"
                  value="cod"
                />
                <span className={styles['checkmarkbtn']}></span>
                <div className={styles['detail']}>
                  <span>Cash On Delivery</span>
                  <small className={styles['error']}></small>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <input type="hidden" name="cod_status" id="cod_status" value="0" />
      </div>

      <div className={styles['right-btn-card']}>
        {isContinued && (
          <WsButton
            className={`${styles['cart_btn']} ${styles['btn']} ${styles['btn-warning']}`}
            id="placeOrder"
            type="submit"
            disabled={isContinueDisabled}
          >
            Save AND Continue
          </WsButton>
        )}
      </div>
      {isQuantityNotAvailable && (
        <small id="placeholder">
          Some items in your cart are now out of stock. Kindly remove them or
          save for later.
        </small>
      )}
    </div>
  );
};

export default Sidebar;
