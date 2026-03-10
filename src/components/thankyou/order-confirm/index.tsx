'use client';
import CustomLink from '@/components/CustomLink';
import LottieAlert from '@/components/LottieAlert';
import WsHttpsImage from '@/components/common/WsStaticImage/WsHttpsImage';
import styles from '@/components/thankyou/order-confirm/style.module.scss';
import useIsMobile from '@/hooks/useMediaQuery';
import { AppDispatch } from '@/store';
import { crmOrderConfirm } from '@/store/features/crmSlice';
import { getOrderbyid } from '@/store/features/orderSlice';
import formatCurrency, { addCoordinatesToImagePath } from '@/utils/common';
import { trackNitroEvent } from '@/utils/nitro';
import { trackEvent } from '@/utils/webEngage';
import he from 'he';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

const OrderConfirmation = () => {
  const router = useRouter();
  const query = router.query;
  const [order, setOrder] = useState<any>({});
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

  useEffect(() => {
    fetchOrder();
  }, []);

  const fetchOrder = async () => {
    setIsLoading(true);

    try {
      const { orderId, payId } = {
        orderId: String(query?.order ?? ''),
        payId: String(query?.payId ?? ''),
      };

      if (!orderId || !payId) {
        throw new Error(
          'Invalid order link. Missing order ID or customer info.'
        );
      }

      const post = {
        orderId: atob(orderId),
        customerId: atob(payId),
      };

      const response: any = await dispatch(getOrderbyid(post));
      if (response?.payload?.code !== 200) {
        throw new Error(
          'We couldn’t fetch your order details. Please try again.'
        );
      }

      const order = response?.payload?.data?.details;
      if (!order?.order_id) {
        throw new Error(
          'Order not found. Please verify the link or contact support.'
        );
      }

      const orderProductArr = Array.isArray(order?.product)
        ? order.product.map((pr: any) => ({
            name: he.decode(pr?.name),
            productId: pr?.productId,
            total: parseInt(pr?.total) * pr?.quantity,
            sellPrice: parseInt(pr?.total),
            quantity: pr?.quantity,
            image: `${imageBaseUrl}${addCoordinatesToImagePath(pr?.productDetails?.image, 100, 100)}`,
            url: pr?.productDetails?.url,
            sku: pr?.productDetails?.sku,
            brand: pr?.productDetails?.brand,
          }))
        : [];

      const priceTable = order.totals.reduce((acc: any, item: any) => {
        acc[item.code] = parseInt(item.value);
        return acc;
      }, {});
      /* 
 Available price table keys:
 - subTotal: Original MRP total
 - combo_offer_price: Price reduced via combo offers
 - today_deal: Special price for today's deals
 - delCharge: Delivery charge (if any)
 - install_req: Installation service cost
 - floor_handling_charge: Floor handling cost
 - total: Final payable amount
 - coupon: Coupon discount value
 - offerPrice: Additional promotional discount
*/
      const updatedOrders = {
        order_id: order?.order_id,
        telephone: order?.telephone,
        email: order?.email,
        estimatedDelivery: null, //"Friday, 12 May 2025", //todo
        totalAmount: order.total,
        priceTable: priceTable,
        totalSaving: priceTable.coupon + priceTable.offerPrice,
        floorCharge: priceTable.floor_handling_charge || 0,
        product: orderProductArr,
        fullName: `${order.shipping_firstname || order.firstname} ${order.shipping_lastname || order.lastname}`,
        fullAddress: `${order?.shipping_address_1} ${order?.shipping_address_2} ${order?.shipping_postcode} ${order?.shipping_city}`,
        shippingFullName: `${order.payment_firstname} ${order.payment_lastname}`,
        shippingFullAddress: `${order?.payment_address_1 ?? ''} ${order?.payment_address_2 ?? ''} ${order?.payment_postcode} ${order?.payment_city}`,
        shippingTelephone: order.shipping_telephone,
      };
      setOrder(updatedOrders);
      setErrorMessage(null);

      if (order?.payment_code == 'snapmint') {
        const postOrder = {
          orderId: post?.orderId,
          paymentAddress1: order.area,
          paymentAddress2: order.landmark,
          paymentPostcode: order.payment_postcode,
          paymentCity: order.payment_city,
          paymentZone: order.city,
          paymentZoneId: 0,
          paymentMethod: order?.payment_code,
          leadId: localStorage.getItem('cartTempLead'),
          defaultGateway: 'snapmint',
        };
        dispatch(crmOrderConfirm({ ...postOrder })).then(() => {
          localStorage.removeItem('cartTempLead');
        });
      }
    } catch (error: any) {
      console.error('fetchOrder error:', error);
      setErrorMessage(
        error.message || 'Something went wrong. Please try again later.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const checkTag = 0;

  const productNames =
    order && order?.product && order?.product.map((p) => p.name).join(', ');
  const productIds =
    order &&
    order?.product &&
    order?.product.map((p) => p.productId).join(', ');

  useEffect(() => {
    if (!order) return;
    const loginUserid = `+91${order.telephone}`;

    // const loginUserid = `+91${order.telephone.replace(/^\+91/, '')}`;

    const timer = setTimeout(() => {
      if (typeof window === 'undefined') return;
      if (!Array.isArray(window.dataLayer)) {
        window.dataLayer = [];
      }

      const dataArr: any[] = [];
      const gTagdataArr: any[] = [];
      const webEngagedataArr: any[] = [];
      let totalQuantity = 0;
      // const gtag = function (...args: any[]) {
      //   window.dataLayer!.push(args); // non-null assertion because we ensured it above
      // };

      order.product?.forEach((x: any) => {
        totalQuantity += x.quantity;
        dataArr.push(x?.sku || x?.product_id);
        gTagdataArr.push({
          item_id: x.productId,
          item_name: x.name,
          coupon: '',
          price: Number(x.sellPrice),
          item_brand: 'Wooden street',
          quantity: x.quantity,
          item_category: '',
        });
        webEngagedataArr.push({
          product_id: x.productId,
          quantity: x.quantity ?? 1,
          productTotal: Number(x.sellPrice),
          status: x.statusName,
          productName: x.name,
          url: x.productDetails?.url,
          sku: x.productDetails?.sku,
        });
      });

      if (dataArr.length > 0 && gTagdataArr.length > 0) {
        const fbqData = {
          type: 'track',
          event: 'Purchase',
          data: {
            content_ids: dataArr,
            eventref: '',
            currency: 'INR',
            num_items: totalQuantity,
            value: Number(order.totalAmount),
          },
        };

        const gtagData = {
          transaction_id: order.order_id,
          value: Number(order.totalAmount),
          currency: 'INR',
          items: gTagdataArr,
        };

        if (checkTag === 0) {
          window.dataLayer.push({
            event: 'purchase',
            ecommerce: gtagData,
          });
        }
        if (typeof window.fbq === 'function') {
          window.fbq(fbqData.type, fbqData.event, fbqData.data);
        }
        if (typeof window.webengage !== 'undefined' && window.webengage) {
          window.webengage.user.login(loginUserid);
          const webEngageEventData = {
            'Order ID': order.order_id,
            Status: 'Confirm',
            value: Math.round(order?.totalAmount),
            'Product ID': productIds,
            'Sub Total': parseFloat(order?.priceTable?.subTotal) || 0,
            'Shipping Charges':
              parseFloat(order?.priceTable?.combined_charge) || 0,
            'Product Name': productNames,
            'No. Of Products': order?.product?.length,
            'Total Amount': parseFloat(order?.totalAmount) || 0,
            'Product Details': order?.product,
            'Total Coupon Discount Amount': parseFloat(order.totalSaving) || 0,
            'Total List Discount Amount': parseFloat(order.totalSaving) || 0,
            Currency: 'INR',
            'Brand Names': 'Wooden Street',
          };
          trackEvent('Order Created', webEngageEventData);
          trackEvent('Thank you page', webEngageEventData);

          const currentTotalOrders =
            window.webengage.user.getAttribute &&
            window.webengage.user.getAttribute('Total No. Orders');
          const updatedTotal = Number(currentTotalOrders || 0) + 1;

          window.webengage.user.setAttribute('Total No. Orders', updatedTotal);
        }
        if (typeof window.nitro !== 'undefined' && window.nitro) {
          const NitroEventData = {
            'order_id': order.order_id,           // Order ID -> order_id
            Status: 'Confirm',
            value: Math.round(order?.totalAmount),
            'Product ID': productIds,
            'Sub Total': parseFloat(order?.priceTable?.subTotal) || 0,
            'Shipping Charges':
              parseFloat(order?.priceTable?.combined_charge) || 0,
            'Product Name': productNames,
            'No. Of Products': order?.product?.length,
            'Total Amount': parseFloat(order?.totalAmount) || 0,
            'Product Details': order?.product,
            'Total Coupon Discount Amount': parseFloat(order.totalSaving) || 0,
            'Total List Discount Amount': parseFloat(order.totalSaving) || 0,
            Currency: 'INR',
            'Brand Names': 'Wooden Street',
          };
          trackNitroEvent('checkout', NitroEventData);
          trackNitroEvent('orders-create', NitroEventData)
          trackNitroEvent('buy', NitroEventData);

          trackNitroEvent('Thank you page', NitroEventData);
        }
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [order]);

  if (errorMessage) {
    return (
      <div className={styles['order-confirmation-content']}>
        <div className={styles['order-confirmation-content-left']}>
          <div className={styles.thankyoutitle}>
            <LottieAlert
              src="lottiefiles/alert.json"
              className="w-12 h-12 md:w-18 md:h-18"
            />
            <p className={styles['title']}>
              <b>Oops!</b> We couldn't process your order.
            </p>
          </div>
          <section className="container-1240 py-10 text-center text-red-600 md:mt-8 bg-white !px-5 !py-8">
            <h2 className="text-xl font-pangrammedium tracking-wide">
              Oops! Something went wrong.
            </h2>
            <p className="mt-2 text-sm font-pangramregular traking-wide">
              {errorMessage}
            </p>
            <Link
              href="/help-center"
              className="mt-4 px-3 py-1 text-base rounded-sm font-pangramregular !text-base inline-block text-white underline bg-primaryBg no-underline"
            >
              Go To Help Center
            </Link>
          </section>
        </div>
        <RightSideUI />
      </div>
    );
  }

  if (isLoading) {
    return (
      <>
        <div className={styles.modalOverlay} />
        <section className="container-1240">
          <div className={styles['paymentLoader']}>
            <div className={styles['loader']}></div>
          </div>
        </section>
      </>
    );
  }
  return (
    <div className={styles['order-confirmation-content']}>
      <div className={styles['order-confirmation-content-left']}>
        <div className={styles.thankyoutitle}>
          <LottieAlert
            src="lottiefiles/tick.json"
            className="w-12 h-12 md:w-18 md:h-18"
          />
          <p className={styles['title']}>
            <b>Thank you!</b>Your Order is being Processed.
          </p>
        </div>

        <div className={styles.DeliveryDetails}>
          <p className={styles.DeliveryDetailsTitle}>Order Details</p>
          <div className={styles.DeliveryDetailsID}>
            Order Id #{order.order_id}
          </div>
        </div>

        <div className={styles.addressSection}>
          <div className="space-y-2 mb-5 pb-5 border-b border-gray-300 md:border-0 md:mb-0 md:pb-0">
            <div className={`${styles.addressTitle}`}>{order.fullName}</div>
            <div className={`${styles.addressDetails}}`}>
              <p className="font-pangrammedium text-base text-secondaryColor tracking-wide">
                Shipping Address:
              </p>
              <p className="font-pangramregular text-secondary700 tracking-wide text-base mb-1">
                {order.fullAddress}
              </p>
              <p className="text-sm text-secondaryColor tracking-wide">
                Phone - {order.telephone}
              </p>
              <p className="text-sm text-secondaryColor tracking-wide">
                Email - {order.email}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className={`${styles.addressTitle}`}>
              {order.shippingFullName}
            </div>
            <div className={`${styles.addressDetails}}`}>
              <p className="font-pangrammedium text-base text-secondaryColor tracking-wide">
                Billing Address:
              </p>
              <p className="font-pangramregular text-secondary700 tracking-wide text-base mb-1">
                {order.shippingFullAddress}
              </p>
              <p className="text-sm text-secondaryColor tracking-wide">
                Phone - {order.shippingTelephone}
              </p>
            </div>
          </div>
        </div>

        <div className={styles['estimationdate']}>
          {order?.estimatedDelivery && (
            <p className={styles['estimationtext']}>
              Estimated Delivery <b>{order?.estimatedDelivery}</b>
            </p>
          )}
          <Link
            href={`${process.env.NEXT_PUBLIC_BASE_URL}/track-order-by-email?order_id=${order.order_id}_${order.email}`}
            className={styles['buttonTrack']}
          >
            Track Order
          </Link>
        </div>
        <div className={styles.orderDetailsSection}>
          <div className={styles.orderItemsContainer}>
            {order?.product?.map((item: any) => (
              <div className={styles.orderItem} key={item?.productId}>
                <CustomLink
                  href={item?.url}
                  className={`${styles['proImage']} flex-none`}
                >
                  <WsHttpsImage
                    src={item.image}
                    width={100}
                    height={100}
                    alt={`Order Item : ${item.name}`}
                  />
                </CustomLink>
                <div className={styles.orderItemDetails}>
                  <CustomLink
                    target="_blank"
                    href={item?.url}
                    className={styles.orderItemName}
                  >
                    {item.name}
                  </CustomLink>
                  <p className={styles.orderItemsku}>SKU: {item.sku}</p>
                  <p className={styles.orderItemQty}>QTY: {item.quantity}</p>
                  <p className={styles.orderItemPrice}>
                    {formatCurrency(item.sellPrice)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles['TotalQtyBox']}>
            {order.floorCharge != 0 && (
              <p
                className={`${styles['Quantity']} pb-1 font-pangramregular tracking-wide text-secondary600 !text-base`}
              >
                Floor Handling Charge:{formatCurrency(order.floorCharge)}
              </p>
            )}
            <h3 className={`${styles['QuantityPrice']} py-2`}>
              Total Paid Amount:{' '}
              <span>{formatCurrency(order.totalAmount)}</span>
            </h3>
            <p className={styles['savedprice']}>
              Yay! You just Saved{' '}
              <span>{formatCurrency(order.totalSaving)}</span>
            </p>
            <p className={styles['confirmationText']}>
              Confirmation will be sent to your email id with order details
            </p>
          </div>
        </div>
      </div>
      <RightSideUI />
    </div>
  );
};

export default OrderConfirmation;

export const RightSideUI: React.FC = () => {
  const isMobile = useIsMobile();
  return (
    <div className={styles['order-confirmation-content-right']}>
      {!isMobile && (
        <>
          <div className={`${styles.card} ${styles['card-2']}`}>
            <div className={styles.cardTitle}>
              <Image
                src={'/images/alert.png'}
                alt="truck"
                width={60}
                className="animate-bounce"
                height={60}
              />
              Beware of fraudulent calls and messages!
            </div>
            <div className={styles.cardContent}>
              <p>
                Wooden Street never ask for bank OTPs / ATM PINs or demand money
                for offers
              </p>
            </div>
          </div>
        </>
      )}
      <div className={styles.card}>
        <p className={styles.cardTitle}>Have Questions? We’re here to help</p>
        <Link href="tel:+91-9314444747" className={styles['call-link']}>
          Call : +91-9314444747
        </Link>
        <Link href="/" className={styles['button']}>
          CONTINUE SHOPPING
        </Link>
      </div>
    </div>
  );
};
