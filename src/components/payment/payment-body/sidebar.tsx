import WsStaticImage from '@/components/common/WsStaticImage';
import { getWalletChecked } from '@/store/features/commonSlice';
import formatCurrency from '@/utils/common';
import { Field } from 'formik';
import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useSelector } from 'react-redux';
import styles from './style.module.scss';
// import { RootState } from '@/store';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
interface Props {
  priceDetails: any;
  requestedSettings: any;
  discount: any;
  discountName: any;
  // Define the props for your component here
}
const Sidebar: React.FC<Props> = ({
  priceDetails,
  requestedSettings,
  discountName,
  /* Destructure props here */
}) => {
  const [isLoading, setIsLoading] = useState(true);

  // const { items } = useSelector((state: RootState) => state.cart);
  const {
    totals,
    products,
    count,
    couponMsg,
    priceToBePaid,
    addWallet,
    walletUsageFromCashback,
  } = priceDetails;

  const walletChecked = useSelector(getWalletChecked);

  const floorCharges =
    totals?.find((val: any) => val.code == 'floor_handling_charge')?.value || 0;
  const totalPayable =
    totals?.find((val: any) => val.code == 'total')?.value || 0;
  const delCharge =
    totals?.find((val: any) => val.code == 'delCharge')?.value || 0;
  const todaysDeal =
    totals?.find((val: any) => val.code == 'today_deal')?.value || 0;
  const couponPrice =
    totals?.find((val: any) => val.code == 'coupon')?.value || 0;
  const MRP = totals?.find((val: any) => val.code == 'subTotal')?.value || 0;
  const Discount =
    totals?.find((val: any) => val.code == 'offerPrice')?.value || 0;
  const ComboDiscount =
    totals?.find((val: any) => val.code == 'combo_offer_price')?.value || 0;
  const isQuantityNotAvailable = products?.some((pr: any) => pr.quantity == 0);
  const savedAmount = MRP - (totalPayable - delCharge);
  // const productDetails = priceDetails?.products;
  useEffect(() => {
    if (totals && products && products.length > 0) {
      setIsLoading(false);
    }
  }, [totals, products]);

  // const dp = (priceToBePaid / 4).toFixed(0);
  // const formattedDP = new Intl.NumberFormat('en-IN', {
  //   style: 'currency',
  //   currency: 'INR',
  // }).format(Number(dp));
  // const isSnapmintEnabled = requestedSettings?.[0]?.value === discountName;
  // const isDisabled = !isSnapmintEnabled;


  return (
    <>
      {isLoading ? (
        <div className={styles['sidebar']}>
          <div className={styles['pay-balance']}>
            <Skeleton width={350} height={60} style={{ marginBottom: '8px' }} />
          </div>
          <div className={styles['pay-balance']}>
            <Skeleton width={350} height={60} style={{ marginBottom: '8px' }} />
          </div>
          <div className={styles['pay-balance']}>
            <Skeleton
              width={350}
              height={300}
              style={{ marginBottom: '8px' }}
            />
          </div>
        </div>
      ) : (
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
              <p
                className={styles['coupon-success']}
                style={{ display: 'none' }}
              >
                Your Cart is Almost There! Add 10k More &amp; Enjoy an Extra 3%
                Brand Discount
              </p>
            </div>
          </div>
          {/* 
        {wallet > 0 && (
          <div className={styles['pay-balance']}>
            <div className={styles['balance-left']}>
              <div className="check-field check-field-left">
                <input
                  type="checkbox"
                  className="combo_checkbox"
                  id="checkbox"
                  name="combo_checkbox"
                  checked
                  disabled
                />
                <span className="checkbox"></span>
              </div>
            </div>
            <div className={styles['balance-right']}>
              <span className={styles['balance-info-img']}>
                <WsStaticImage
                  src={'/images/Info-balance-img.svg'}
                  alt="coupon"
                  width={20}
                  height={20}
                  quality={75}
                 // loading="lazy"
                />
              </span>
              <p className={styles['balance-wallet']}>
                Pay Using Wallet <span>{formatCurrency(wallet)}</span>
              </p>
              <p className={styles['balance-price']}>
                {formatCurrency(wallet)}
              </p>
            </div>
          </div>
        )} */}

          <div
            className=""
            id="order_summary_div"
            style={{ overflow: 'hidden' }}
          >
            <div className={`${styles['price-detail']} snapmint-payemnt `}>
              <p className={styles['lead']}>
                Payment
                <span className="font-pangramregular tracking-wide text-secondary600 block text-font14">
                  All transactions are secure and encrypted.
                </span>
              </p>
              <div className="px-3 py-5">
                <label className="filter-label-radio radio-md items-center text-secondarytext text-font14 font-pangramregular !block border-secondary200">
                  <Field
                    type="radio"
                    id="razorpay"
                    className="PriceRange"
                    name="paymentOption"
                    value="razorpay"
                  />
                  <span className="checkmarkbtn relative " title="razorpay">
                    <b className="text-secondarytext font-pangrammedium text-font15 mb-1 block">
                      Razorpay Secure
                    </b>
                    <small className="text-font13 block">
                      (UPI, Cards, Wallets, EMI, NetBanking)
                    </small>
                    <WsStaticImage
                      src="/images/cart/razorpay-payments.jpg"
                      alt=""
                      width={200}
                      height={100}
                      className="w-44 h-auto mt-2"
                    />
                  </span>
                </label>

                {/* <label
                  className={`hidden filter-label-radio relative radio-md text-secondarytext text-font14 font-pangramregular mb-4 
    ${isDisabled ? 'cursor-not-allowed opacity-50  bg-lightgrayColor p-3 rounded-sm pointer-events-none' : ''} 
    transition-colors duration-200`}
                >
                  <Field
                    type="radio"
                    id="snapmint"
                    className="PriceRange " // hide default radio UI if you're customizing
                    name="paymentOption"
                    value="snapmint"
                    // disabled={isDisabled}
                  />
                  <span className="checkmarkbtn relative" title="snapmint">
                    <b className="text-secondarytext font-pangrammedium text-font15 mb-1 block">
                      Pay {formattedDP} now and rest later
                    </b>
                    <ul className="block my-3">
                      <li className="ml-5 mb-1 list-disc">
                        <small className="text-font12 block mr-3 font-pangramregular text-secondarytext">
                          No Cost EMI on UPI
                        </small>
                      </li>
                      <li className=" ml-5 mb-1 list-disc">
                        <small className="text-font12 block font-pangramregular text-secondarytext">
                          Wooden Street Pay Later
                        </small>
                      </li>
                      {isDisabled && (
                        <li className="text-red-500 mt-2 text-font12 font-pangramregular block">
                          Snapmint is not available with this coupon.
                        </li>
                      )}
                    </ul>
                    <WsStaticImage
                      src="/images/cart/snapmint-payments.jpg"
                      alt=""
                      width={200}
                      height={100}
                      className="w-16 h-auto mt-2"
                    />
                  </span>
                </label> */}
              </div>
            </div>

            <div className={styles['price-detail']}>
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
                    {`- ${formatCurrency(Discount).replaceAll('-', '')}`}
                    {/* {formatCurrency(Discount)} */}
                  </span>
                </p>
              )}
              <p className={styles['lead-item']}>
                Coupon ( {discountName} ){' '}
                <span className={styles['discount']}>
                  {' '}
                  {`- ${formatCurrency(couponPrice).replaceAll('-', '')}`}
                  {/* - {formatCurrency(couponPrice)} */}
                </span>
              </p>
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
                    {`- ${formatCurrency(todaysDeal).replaceAll('-', '')}`}
                    {/* - {formatCurrency(todaysDeal)} */}
                  </span>
                </p>
              )}

              {walletChecked &&
                (addWallet > 0 || walletUsageFromCashback > 0) && (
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
              {delCharge != 0 && (
                <p className={styles['lead-item']}>
                  Delivery Charge <span>{formatCurrency(delCharge)}</span>
                </p>
              )}
              {floorCharges != 0 && (
                <p className={styles['lead-item']}>
                  Floor Handling Charge{' '}
                  <span> {formatCurrency(floorCharges)}</span>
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
                  Congratulations! You've just saved{' '}
                  {formatCurrency(savedAmount)} on your order.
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

          <div className={styles['confirm-order-btn']}>
            <WsButton
              className={`${styles['cart_btn']} ${styles['btn']} ${styles['btn-warning']}`}
              id="placeOrder"
              type="submit"
            >
              CONFIRM ORDER
            </WsButton>
          </div>
          {isQuantityNotAvailable && (
            <small id="placeholder">
              Some items in your cart are now out of stock. Kindly remove them
              or save for later.
            </small>
          )}
        </div>
      )}
    </>
  );
};

export default Sidebar;
