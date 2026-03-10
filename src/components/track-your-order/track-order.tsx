import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';

import { AppDispatch } from '@/store';
import {
  hideForgot,
  hideLogin,
  hideSignUp,
  showForgot,
  showLoginModal,
  showSignUp,
} from '@/store/features/loginSlice';
import formatCurrency, { convertDate } from '@/utils/common';
import { useDispatch } from 'react-redux';
import WsImage from '../common/WsImage';
import styles from './style.module.scss';
// import { ordertrack } from '@/store/features/orderSlice';
// import WsButton from '../common/WsButton';

interface Props {
  isMobile: boolean;
  // Define the props for your component here
}

const AccountMain: React.FC<Props> = ({
  isMobile,
  /* Destructure props here */
}) => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [order, setOrder] = useState<any>({});
  // const [track, setTrackData] = useState<any>({});
  // const [isLoading, setLoading] = useState(false);
  // const [isShow, setShow] = useState(false);
  // const [orderCRMErr, setOrderCRMErr] = useState<any[]>([]);
  useEffect(() => {
    if (router?.query?.orderid) {
      const order: any = localStorage.getItem('order');
      const orderId = JSON.parse(order)?.order_id;
      if (orderId) setOrder(JSON.parse(order));
      else router.push('/track-order-by-email');
    }
  }, []);

  const onLogClick = (e: any) => {
    e.preventDefault();
    dispatch(hideSignUp());
    dispatch(hideForgot());
    dispatch(showLoginModal());
  };
  const onRegClick = (e: any) => {
    e.preventDefault();
    dispatch(showLoginModal());
    dispatch(hideLogin());
    dispatch(hideForgot());
    dispatch(showSignUp());
  };
  const onForgotClick = (e: any) => {
    e.preventDefault();
    dispatch(showLoginModal());
    dispatch(hideLogin());
    dispatch(hideSignUp());
    dispatch(showForgot());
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
  //   const finalDetails: any = consolidateData(priceDetails); //price.title !== "Today's Deal" &&
  //   return finalDetails.map(
  //     (price: any) =>
  //       Number(price.value) > 0 &&
  //       !price.code.includes('total') && (
  //         <>
  //           <div className={styles.pricedetails}>
  //             <span>{price.title}:</span>
  //             <span>
  //               {price.text?.replace(/RS|Rs/g, '₹').replace(/ /g, '')}
  //             </span>
  //           </div>
  //         </>
  //       )
  //   );
  // };
  // const getTrack = async () => {
  //   setShow(false);
  //   setLoading(true); // if (order?.crm_id) {
  //   const id = Buffer.from((order?.order_id + 5021).toString());
  //   const response: any = await dispatch(ordertrack(id?.toString('base64')));
  //   if (response?.payload?.code === 200) setTrackData(response.payload.data);
  //   // else {orderCRMErr.push(order?.order_id);setOrderCRMErr(orderCRMErr);}
  //   setLoading(false);
  //   setShow(true);
  // };
  // const showProgess = (name: string) => {
  //   const processed = track?.statusList.find(
  //     (item: any) => item.title === name && item.visible
  //   );
  //   if (processed?.title === name)
  //     return (
  //       <div className={styles.processed}>
  //         <div
  //           className={`${styles.circle} ${processed?.completestatus ? styles.green : styles.yellow} `}
  //         />
  //         <div>
  //           <h4>{name}</h4>
  //           <div className={styles.bgbox}>
  //             <div className={styles.status}>
  //               <div className={styles.confirmed}>
  //                 <div
  //                   className={`${styles.circle} ${processed?.completestatus ? styles.green : styles.yellow} `}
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
    <>
      <div className="my-account bg-gray">
        <div className="container-fluid">
          <div className="row-ws">
            {!isMobile && (
              <div className="col4 col-ws">
                <section className={styles.myaccountleft}>
                  <div className={styles.profileleft}>
                    <div>
                      <nav className={styles.menu}>
                        <ul>
                          <li className='border-b border-secondary200'>
                            <Link href="/login" onClick={onLogClick}>
                              Login
                            </Link>
                          </li>
                          <li className='border-b border-secondary200'>
                            <Link href="/register" onClick={onRegClick}>
                              Register
                            </Link>
                          </li>
                          <li className='border-b border-secondary200'>
                            <Link href="/forgotten" onClick={onForgotClick}>
                              Forgotten Password
                            </Link>
                          </li>
                          <li>
                            <Link href="/help-center">Help Desk</Link>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </div>
                </section>
              </div>
            )}
            <div className="col8 col-ws">
              <section className="myaccount-right">
                <div className={styles.orderSection}>
                  <div className={styles.cardheader}>
                    <div className={styles.leftside}>
                      <span>
                        {' '}
                        Order Id <b>#{order?.order_id}</b> |{' '}
                        {order.date_added
                          ? convertDate(order.date_added, 'DD MMM YYYY')
                          : ''}
                      </span>
                    </div>
                    <div className={styles.rightside}>
                      <Link href="/help-center" className={styles.helplink}>
                        Need Help?
                      </Link>
                    </div>
                  </div>
                  <div className={`container ${styles.maincard}`}>
                    <div className={` ${styles.orderrow}`}>
                      <div className={`${styles.order}`}>
                        {order?.product?.map((item: any, j: number) => (
                          <div className={styles.carddetail} key={'item' + j}>
                            <div className="row">
                              <div className="col8 col">
                                <div className={styles.ordergroup}>
                                  <div className={styles.orderimg}>
                                    {/* <Link
                                      href={`/product/${item?.productDetails?.url}`}
                                    > */}
                                    <WsImage
                                      src={item?.productDetails?.image}
                                      // src={`${imageBaseUrl}${addCoordinatesToImagePath(item?.productDetails?.image, 750, 650)}`}
                                      alt="Product"
                                      className="img-thumbnail"
                                      width={100}
                                      height={100}
                                      quality={75}
                                    />
                                    {/* </Link> */}
                                  </div>
                                  <div className={styles.ordercontent}>
                                    {/* <Link
                                      href={`/product/${item?.productDetails?.url}`}
                                    > */}
                                    <h3>{item.name}</h3>
                                    {/* </Link> */}
                                    <p>Qty: {item.quantity}</p>
                                    <h4>{formatCurrency(item.total)}</h4>

                                  </div>

                                </div>
                              </div>

                              <div className="col4 col text-left md:text-center">
                                <p className='font-pangramregular text-left md:text-center'> {item?.statusName}</p>
                                <div className={`${styles.orderActions} !inline-block md:m-2 !mx-0`}>
                                  {/* <span className={styles.badge}>
                                    <span
                                      className={`${styles.dot} ${styles.dotconfirmed}`}
                                    />
                                    Order Confirmed
                                  </span> */}

                                  <a
                                    target='_blank'
                                    className={styles.btnoutlineprimary}
                                    // onClick={getTrack}
                                    // isLoading={isLoading}
                                    href={`${process.env.NEXT_PUBLIC_PHP_URL}/index.php?route=account/ordertrack&id=${btoa(order?.order_id + 5021)}&type=2&cs=ns&product_id=${btoa(item?.productId + 5021)}`}
                                  >
                                    Track this Product
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* {orderCRMErr.includes(order?.order_id) ? ('Order CRM data not found') : (  )} */}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
        {/* )} */}
      </div>
    </>
  );
};

export default AccountMain;
