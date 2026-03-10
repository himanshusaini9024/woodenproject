import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import styles from './style.module.scss';
import { useDispatch } from 'react-redux';
import { useMediaQuery } from '@react-hook/media-query';
import { getOrderbyid } from '@/store/features/orderSlice';
import { AppDispatch } from '@/store';
import formatCurrency from '@/utils/common';
import WsStaticImage from '@/components/common/WsStaticImage';
import WsImage from '@/components/common/WsImage';
const TopPicks = dynamic(() => import('@/components/cart/top-picks'));
const BreadCrumbs = dynamic(() => import('@/components/common/bread-crumb'));
const TopPicksMobile = dynamic(
  () => import('@/components/cart/mobile/top-picks')
);

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const ThankYouComponent = () => {
  const router = useRouter();
  const query = router.query;
  const [order, setOrder] = useState<any>({});
  const dispatch = useDispatch<AppDispatch>();
  const [isLoading, setIsLoading] = useState(false);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const breadcrumbs = [
    { label: 'Thank You', url: router.pathname + '?order=' + query?.order },
  ];

  // useEffect(() => {
  //   fetchOrder();
  // }, [query]);

  useEffect(() => {
    // Prevent fetching if order is already set
    if (order && Object.keys(order)?.length === 0 && !isLoading) {
      fetchOrder();
    }
  }, [query, order, isLoading]); // Dependency array updated to include `order` and `isLoading`

  const fetchOrder = async () => {
    setIsLoading(true);
    const orderId = query?.order?.toString();
    if (orderId) {
      const post = { orderId: atob(orderId), phone: '', email: '' };
      const response: any = await dispatch(getOrderbyid(post));
      if (response?.payload?.code === 200) {
        setOrder(response?.payload?.data?.details);
        setIsLoading(false);
      }
    }
  };

  const redirection = async (e: any) => {
    e.preventDefault();
    router.push('/').then(() => {
      window.location.reload();
    });
  };

  return (
    <>
      {isLoading ? (
        <>
          <div className={styles.modalOverlay} />
          <div
            style={{
              display: 'flex',
              minHeight: '700px',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <WsStaticImage
              width={160}
              height={30}
              alt="Loading..."
              src={'/images/30.gif'}
              quality={75}
              // loading="lazy"
            />
          </div>
        </>
      ) : (
        <div className={styles['cart-body']}>
          <div className={`${styles['cart-empty-section']}`}>
            <BreadCrumbs addHome data={{ breadcrumbs }} />
            {/* <div className="container-1240"><section className={styles['breadcrumbs']}><ul className="clearfix"><li className={styles['first']}><Link href="/">Home</Link></li><li><Link href={router.pathname + '?order=' + query?.order}>
                Thank You</Link></li></ul></section></div> */}
            <section className={`${styles['error']} ${styles['cart-empty']}`}>
              <div className="container-1240">
                <div className={order?.order_id ? 'wdRow' : ''}>
                  <div
                    className={`${styles['cart-empty-content']} ${order?.order_id ? 'wdCol-lg-12 wdCol-md-12' : ''}`}
                  >
                    <h3>Thank you for shopping!</h3>
                  </div>
                  {order?.order_id && (
                    <div
                      className={`${styles['price-detail']} wdCol-lg-12 wdCol-md-12`}
                    >
                      <span className={styles['lead']}>Order Summary</span>
                      <ul className={styles['order-list']}>
                        <li>
                          <p className={styles['Quantity']}>
                            Order Id: {order?.order_id}
                          </p>
                        </li>
                        <li>
                          <p className={styles['Quantity']}>
                            Name: {order?.firstname + ' ' + order?.lastname}
                          </p>
                        </li>
                        <li>
                          <p className={styles['Quantity']}>
                            Email: {order?.email}
                          </p>
                        </li>
                        <li>
                          <p className={styles['Quantity']}>
                            {`Address: ${order?.shipping_address_1 ?? ''} ${order?.shipping_address_2 ?? ''} ${order?.shipping_postcode}`}
                          </p>
                        </li>
                        {order?.product?.map((item: any, index: number) => (
                          <li key={index}>
                            {item?.productDetails?.image && (
                              <WsImage
                                src={item.productDetails.image}
                                // src={`${imageBaseUrl}${addCoordinatesToImagePath(item.productDetails.image, 100, 100)}`}
                                width={100}
                                height={100}
                                alt=""
                              />
                            )}
                            <div className={styles['detail']}>
                              <span>{item.name}</span>
                              <p className={styles['Quantity']}>
                                Quantity : {item.quantity}
                              </p>
                              <p className={styles['Quantity']}>
                                Total : {formatCurrency(item.total)}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                      <div>
                        <li
                          style={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                          }}
                        >
                          <Link
                            className={styles['commen_btn']}
                            target="_blank"
                            href={`${baseUrl}/orderPFD/${order.order_id}`}
                            style={{
                              marginRight: '6px',
                              height: '50px',
                            }}
                          >
                            Download PDF
                          </Link>
                          <Link
                            href="#"
                            className={styles['commen_btn']}
                            onClick={redirection}
                          >
                            Continue Shopping
                          </Link>
                        </li>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
            {isMobile ? <TopPicksMobile /> : <TopPicks />}
          </div>
        </div>
      )}
    </>
  );
};

export default ThankYouComponent;
