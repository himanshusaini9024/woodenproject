import formatCurrency from '@/utils/common';
import Link from 'next/link';
import React from 'react';
import { toast } from 'react-toastify';
import styles from './style.module.scss';
interface Props {
  priceDetails: any;
  requestedSettings: any;
  orderPlacementAvailable: boolean;
  handleOrderPlacement: any;
  pin: any;
  isQuantityAvailable: any;
  walletChecked: any;
  // Define the props for your component here
}

const Sidebar: React.FC<Props> = ({
  priceDetails,
  // requestedSettings,
  orderPlacementAvailable,
  handleOrderPlacement,
  walletChecked,
  isQuantityAvailable,
  /* Destructure props here */
}) => {
  const {
    totals,
    products,
    count,
    priceToBePaid,
    addWallet,
    couponApplied,
    walletUsageFromCashback,
  } = priceDetails;
  const totalPayable =
    totals?.find((val: any) => val.code == 'total')?.value || 0;
  const todaysDeal =
    totals?.find((val: any) => val.code == 'today_deal')?.value || 0;
  const couponPrice =
    totals?.find((val: any) => val.code == 'coupon')?.value || 0;
  const MRP = totals?.find((val: any) => val.code == 'subTotal')?.value || 0;
  const Discount =
    totals?.find((val: any) => val.code == 'offerPrice')?.value || 0;
  const isQuantityNotAvailable = products?.some((pr: any) => pr.quantity == 0);
  const delCharge =
    totals?.find((val: any) => val.code == 'delCharge')?.value || 0;
  const ComboDiscount =
    totals?.find((val: any) => val.code == 'combo_offer_price')?.value || 0;

  const isLinkDisabled =
    priceToBePaid <= 0 || !isQuantityAvailable || !orderPlacementAvailable;
  console.log(walletChecked);
  const savedAmount = MRP - (totalPayable - delCharge);
  return (
    <>
      <div className={styles['sidebar']}>
        <div className={styles['in-ipad']}>
          {/* <div className={styles['cart-coupon']}>
          <label>
            <WsStaticImage
              height={32}
              width={32}
              quality={75}
              //loading="eager"
priority
              src="/images/cart/couponorange.svg"
              alt=""
            />
            <p className={styles['coupon-summer']}>SUMMER</p>
          </label>
          <p className={styles['coupon-success']}>
            End of Summer Sale Applied.
          </p>
          <p className={styles['coupon-success']} style={{ display: 'none' }}>
            Your Cart is Almost There! Add 10k More &amp; Enjoy an Extra 3%
            Brand Discount
          </p>
        </div> */}
        </div>

        <div className="" id="order_summary_div">
          <div
            className={styles['price-detail']}
            id="ordersummary"
            style={{ display: 'none' }}
          >
            <span className={styles['lead']}>Order Summary</span>
            <ul className={styles['order-list']}>
              <li>
                <div className={styles['detail']}>
                  <span>Lorenz 3 Seater Sofa (Cotton, Jade Ivory)</span>
                  <p className={styles['Quantity']}>Quantity : 3</p>
                </div>
              </li>
            </ul>
          </div>

          <div className={styles['price-detail']} id="cartPriceDetail">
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
                  - {formatCurrency(Discount)}
                </span>
              </p>
            )}
            {couponApplied && (
              <p className={styles['lead-item']}>
                Coupon ( {couponApplied} )
                <span className={styles['discount']}>
                  {`- ${formatCurrency(couponPrice).replaceAll('-', '')}`}
                </span>
              </p>
            )}
            {/* <p className={styles['lead-item']}>
              Coupon ( {requestedSettings?.[0]?.value} ){' '}
              <span className={styles['discount']}>
                {' '}
                - {formatCurrency(couponPrice)}
              </span>
            </p> */}
            {ComboDiscount > 0 && (
              <p className={styles['lead-item']}>
                Combo Offer Discount
                <span className={styles['discount']}>
                  {`- ${formatCurrency(ComboDiscount).replaceAll('-', '')}`}
                  {/* {formatCurrency(todaysDeal)} */}
                </span>
              </p>
            )}
            {todaysDeal > 0 && (
              <p className={styles['lead-item']}>
                Today Deal{' '}
                <span className={styles['discount']}>
                  {' '}
                  - {formatCurrency(todaysDeal)}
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
                      {formatCurrency(priceDetails?.walletUsageFromCashback)}
                    </span>
                  </p>
                )}
              </>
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
            <p className={styles['save-order']}>
              Congratulations! You've just saved {formatCurrency(savedAmount)}{' '}
              on your order.
            </p>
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
        <div className={styles['view-price-detail']}>
          <Link href="#cartPriceDetail">
            {formatCurrency(priceToBePaid)} <span>View Price Details</span>
          </Link>
          <button
            id="placeOrder"
            className={`
    ${styles['cart_btn']} 
    ${styles['btn']} 
    ${styles['btn-warning']} 
    ${isLinkDisabled ? 'opacity-50 cursor-not-allowed' : ''}
  `}
            onClick={(e) => {
              e.preventDefault();

              if (priceToBePaid <= 0) {
                toast.error(
                  'Order total should be greater or equal to wallet amount.'
                );
              } else if (!isQuantityAvailable) {
                toast.error(
                  'Some items are out of stock. Please update your cart.'
                );
              } else if (!orderPlacementAvailable) {
                toast.error(
                  'Order placement is currently unavailable. Please try again later.'
                );
              } else {
                handleOrderPlacement(e);
              }
            }}

          // disabled={isLinkDisabled}
          >
            Place Order
          </button>
        </div>

        {isQuantityNotAvailable && (
          <small id="placeholder">
            Some items in your cart are now out of stock. Kindly remove them or
            save for later.
          </small>
        )}
        {priceToBePaid <= 0 && (
          <p id="placeholder" className={styles['text-center']}>
            Order total should be greater or equal to wallet amount
          </p>
        )}
      </div>
    </>
  );
};

export default Sidebar;
