import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import WsButton from '@/components/common/WsButton';
import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { getOrder, ordertrack } from '@/store/features/orderSlice';
import formatCurrency, { convertDate } from '@/utils/common';
import Link from 'next/link';
import styles from './style.module.scss';
// import WsButton from '@/components/common/WsButton';
// const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

interface Props {
  handleshow?: () => void;
}

const AccountMainMobile: React.FC<Props> = ({ handleshow }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(true);
  const [track, setTrackData] = useState<any>({});
  const [showDetailId, setShowDetail] = useState(-1);
  const [orders, setOrderList] = useState<any[]>([]);
  const [isOrderLoadId, setOrderLoadId] = useState(0);
  const [searchText, setSearch] = useState<any[]>([]);
  const [orderData, setOrderData] = useState<any[]>([]);
  const [orderCRMErr, setOrderCRMErr] = useState<any[]>([]);

  useEffect(() => {
    console.log('🚀 ~ isOrderLoadId:', isOrderLoadId, handleDetails);
    getOrderList();
  }, []);
  const getOrderList = async () => {
    try {
      setLoading(true);
      const response: any = await dispatch(getOrder());
      if (response?.payload?.code === 200) {
        setOrderList(response?.payload?.data?.details);
        setOrderData(response?.payload?.data?.details);
      }
    } catch (error) {
      console.error('getOrderList ~ error:', error);
    }
    setLoading(false);
  };
  const handleSearch = (e: any) => {
    try {
      const text = e?.target?.value;
      setSearch(text);
      if (text?.trim() !== '') {
        const list = orderData?.filter((x: any) =>
          x?.order_id?.toString().includes(text?.trim())
        );
        const list2 = orderData?.filter((x: any) =>
          x.product?.find((y: any) =>
            y?.name?.toLowerCase().includes(text?.trim().toLowerCase())
          )
        );
        setOrderList(list?.concat(list2));
      } else setOrderList(orderData);
    } catch (error) {
      console.error('handleSearch ~ error:', error);
    }
  };

  const handleDetails = async (i: number, order: any) => {
    setOrderLoadId(order?.order_id);
    if (order?.order_id && showDetailId !== i) {
      const id = Buffer.from((order?.order_id + 5021).toString());
      const response: any = await dispatch(ordertrack(id?.toString('base64')));
      if (response?.payload?.code === 200) {
        setTrackData(response.payload.data);
      } else {
        orderCRMErr.push(order?.order_id);
        setOrderCRMErr(orderCRMErr);
      }
    }
    setShowDetail(showDetailId === i ? -1 : i);
    setOrderLoadId(0);
  };
  const showProgess = (name: string) => {
    const processed = track?.statusList?.find(
      (item: any) => item.title === name && item.visible
    );
    if (processed?.title === name)
      return (
        <div className={styles.processed}>
          <div
            className={`${styles.circle} ${processed?.completestatus ? styles.green : styles.yellow} `}
          />
          <div>
            <h4>{name}</h4>
            <div className={styles.bgbox}>
              <div className={styles.status}>
                <div className={styles.confirmed}>
                  <div
                    className={`${styles.circle} ${processed?.completestatus ? styles.green : styles.yellow} `}
                  />
                  <div>
                    <p>
                      {processed?.sub.replace('.', '')} on{' '}
                      {convertDate(processed?.date, 'DD MMM, YYYY.')}
                    </p>
                  </div>
                </div>
                {!processed?.completestatus && (
                  <div className={styles.processed}>
                    <div className={styles.circle + ' ' + styles.grey} />
                    <div>
                      <p>Your Order will be shipped in 5-7 Days</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      );
  };
  const consolidateData = (data: any) => {
    const result: any = {};
    data.forEach((item: any) => {
      const { code, title, text, value } = item;
      const numericValue = parseFloat(value);
      if (!result[code]) {
        result[code] = {
          code,
          title,
          text,
          value: numericValue.toString(),
        };
      } else {
        result[code].value = (
          parseFloat(result[code].value) + numericValue
        ).toFixed(4);
        result[code].text = formatCurrency(result[code].value);
      }
    });
    return Object.values(result).map((item: any) => ({
      code: item.code,
      title: item.title,
      text: item.text,
      value: parseFloat(item.value).toFixed(4),
    }));
  };
  const GetPriceDetails = ({ priceDetails = [], orderTotal = 0 }) => {
    let total = 0;
    priceDetails?.forEach((x: any) => {
      if (x.code === 'total') total += Number(x.value);
    });
    const data: any = priceDetails;
    if (Number(orderTotal) !== total) {
      const left = Number(orderTotal) - total;
      if (!priceDetails?.find((x: any) => x.code === 'floor_handling_charge'))
        data.push({
          code: 'floor_handling_charge',
          text: '₹' + Math.ceil(left),
          title: 'Floor Handling Charge',
          value: Math.ceil(left),
        });
    }
    const finalDetails: any = consolidateData(data); // price.title !== "Today's Deal" &&
    return finalDetails.map(
      (price: any) =>
        Number(price.value) > 0 &&
        price.code !== 'total' && (
          <>
            {/* {price.title === 'Delivery Charge' && (<span>-------------</span>)} */}
            <div className={styles.pricedetails}>
              <span>{price.title}:</span>
              <span>
                {price.text?.replace(/RS|Rs/g, '₹').replace(/ /g, '')}
              </span>
            </div>
          </>
        )
    );
  };
  return (
    <section className="myaccount-right">
      <div className={styles.orderSection}>
        <div className={styles.cardheader}>
          <div className={styles.leftside}>
            <span className={styles['menu-mobile-btn']}>
              <span onClick={handleshow}>
                <WsStaticImage
                  src="/images/account/back.svg"
                  alt="Back Arrow"
                  width={30}
                  height={30}
                />
              </span>
            </span>
            <h3>Orders</h3>
          </div>
        </div>
        <div className={`${styles.cardheader} ${styles.cardheadermobile}`}>
          <div className={styles.rightside}>
            <div className={styles.formgroup}>
              <input
                type="text"
                placeholder="Search..."
                value={searchText}
                onChange={handleSearch}
              />
              <button className={styles.button}></button>
            </div>

            <Link href="/help-center" className={styles.helplink}>
              Need Help?
            </Link>
          </div>
        </div>

        {loading ? (
          <div
            style={{
              display: 'flex',
              minHeight: '400px',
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
        ) : (
          <div className={`container ${styles.maincard}`}>
            {orders?.map(
              (order: any, i: number) =>
                order.order_status_id === 2 && (
                  <div className={` ${styles.orderrow}`} key={'order' + i}>
                    <div className={`${styles.order}`}>
                      <div className={`cardlist`}>
                        <div className={`ordercard`}>
                          <div className={styles.orderHeader}>
                            <div>
                              <span>Order Id #</span>
                              <span>{order.order_id}</span>
                              <span> | </span>
                              <span>{order.date_added?.split('T')[0]}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {order?.product?.map((item: any, j: number) => (
                        <>
                          <div className={styles.carddetail} key={'item' + j}>
                            <div className={`row`}>
                              <div className="col9 col">
                                <div className={styles.ordergroup}>
                                  <div className={`${styles['orderimg']} w-1/2`}>
                                    <Link
                                      href={`/product/${item?.productDetails?.url}`}
                                    >
                                      <WsImage
                                        src={item?.productDetails?.image}
                                        // src="/images/account/placehold100x100.svg"
                                        // src={`${imageBaseUrl}${addCoordinatesToImagePath(item?.productDetails?.image, 750, 650)}`}
                                        alt="Product"
                                        className="img-thumbnail"
                                        width={100}
                                        height={100}
                                        quality={75}
                                      />
                                    </Link>
                                  </div>
                                  <div className={`${styles['ordercontent']} w-[60%]`}>
                                    <Link className='whitespace-normal block w-full'
                                      href={`/product/${item?.productDetails?.url}`}
                                    >
                                      <h3>{item.name}</h3>
                                    </Link>
                                    <p>Qty: {item.quantity}</p>
                                    <h4>{formatCurrency(item.total)}</h4>
                                    <p className={styles.badge}>
                                      <span
                                        className={styles.dotconfirmed}
                                      ></span>
                                      {item?.statusName}
                                      {/* Order Confirmed */}
                                    </p>


                                  </div>

                                </div>
                                {(
                                  <div className='flex justify-end items-center pb-2 pt-2 !mt-3 border-t border-b border-secondary200'>
                                    {item?.statusName === 'Delivered' && (
                                      <>
                                        <Link
                                          href={`https://www.woodenstreet.com/index.php?route=account/order/sap_invoice&order_id=${btoa(order?.order_id)}&line_no=${order.product[j].line_no}`}
                                          className={`${styles['download']} w-1/2`}
                                        // target='_blank'
                                        >
                                          <WsStaticImage
                                            src={'/images/account/download.svg'}
                                            alt="download"
                                            height={28}
                                            width={18}
                                            className='inline-block -mt-[3px] !mr-1 !mb-0'
                                          />
                                          Download Invoice
                                        </Link>
                                      </>
                                    )}

                                    <WsButton className='!w-1/2 !text-font15'

                                      isLoading={
                                        isOrderLoadId === order?.order_id
                                      }
                                      // className={styles.btnoutlineprimary}
                                      // onClick={() => console.log(
                                      //   'jj', j, order.product[j].product_id
                                      // )

                                      // }
                                      onClick={() => {
                                        const url = `${process.env.NEXT_PUBLIC_PHP_URL}/index.php?route=account/ordertrack&id=${btoa(order.product[j].crm_product_id + 5021)}&type=2&cs=ns&c=${btoa(order.customer_id)}&p=${btoa(order?.telephone)}`;
                                        window.open(url, '_blank');
                                      }}
                                    >
                                      {/* {showDetailId === i ? 'Hide' : 'View'} */}
                                      View Order Details{/* Track this Product */}
                                    </WsButton>
                                  </div>

                                )}
                              </div>
                            </div>
                          </div>
                        </>
                      ))}
                      {showDetailId === i && (
                        <>
                          <div className={styles.carddetail}>
                            <div className={styles.orderexpand}>
                              <div className={styles.status}>
                                <div className={styles.confirmed}>
                                  <div
                                    className={
                                      styles.circle + ' ' + styles.green
                                    }
                                  />
                                  <div>
                                    <h4>Order Confirmed</h4>
                                    <div className={styles.bgbox}>
                                      <div className={styles.status}>
                                        <div className={styles.confirmed}>
                                          <div
                                            className={`${styles.circle} ${styles.green}`}
                                          />
                                          <div>
                                            <p>
                                              Your Order has been Confirmed on{' '}
                                              {convertDate(
                                                order?.date_added,
                                                'DD MMM, YYYY.'
                                              )}
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                {orderCRMErr?.includes(order?.order_id) ? (
                                  <>
                                    {/* <div className={styles.txtErr}>Order CRM data not found</div> */}
                                  </>
                                ) : (
                                  <>
                                    {showProgess('Processed')}
                                    {showProgess('Assign to Production')}
                                    {showProgess('Packed & Ready to Dispatch')}
                                    {showProgess('Shipped')}
                                    {showProgess('Received at DC')}
                                    {showProgess('Out for delivery')}
                                    {showProgess('Delivered')}
                                    {showProgess('Return')}
                                    {showProgess('Product Canceled')}
                                  </>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className={styles.addressinfo}>
                            <div className={styles.addresssection}>
                              <h2>Delivery Address</h2>
                              <p>
                                {`${order.payment_firstname} ${order.payment_lastname}`}
                              </p>
                              <p>
                                {`${order.shipping_address_1 ?? ''}, ${order.shipping_address_2 ?? ''}, ${order.shipping_address_3 ?? ''}`}
                              </p>
                              <p>
                                {order.shipping_city ?? ''}{' '}
                                {order.shipping_zone ?? ''}{' '}
                                {order.shipping_postcode ?? ''}
                              </p>
                              {/* <p>{order.shipping_country}</p> */}
                              {order.telephone && (
                                <p>Phone: +{order.telephone}</p>
                              )}
                            </div>

                            <div className={styles.pricesection}>
                              <h2>Price Details</h2>
                              <GetPriceDetails
                                orderTotal={order.total}
                                priceDetails={order.totals}
                              />
                              <div className={styles.pricedetails}>
                                <span />
                                <span>----------------</span>
                              </div>
                              <div className={styles.pricedetails}>
                                <span>Total:</span>
                                <span>{formatCurrency(order.total)}</span>
                              </div>
                              {/*<div className={styles.pricedetails}>
                              <span>Payment Mode -</span>
                              <span>UPI</span>
                            </div>
                          <div className={styles.pricedetails}>
                            <span>Payment Mode -</span>
                            <span>{order.payment_code}</span>
                          </div>*/}
                            </div>
                          </div>
                        </>
                      )}

                    </div>
                  </div>
                )
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default AccountMainMobile;
