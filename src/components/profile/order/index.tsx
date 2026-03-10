import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { AppDispatch } from '@/store';
import { getOrder } from '@/store/features/orderSlice';
import formatCurrency from '@/utils/common';
import styles from './style.module.scss';
// import { useZendesk } from 'react-use-zendesk';
import WsButton from '@/components/common/WsButton';
import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';

// const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
interface Props {
  // Define the props for your component here
}

const AccountMain: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  // const { open } = useZendesk();
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(true);

  const [orders, setOrderList] = useState<any[]>([]);
  const [isOrderLoadId] = useState(0);
  const [searchText, setSearch] = useState<any[]>([]);
  const [orderData, setOrderData] = useState<any[]>([]);
  useEffect(() => {
    getOrderList();
  }, []);
  const getOrderList = async () => {
    setLoading(true);
    const response: any = await dispatch(getOrder());
    if (response?.payload?.code === 200) {
      setOrderList(response?.payload?.data?.details);
      setOrderData(response?.payload?.data?.details);
    }
    setLoading(false);
  };
  const handleSearch = (e: any) => {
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
  };

  // const consolidateData = (data: any) => {
  //   const result: any = {};
  //   data.forEach((item: any) => {
  //     const { code, title, text, value } = item;
  //     const numericValue = parseFloat(value);
  //     if (!result[code]) {
  //       result[code] = {
  //         code,
  //         title,
  //         text,
  //         value: numericValue.toString(),
  //       };
  //     } else {
  //       result[code].value = (
  //         parseFloat(result[code].value) + numericValue
  //       ).toFixed(4);
  //       result[code].text = formatCurrency(result[code].value);
  //     }
  //   });
  //   return Object.values(result).map((item: any) => ({
  //     code: item.code,
  //     title: item.title,
  //     text: item.text,
  //     value: parseFloat(item.value).toFixed(4),
  //   }));
  // };

  // const GetPriceDetails = ({ priceDetails = [], orderTotal = 0 }) => {
  //   let total = 0;
  //   priceDetails?.forEach((x: any) => {
  //     if (x.code === 'total') total += Number(x.value);
  //   });
  //   const data: any = priceDetails;
  //   if (Number(orderTotal) !== total) {
  //     const left = Number(orderTotal) - total;
  //     if (!priceDetails?.find((x: any) => x.code === 'floor_handling_charge'))
  //       data.push({
  //         code: 'floor_handling_charge',
  //         text: '₹' + Math.ceil(left),
  //         title: 'Floor Handling Charge',
  //         value: Math.ceil(left),
  //       });
  //   }
  //   const finalDetails: any = consolidateData(data); // price.title !== "Today's Deal" &&
  //   return finalDetails.map(
  //     (price: any) =>
  //       price.code !== 'total' &&
  //       Number(price.value) > 0 && (
  //         <>
  //           {/* {price.title === 'Delivery Charge' && (<span>-------------</span>)} */}
  //           <div className={styles.pricedetails}>
  //             <span>{price.title}:</span>
  //             <span>
  //               {price?.text?.replace(/RS|Rs/g, '₹').replace(/ /g, '')}
  //             </span>
  //           </div>
  //         </>
  //       )
  //   );
  // };
  // const showProgess = (name: string) => {
  //   const processed = track?.statusList?.find(
  //     (item: any) => item.title === name && item.visible
  //   );
  //   const isReturn = name === 'Return' || name === 'Product Canceled';
  //   if (processed?.title === name)
  //     return (
  //       <div className={styles.confirmed}>
  //         <div
  //           className={`${styles.circle} ${processed?.completestatus && !isReturn ? styles.green : styles.yellow} `}
  //         />
  //         <div>
  //           <h4>{name}</h4>
  //           <div className={styles.bgbox}>
  //             <div className={styles.status}>
  //               <div className={styles.confirmed}>
  //                 <div
  //                   className={`${styles.circle} ${processed?.completestatus && !isReturn ? styles.green : styles.orange} `}
  //                 />
  //                 <div>
  //                   <p>
  //                     {processed?.sub.replace('.', '')} on{' '}
  //                     {convertDate(processed?.date, 'DD MMM, YYYY.')}
  //                   </p>
  //                 </div>
  //               </div>
  //               {!processed?.completestatus && (
  //                 <div className={styles.processed}>
  //                   <div className={styles.circle + ' ' + styles.grey} />
  //                   <div>
  //                     <p>Your Order will be shipped in 5-7 Days</p>
  //                   </div>
  //                 </div>
  //               )}
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     );
  // };

  return (
    <section className="myaccount-right">
      <div className={styles.orderSection}>
        <div className={styles.cardheader}>
          <div className={styles.leftside}>
            <h3>My Orders</h3>
            <p>Track Your Order, Check Details & More</p>
          </div>
          <div className={styles.rightside}>
            <div className={styles.formgroup}>
              <input
                type="text"
                placeholder="Search..."
                value={searchText}
                onChange={handleSearch}
              />
              <button className={styles.button} />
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
                        <div className={styles.carddetail} key={'item' + j}>
                          <div className={`row`}>
                            <div className="col8 col">
                              <div className={styles.ordergroup}>
                                <div className={styles.orderimg}>
                                  <Link
                                    href={
                                      '/product/' + item?.productDetails?.url
                                    }
                                  >
                                    <WsImage
                                      key={item?.productId}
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
                                <div className={styles.ordercontent}>
                                  <Link
                                    href={
                                      '/product/' + item?.productDetails?.url
                                    }
                                  >
                                    <h3>{item.name}</h3>
                                  </Link>
                                  <p>Qty: {item.quantity}</p>
                                  <h4>{formatCurrency(item.total)}</h4>
                                  {item?.statusName === 'Delivered' && (
                                    <>
                                      <Link
                                        href={`https://www.woodenstreet.com/index.php?route=account/order/sap_invoice&order_id=${btoa(order?.order_id)}&line_no=${order.product[j].line_no}`}
                                        className={styles.download}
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

                                </div>
                              </div>
                            </div>
                            <div className={`col4 col`}>
                              <div className={styles.orderActions}>
                                <span className={styles.badge}>
                                  <span className={styles.dotconfirmed} />
                                  {item?.statusName}
                                </span>
                                {(
                                  <WsButton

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
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
            )}
            {orders?.length === 0 && (
              <div className={`${styles['empty-order']} text-center`}>
                <figure>
                  <WsStaticImage
                    src={'/images/empty-order.svg'}
                    alt="empty"
                    quality={75}
                    width={150}
                    height={150}
                    className='mx-auto mb-5'
                    // loading={'lazy'}
                    priority={false}
                  />
                </figure>
                <span> You have no orders!</span>
                <p className='!m-0 pt-1 font-pangramregular text-secondary600'>There are no recent orders to show</p>
                <Link href="/" className={`${styles['btn-common']} inline-block mt-5`}>
                  Start Shopping
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default AccountMain;
