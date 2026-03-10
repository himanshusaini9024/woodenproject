import WsStaticImage from '@/components/common/WsStaticImage';
import formatCurrency, { calculateEmi } from '@/utils/common';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import Coupon from './coupon/coupon';
import styles from './style.module.scss';
import CartEmiModalContainer from '@/components/modal/CartEmiModalContainer';

interface Props {
  // Define the props for your component here
  priceDetails: any;
  requestedSettings: any;
  orderPlacementAvailable: boolean;
  handleOrderPlacement: (e: any) => void;
  pin: any;
  sendWalletChecked: any;
  walletChecked: any;
  getPriceDetails: any;
}
const Sidebar: React.FC<Props> = ({
  priceDetails,
  // requestedSettings,
  orderPlacementAvailable = false,
  handleOrderPlacement,
  pin,
  sendWalletChecked,
  walletChecked,
  getPriceDetails,
  /* Destructure props here */
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const {
    totals,
    products,
    count,
    // couponMsg,
    wallet,
    addWallet,
    couponApplied,
    priceToBePaid,
    maxWalletUsable,
    walletUsageFromCashback,
    walletUsable,
    cashbackamount,
  } = priceDetails;
  const [MRP, setMRP] = useState(0);
  const [savedAmount, setSavedAmount] = useState(0);
  const [todaysDeal, setTodaysDeal] = useState(0);
  const [delCharge, setDelCharge] = useState(0);
  const [couponPrice, setcouponPrice] = useState(0);
  const [Discount, setDiscount] = useState(0);
  const [comboDiscount, setComboDiscount] = useState(0);
  // const [totalPayable, setTotalPayable] = useState(0);
  const [isQuantityNotAvailable, setisQuantityNotAvailable] = useState(0);
  const [isQuantityAvailable, setIsQuantityAvailable] = useState(false);

  useEffect(() => {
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
    const ComboDiscount =
      totals?.find((val: any) => val.code == 'combo_offer_price')?.value || 0;
    const isQuantityNotAvailable = products?.some(
      (pr: any) => pr.quantity == 0
    );
    const isProductQuantityAvailable = products?.every((pr: any) => pr.qty > 0);

    const savedAmount = MRP - (totalPayable - delCharge);

    setMRP(MRP);
    // setTotalPayable(totalPayable);
    setSavedAmount(savedAmount);
    setTodaysDeal(todaysDeal);
    setDelCharge(delCharge);
    setcouponPrice(couponPrice);
    setDiscount(Discount);
    setComboDiscount(ComboDiscount);
    setisQuantityNotAvailable(isQuantityNotAvailable);
    setIsQuantityAvailable(isProductQuantityAvailable);
  }, [totals]);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (totals && products && products.length > 0) {
      setIsLoading(false);
    }
  }, [totals, products]);

  const handleWalletCheck = () => {
    sendWalletChecked(!walletChecked);
  };
  // const isLinkDisabled =
  //   priceToBePaid < 0
  //     ? true
  //     : pin
  //       ? orderPlacementAvailable
  //         ? false
  //         : true
  //       : false || isQuantityAvailable;
  const isLinkDisabled =
    priceToBePaid <= 0 || !isQuantityAvailable || !orderPlacementAvailable;

  return (
    <>
      {isLoading && (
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
      )}

      <div
        className={styles['sidebar']}
        style={{ display: isLoading ? 'none' : '' }}
      >
        {/* <div className={styles['in-ipad']}>
          <div className={styles['cart-coupon']}>
            <label>
              <WsStaticImage
                height={32}
                width={32}
                quality={75}
                priority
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
        </div> */}

        <Coupon
          totals={totals}
          getPriceDetails={getPriceDetails}
          priceDetails={priceDetails}
        />

        {wallet > 0 && (
          <>
            <div className="pay-balance bg-white shadow-[0px_4px_12px_0px_rgba(0,0,0,0.1)] mb-4 p-4 flex items-start justify-between relative">
              {/* Left: Checkbox */}
              <div className="balance-left flex items-center">
                <div className="check-field check-field-left">
                  <input
                    type="checkbox"
                    className="combo_checkbox"
                    id="checkbox"
                    name="combo_checkbox"
                    checked={walletChecked}
                    onChange={() => handleWalletCheck()}
                  />
                  <span className="checkbox"></span>
                </div>
              </div>

              {/* Right: Wallet info */}
              <div className="balance-right flex-1 pl-4">
                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-800 leading-5 font-normal tracking-[0.5px]">
                    Pay Using Wallet{' '}
                    <span className="text-[#e27a34]">
                      {formatCurrency(wallet)}
                    </span>
                  </div>

                  {/* Icon with tooltip */}
                  <span className="relative group ml-2 cursor-pointer">
                    <WsStaticImage
                      src={'/images/Info-balance-img.svg'}
                      alt="coupon"
                      width={20}
                      height={20}
                      quality={75}
                    />
                    {/* Tooltip */}
                    <div className="absolute right-0 top-6 w-64 bg-black text-white p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 text-sm shadow-lg">
                      <p>
                        <span className="font-semibold">Wallet Balance:</span>{' '}
                        <span className="font-medium">
                          {formatCurrency(walletUsable)}
                        </span>
                        <br />
                        <span className="font-semibold">
                          Cashback Amount:
                        </span>{' '}
                        <span className="font-medium">
                          {formatCurrency(cashbackamount)}
                        </span>
                      </p>
                      <p className="mt-2 text-gray-300 text-xs leading-snug">
                        Refund wallet balance is fully usable. Cashback usage
                        depends on our policy.{' '}
                        <a
                          href="/wallet-and-cashback-policy"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 underline hover:text-blue-300"
                        >
                          View Policy
                        </a>
                      </p>
                    </div>
                  </span>
                </div>

                {/* Max usable wallet info */}
                <div className="text-xs text-gray-600 mt-1">
                  You can use up to{' '}
                  <strong className="text-green-600">
                    {formatCurrency(maxWalletUsable)}
                  </strong>{' '}
                  on this order
                </div>
              </div>
            </div>
            <div
              className=""
              id="order_summary_div"
              style={{ overflow: 'hidden' }}
            >
              <div
                className={styles['price-detail']}
                id="ordersummary"
                style={{ display: 'none' }}
              >
                <span className={styles['lead']}>Order Summary</span>
                <ul className={styles['order-list']}>
                  <li>
                    {/* <img src="https://images.woodenstreet.de/image/cache/data%2Ffabric-sofa%2Fadrick-3-seater-sofa%2Fproduct%2Fjade-ivory%2FLorenz-3-Seater-Sofa-100x100.jpg" /> */}
                    <div className={styles['detail']}>
                      <span>Lorenz 3 Seater Sofa (Cotton, Jade Ivory)</span>
                      <p className={styles['Quantity']}>Quantity : 3</p>
                    </div>
                  </li>
                  las{' '}
                </ul>
              </div>
            </div>
          </>
        )}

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
                {`- ${formatCurrency(Discount).replaceAll('-', '')}`}
                {/* - {formatCurrency(Discount)} */}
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

          {comboDiscount > 0 && (
            <p className={styles['lead-item']}>
              Combo Offer Discount
              <span className={styles['discount']}>
                {`- ${formatCurrency(comboDiscount).replaceAll('-', '')}`}
                {/* {formatCurrency(todaysDeal)} */}
              </span>
            </p>
          )}

          {todaysDeal > 0 && (
            <p className={styles['lead-item']}>
              Today Deal
              <span className={styles['discount']}>
                {`- ${formatCurrency(todaysDeal).replaceAll('-', '')}`}
                {/* {formatCurrency(todaysDeal)} */}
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

        {priceToBePaid > 15000 && (
          <a
            className={styles['no-costlink']}
            onClick={(e) => {
              (e.preventDefault(), setIsModalOpen(true));
            }}
          >
            EMI starting{' '}
            <span id="emi_value">
              {formatCurrency(
                calculateEmi(priceToBePaid >= 0 ? priceToBePaid : 0)
              )}
            </span>
            /month
          </a>
        )}
        {isLinkDisabled && (
          <>
            {pin && priceToBePaid <= 0 && (
              <p className="text-red-400 font11 mb-1">
                Order total should be greater or equal to wallet amount.
              </p>
            )}

            {pin && priceToBePaid >= 0 && !isQuantityAvailable && (
              <p className="text-red-400 font11 mb-1">
                Please remove out-of-stock items to place your order.
              </p>
            )}
          </>
        )}

        <Link
          href={isLinkDisabled ? '#' : '/payment'}
          className={`${
            isLinkDisabled
              ? 'pointer-events-none opacity-50 !cursor-not-allowed'
              : ''
            } ${styles['cart_btn']} ${styles['btn']} ${styles['btn-warning']}`}
          onClick={
            isLinkDisabled ? (e) => e.preventDefault() : handleOrderPlacement
          }
        >
          Place Order
        </Link>

        {isQuantityNotAvailable && (
          <small id="placeholder">
            Some items in your cart are now out of stock. Kindly remove them or
            save for later.
          </small>
        )}

        <CartEmiModalContainer price={priceToBePaid || 0} isOpen={isModalOpen} setIsOpen={handleCloseModal} />
      </div>
    </>
  );
};

export default Sidebar;
