import { getCookie, setCookie } from 'cookies-next';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import { shipSvg } from '@/components/product-detail/main/delivery-form';
import { AppDispatch } from '@/store';
import { checkPin } from '@/store/features/commonSlice';
import { addPincodeLead, addProductPinLeads } from '@/store/features/crmSlice';
import {
  getStoreLocation,
  getStoresPincode,
  setStorePincode,
} from '@/store/features/storeLocationSlice';
import {
  calculateDistance /* convertDate */,
  decodeHTMLEntities,
  getWhatsappStoreLink,
} from '@/utils/common';
// import { email, phoneRegex } from '@/utils/commonValidations';
import styles from './style.module.scss';
// const Qty = dynamic(() => import('@/components/product-detail/main/qty'));
// const ShopButtons = dynamic(() => import('../shop-buttons'));
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
type DeliveryTypes = {
  product: any;
  // quantity: number;
  setQuantity: (n: number | ((prevQuantity: number) => number)) => void;
  addedToCart: boolean;
  handleAddToCartClick: () => void;
  handleBuyNow: () => void;
  quantity: any;
};

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const DeliveryForm: React.FC<DeliveryTypes> = ({
  product,
  // handleAddToCartClick,
  // setQuantity,
  // quantity,
  // addedToCart,
  // handleBuyNow,
}) => {
  const city = getCookie('city');

  const [tel, setTel] = useState('');
  const [name, setName] = useState('');
  const [chages, setChage] = useState(0);
  // const [outTxt, setOutTxt] = useState('');
  // const [outError, setError] = useState('');
  const [pincode, setPincode] = useState(useSelector(getStoresPincode));
  const [sideErr, setSideErr] = useState(false);
  // const [emailText, setEmail] = useState(false);
  const [pinSearch, setPinSearch] = useState('');
  const [telError, setTelError] = useState(false);
  const [pinError, setPinError] = useState(false);
  // const [outSubmit, setOutSubmit] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [location, setLocation] = useState<any[]>([]);
  const [isTextEnable, setEnabletext] = useState(true);
  const [isTooltipShow, setTooltipShow] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState('');
  const [storeLocation, setStoreLocation] = useState<any[]>([]);
  const [isTooltipInputShow, setTooltipInputShow] = useState(false);
  const [placeHolder, setPlaceHolder] = useState<string>('313001,Udaipur');
  const dispatch = useDispatch<AppDispatch>();
  const [timeLine, setTimeLine] = useState(null);
  const pin = getCookie('pincode');
  const stores = useSelector(getStoresPincode);

  useEffect(() => {
    const fetchData = async () => {
      if (pin && city) {
        setPincode(pin + ' : ' + city.toLocaleUpperCase());
        setEnabletext(false);
        const timeLines = await getTimeLine(pin, product); // Use 'pin' instead of 'pincode'
        setTimeLine(timeLines);
        if (localStorage.location) {
          const location = JSON.parse(localStorage.location);
          if (location?.length > 0) {
            location.forEach((loc: any) => {
              if (!loc.distance) {
                const distance = getDistance(loc);
                if (distance) loc.distance = distance;
                else loc.distance = 200;
              }
            });
            const locat = location.sort(
              (a: any, b: any) => a.distance - b.distance
            );
            setLocation(locat);
            setStoreLocation(locat);
          }
        } else if (!chages) callPinAPi(pin);
        else setLocation([]);
      } else {
        setPincode('');
        setLocation([]);
        setPlaceHolder('');
      }
    };
    fetchData();
  }, [product?.product_id, stores]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.replace(/[^0-9]/g, '').slice(0, 6);
    setPinError(false);
    setPincode(value);
  };
  // const getDate = (count: number) => {
  //   const day = new Date(Date.now() + count * 24 * 60 * 60 * 1000);
  //   const date = convertDate(day.toJSON(), 'DD MMM');
  //   return date;
  // };
  const handleChangeClick = () => {
    setPincode('');
    setDeliveryStatus('');
  };

  // const handleIncrement = () => {
  //   setQuantity((prevQuantity) => prevQuantity + 1);
  // };

  // const handleDecrement = () => {
  //   setQuantity((prevQuantity) => (prevQuantity > 1 ? prevQuantity - 1 : 1));
  // };

  // const handleQuantityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   const value = parseInt(event.target.value, 10);
  //   if (!isNaN(value) && value > 0) {
  //     setQuantity(value);
  //   }
  // };

  // const handleQuantityChange = (newQuantity: number) => {
  //   setQuantity(newQuantity);
  // };

  const handleSidebar = (e?: any) => {
    e.preventDefault();
    setSidebarOpen(!isSidebarOpen);
  };

  const handleApplyClick = async () => {
    try {
      setChage(0);
      setPinError(false);
      setTooltipShow(false);
      setTooltipInputShow(false);
      if (isTextEnable) {
        if (pincode.length !== 6) {
          setPinError(true);
        } else {
          callPinAPi(pincode);
          const timeLines = await getTimeLine(pincode, product);
          setTimeLine(timeLines);
        }
      } else {
        setPincode('');
        setEnabletext(true);
      }
    } catch (error) {
      setPinError(true);
      console.error('handleApplyClick ~ error:', error);
    }
  };

  const getTimeLine = async (pin: string, product: any) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/getPin`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            pincode: pin,
            quantity: product?.quantity,
            product_id: product?.product_id,
            p_price: product?.special_price,
            productshiping: product?.speed_shipping_days,
            installReq: `${product?.furniture_type}_${product?.material_type}`,
            material_type: product?.material_type,
            material: product?.material_code,
            brand: product?.brand,
          }).toString(),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();

      // Ensure timeLine is a string (HTML or similar)
      const timeLine = data?.data?.data?.delivery_charges; // Extract message or any HTML content
      if (data?.data?.data?.pincodeData?.dataValues?.city) {
        setCookie('city', data?.data?.data?.pincodeData?.dataValues?.city);
      }
      setTimeLine(timeLine);
      return timeLine;
    } catch (error) {
      console.error('getTimeLine ~ error:', error);
      return null;
    }
  };

  const callPinAPi = async (pin: string, flag?: boolean) => {
    try {
      setChage(0);
      setEnabletext(false);
      const post = {
        pincode: pin,
        leadbaseprice: product.price,
        productId: product.product_id,
        categoryId: product.category_id,
      };
      const res = await dispatch(getStoreLocation({ pin }));
      if (res?.payload && res?.payload?.length > 0) {
        setPinError(false);
        setTooltipShow(false);
        setTooltipInputShow(false);
        dispatch(addProductPinLeads(post));
      } else if (res?.payload == false && !timeLine) {
        setLocation([]);
        setTooltipShow(true);
        setTooltipInputShow(true);
      } else {
        if (flag) setSideErr(true);
        setLocation([]);
        await dispatch(checkPin({ pincode: pin }))
          .then((res: any) => {
            if (res?.payload?.code === 200) {
              const row = res?.payload?.data?.rows;
              if (row?.city && row?.pincode) {
                setCookie('city', row.city);
                row.state && setCookie('state', row.state);
                if (Number(row.pincode)) {
                  setCookie('pincode', row.pincode);
                  dispatch(setStorePincode(row.pincode));
                }
                setPlaceHolder(
                  row.pincode + ', ' + row.city.toLocaleUpperCase()
                );
                setPincode(pin + ' : ' + row.city.toLocaleUpperCase());
                const dis = getDistance(row);
                const charge = dis ? getDeliveryCharge(dis) : 0;
                charge > 0 && setChage(charge);
                dispatch(addProductPinLeads(post));
              } else {
                setPlaceHolder('');
                setPlaceHolder(pin);
                setPinError(true);
                setTooltipInputShow(true);
                setTooltipShow(true);
                localStorage.removeItem('location');
              }
            }
          })
          .catch((err: any) => console.error('error:', err));
      }
    } catch (error) {
      setPinError(true);
      console.error('callPinAPi ~ error:', error);
    }
  };
  const getDeliveryCharge = (distance: any) => {
    // let amount: any = 0;if (['ZFG1', 'ZFG2', 'ZFG4'].includes(product.material))amount = Math.round(distance * 2 * 15); else
    const amount = Math.round(distance * 10 * 36);
    const delivery_charges = amount;
    // const delivery_charges = special_price / 2 > amount ? amount : 0;
    return delivery_charges;
  };
  const inputRef = useRef<HTMLInputElement>(null);
  const handlePinSearch = (e: any) => {
    const value = e.target.value.trim().replace(/[^0-9]/g, '');
    if (value.length < 7) {
      setPinSearch(value);
      if (value.length > 0) {
        if (value.length === 6 && !pincode.includes(value)) {
          callPinAPi(value, true);
          inputRef.current?.blur();
        }
      } else if (location) setStoreLocation(location);
    }
  };
  const handlePinLeads = async () => {
    if (name?.trim().length < 3) setNameError(true);
    if (tel?.length < 10) setTelError(true);
    else if (name?.length > 2 && tel?.length === 10) {
      const post = { name, mobile: tel, pincode };
      const leadId: any = await dispatch(addPincodeLead(post));
      if (leadId?.payload?.data?.data?.leadId) {
        setCookie('leadIdjour', leadId?.payload?.data?.data?.leadId, {
          maxAge: 1 * 24 * 60 * 60,
          path: '/',
        });
        setCookie('leadIdjourMob', post.mobile, {
          maxAge: 1 * 24 * 60 * 60,
          path: '/',
        });
      }
      setName('');
      setTel('');
      setTooltipInputShow(false);
      setTimeout(() => {
        handleTooltipShow();
      }, 5000);
    }
  };
  const handleTooltipShow = () => setTooltipShow(false);
  const handleChange = (e: any) => {
    const value = e.target.value
      .replace(/[^a-zA-Z ]/g, '')
      .replace(/(\..*)\./g, '$1');
    setName(value);
    setNameError(false);
  };
  const handlePinChange = (e: any) => {
    const text = e.target.value;
    const numericValue = text.replace(/[^0-9]/g, '');
    if (text.length <= 10) setTel(numericValue);
    setTelError(false);
  };
  const titleBar = () => (
    <div className={styles.sliderhead}>
      <p>Search by pincode</p>
      <div className={styles.field}>
        <span className={styles.currentLoc}>
          <WsStaticImage
            src={'/images/header/gps.svg'}
            alt="Current Location"
            width={18}
            height={18}
            //loading="eager"
            priority
          />
        </span>
        <input
          ref={inputRef}
          type="tel"
          inputMode="numeric"
          pattern="[0-9]*"
          name="Search"
          placeholder="Enter Pincode"
          className={`${styles.field__input}`}
          maxLength={6}
          id="storeSliderPin"
          autoComplete="off"
          onChange={handlePinSearch}
          value={pinSearch}
        />
        {sideErr && (
          <p className={styles.pinError}>
            Delivery option not available on requested area.
          </p>
        )}
      </div>
    </div>
  );
  const sidebarUI = () => {
    return (
      <div className={styles.storeSlider}>
        <div className={styles['deliver-div']}>
          <div id="msg" className={styles.delivertooltip}>
            <ul className={`${styles['nearestStore']} !mb-24`}>
              {storeLocation.map((item: any, i: number) => (
                <li key={i} className={styles['liSorting']}>
                  <div className={styles['flex']}>
                    <Link href={'/' + item?.url} target='_blank'>
                      <WsImage
                        customerLoader={false}
                        src={item?.mid1_banner_image?.[0]?.image}
                        // src={`${imageBaseUrl?.replaceAll('/cache', '')}${item.mid1_banner_image[0].image}`}
                        alt="store-Image"
                        width={140}
                        height={90}
                        className={styles['store-img']}
                        key={item?.title + i}
                      />
                    </Link>

                    <p className={styles['address']}>
                      <Link target="_blank" href={'/' + item?.url}>{item?.title}</Link>
                      <span className={styles['addressdetail']}>
                        {item?.display ?? item?.store_address}
                      </span>
                      {distanceUI2(item)}
                    </p>
                  </div>
                  <p className={styles['flex-box']}>
                    <Link
                      target="_blank"
                      className={`${styles.direction} flex items-center `}
                      rel="nofollow"
                      href={getWhatsappStoreLink(item?.title)}
                    >
                      <WsStaticImage
                        src={'/images/svg/whatsapp.svg'
                        }
                        quality={75}
                        alt="location"
                        width={18}
                        height={18}
                        //loading="eager"
                        priority
                      />
                      Get Direction
                    </Link>
                    <a
                      href="tel:+91-9314444747"
                      className={`${styles.storeNum} flex items-center`}
                    >
                      <WsStaticImage
                        src={'/images/header/phone.svg'}
                        alt="phone"
                        width={18}
                        height={18}
                        //loading="eager"
                        priority
                      />
                      <span>+91-9314444747</span>
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  };

  const getDistance = (arg: any) => {
    try {
      if (
        (arg?.latitude?.length > 0 || arg?.lat?.length > 0) &&
        (arg.longitude?.length > 0 || arg.long?.length > 0) &&
        arg?.wlat?.length > 0 &&
        arg.wlong?.length > 0
      ) {
        const dist = calculateDistance(
          arg.latitude ?? arg?.lat,
          arg.longitude ?? arg.long,
          arg.wlat,
          arg.wlong
        );
        return dist;
      }
      return false;
    } catch (error) {
      console.error('getDistance Error: ', error);
    }
    return 0;
  };
  const distanceUI = (loc: any) => {
    let distance = loc?.distance;
    if (!distance) distance = getDistance(loc);
    if (distance)
      return (
        <b className={styles['distance']} id="store_144">
          Approx {distance} Km Away
        </b>
      );
    return <></>;
  };
  const distanceUI2 = (loc: any) => {
    let distance = loc?.distance;
    if (!distance) {
      if (
        loc?.latitude?.length > 0 &&
        loc.longitude?.length > 0 &&
        loc?.wlat?.length > 0 &&
        loc.wlong?.length > 0
      )
        distance = getDistance(loc);
    }
    if (distance && distance < 200)
      return (
        <span className={styles['distance']}>
          {/* <WsStaticImage
            src={'/images/header/location-orange.svg'}
            alt="location"
            width={18}
            height={18}
            //loading="eager"
            priority
          /> */}
          Approx {distance} Km Away
        </span>
      );
    return <></>;
  };
  // const outOfStockSubmit = async () => {
  //   let emailFlag = false;
  //   let phoneFlag = false;
  //   const msg = 'Please Enter Correct Email Id!';
  //   const msg2 = 'Please Enter Correct Mobile Number!';
  //   if (outTxt.match(email)) {
  //     emailFlag = true;
  //   } else if (outTxt.match(phoneRegex)) {
  //     phoneFlag = true;
  //   }
  //   if (emailFlag || phoneFlag) {
  //     setOutTxt('');
  //     setOutSubmit(true);
  //     const post = {
  //       productId: product.product_id,
  //       categoryId: product.category_id,
  //       ...(emailFlag && { email: outTxt }),
  //       ...(phoneFlag && { phone: outTxt }),
  //     };
  //     await dispatch(outOfStockLeads(post));
  //   } else setError(emailText ? msg : msg2);
  // };

  return (
    <>
      {/* <div className={styles['add-to-card-section']}>
        <Qty product={product} onQuantityChange={handleQuantityChange} />
        {product.quantity > 0 ? (
          <ShopButtons
            addedToCart={addedToCart}
            handleAddToCartClick={handleAddToCartClick}
            handleBuyNow={handleBuyNow}
          />
        ) : (
          <div className={styles.OutStock}>
            {!outSubmit ? (
              <>
                <label>Currently this item is Out of Stock!</label>
                <span>
                  Do you want us to let you know when it is back in stock?
                </span>
                <div
                  className={`${styles['inputbx']} ${styles['field']}`}
                  id="myForm"
                >
                  {outTxt.length > 0 && (
                    <label className={styles.field__label}>
                      Email Or Number
                    </label>
                  )}
                  <input
                    type="text"
                    value={outTxt}
                    // oninput="this.value = this.value.replace(/[^a-zA-Z0-9@.#]/g, '').replace(/(\..*)\./g, '$1');"
                    placeholder="Enter email or phone no."
                    className={`${styles['input']} ${styles['field__input']} ${styles['mobNumber']}`}
                    onChange={(e: any) => {
                      setError('');
                      const val = e.target.value;
                      const text = val
                        .replace(/[^a-zA-Z0-9@.]/g, '')
                        .replace(/(\..*)\./g, '$1');
                      if (text?.length === 1) {
                        setEmail(!Number(text));
                        setOutTxt(text);
                      } else if (!Number(text?.charAt(0))) {
                        setOutTxt(text);
                        !emailText && setEmail(true);
                      } else {
                        const numericValue = text.replace(/[^0-9]/g, '');
                        if (numericValue?.length < 11) {
                          emailText && setEmail(false);
                          setOutTxt(numericValue);
                        }
                      }
                    }}
                  />
                  <button
                    type="button"
                    className={styles.btnStock}
                    onClick={outOfStockSubmit}
                  >
                    Notify Me
                  </button>
                  {outError && <small className={styles.err}>{outError}</small>}
                </div>
              </>
            ) : (
              <span className={styles.thank}>
                Thank you for submitting your details
              </span>
            )}
          </div>
        )}
      </div> */}
      <div className={`${styles.deliverForm} md:!px-8 !mt-0 !mb-1 !shadow-none`}>
        <span
          className={`${styles.titleFinish} tracking-wide !font-pangrammedium !text-font15 text-darkColor`}
        >
          Check Delivery Date
        </span>
        <div className={styles.changebox}>
          <div className={styles.formPin}>
            <label className={styles.field__label}></label>
            <input
              type="text"
              placeholder="Pincode"
              className={styles.field__input}
              maxLength={6}
              value={pincode}
              onChange={handleInputChange}
              disabled={!isTextEnable}
            />
            <input
              type="button"
              placeholder={placeHolder}
              value={isTextEnable ? 'Apply' : 'Check'}
              className={`${styles.btnDelivry} ${styles.apply}`}
              onClick={handleApplyClick}
            />
            <input
              type="button"
              value="Change"
              className={`${styles.btnDelivry} ${styles.change}`}
              onClick={handleChangeClick}
              style={{ display: deliveryStatus ? 'inline-block' : 'none' }}
            />
            {pinError && (
              <p className={styles.pinError}>
                {pincode.length < 6
                  ? 'Please enter a valid Pincode'
                  : 'Delivery option not available on requested area.'}
              </p>
            )}
          </div>
          {chages ? null : !timeLine && location?.length == 0 ? (
            <p className={styles.delNote}>
              Enter Your Pincode to Check Delivery Availability, Assembly
              Information & Additional Details
            </p>
          ) : (
            <></>
          )}
          {/* {deliveryStatus && (
            <div id="msg" className={styles.deliverTooltip} style={{ display: 'block' }}>
              <svg width="19"height="14"viewBox="0 0 19 14"fill="none"xmlns="http://www.w3.org/2000/svg">
                <path d="M17.25 1.75046L6.75 12.25L1.5 7.00046"stroke="#43A046"strokeWidth="3"strokeLinecap="round"strokeLinejoin="round"></path>
              </svg>
              Status: <span className={styles.greenText}>{deliveryStatus}</span>
            </div>
          )} */}
          {!timeLine && isTooltipShow && (
            <div id="msg" className={styles['deliver-tooltip']}>
              <div className={styles.available}>
                <span
                  id="errorMsg"
                  style={{ display: isTooltipInputShow ? 'none' : 'block' }}
                >
                  Thank you for submitting your details !
                </span>
                {isTooltipInputShow && (
                  <>
                    <div className={styles.flexBox}>
                      <div
                        className={`${styles.field} ${name?.length > 0 ? styles['field--not-empty'] : ''}`}
                      >
                        <label className={styles.field__label}>Full Name</label>
                        <input
                          type="text"
                          placeholder="Full Name"
                          value={name}
                          className={`${nameError ? styles['text-error'] : ''} ${styles.field__input}`}
                          onChange={handleChange}
                        />
                      </div>
                      <div
                        className={`${styles.field} ${tel?.length > 0 ? styles['field--not-empty'] : ''}`}
                      >
                        <label className={styles.field__label}>
                          Mobile No.
                        </label>
                        <input
                          type="number"
                          maxLength={10}
                          value={tel}
                          placeholder="Mobile No."
                          className={`${telError ? styles['text-error'] : ''} ${styles.field__input}`}
                          onChange={handlePinChange}
                        />
                      </div>
                    </div>
                    <button
                      className={`${styles.btnsubmit} ${styles.Buybtn} ${styles.pincheckform}`}
                      onClick={handlePinLeads}
                    >
                      Submit
                    </button>{' '}
                    <button
                      onClick={handleTooltipShow}
                      className={`${styles.cancel} ${styles['close-btn']} ${styles.close}`}
                    >
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {timeLine && location?.length === 0 && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
                gap: '8px',
                fontSize: '13px',
              }}
            >
              {shipSvg}
              <div
                style={{
                  color: '#4caf4f',
                  display: 'inline-block',
                }}
                dangerouslySetInnerHTML={{
                  __html: decodeHTMLEntities(timeLine),
                }}
              />
            </div>
          )}
          {location?.length > 0 && (
            <div className={styles['deliver-div']}>
              <div id="msg" className="deliver-tooltip">
                <ul className={styles['estimation-block']}>
                  {timeLine && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        fontSize: '13px',
                      }}
                    >
                      {shipSvg}
                      <div
                        style={{
                          color: '#4caf4f',
                        }}
                        dangerouslySetInnerHTML={{
                          __html: decodeHTMLEntities(timeLine),
                        }}
                      />
                    </div>
                  )}
                </ul>
                <ul className={styles['nearestStore']}>
                  <li className={styles['prevent']}>
                    {' '}
                    <span className={styles['head']}>
                      Visit Our Nearest Experience Store :{' '}
                    </span>
                    <svg
                      width="23"
                      height="23"
                      viewBox="0 0 23 23"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M11.3711 12.0752C12.8899 12.0752 14.1211 10.844 14.1211 9.3252C14.1211 7.80641 12.8899 6.5752 11.3711 6.5752C9.85231 6.5752 8.62109 7.80641 8.62109 9.3252C8.62109 10.844 9.85231 12.0752 11.3711 12.0752Z"
                        stroke="#333333"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                      <path
                        d="M18.2461 9.3252C18.2461 15.5127 11.3711 20.3252 11.3711 20.3252C11.3711 20.3252 4.49609 15.5127 4.49609 9.3252C4.49609 7.50183 5.22042 5.75315 6.50973 4.46384C7.79905 3.17452 9.54773 2.4502 11.3711 2.4502C13.1945 2.4502 14.9431 3.17452 16.2325 4.46384C17.5218 5.75315 18.2461 7.50183 18.2461 9.3252V9.3252Z"
                        stroke="#333333"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                  </li>

                  <li className={styles['sorting']}>
                    <div>
                      <b className={styles['distance']} id="store_144">
                        {distanceUI(location[0])}
                      </b>
                      <p className={styles['address']}>
                        {location[0].title}
                        <span className={styles['addressdetail']}>
                          {' '}
                          {location[0]?.display ?? location[0]?.store_address}
                        </span>
                      </p>
                      {location.length > 1 && (
                        <a
                          className={styles['btnmore']}
                          onClick={handleSidebar}
                        >
                          View All Stores
                        </a>
                      )}
                    </div>
                    <Image
                      src={`${imageBaseUrl?.replaceAll('/cache', '')}${location[0].mid1_banner_image[0].image}`}
                      alt="store-Image"
                      width={140}
                      height={90}
                      className={styles['store-img']}
                    />
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
        {location?.length > 1 && (
          <WsSidebar
            isOpen={isSidebarOpen}
            onClose={handleSidebar}
            title={titleBar()}
          >
            {sidebarUI()}
          </WsSidebar>
        )}{' '}
      </div>
    </>
  );
};

export default DeliveryForm;
