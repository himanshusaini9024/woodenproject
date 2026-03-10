'use client';
import WsStaticImage from '@/components/common/WsStaticImage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { istDate, trackEvent } from '@/utils/webEngage';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import OtpVerification from './OtpVerification';

import { setLoginModalState } from '@/store/modal/loginNewModalSlice';
import { getCookie, setCookie } from 'cookies-next';

interface Coupon {
  cashback: number;
  code: string;
  coupon_id: number;
  date_added: string;
  date_end: string;
  date_start: string;
  discount: string;
  discount1: string;
  discount2: string;
  discount3: string;
  freeproduct: number;
  is_fashion: 0 | 1;
  logged: boolean;
  name: string;
  shipping: boolean;
  specialcoupon: number;
  status: boolean;
  three_price: number;
  total: string;
  type: string;
  uses_customer: string | number;
  uses_total: number;
  minOrderValue: number;
  vendor_id: number;
  with_custom: 0 | 1;
  with_wallet: 0 | 1;
  domain_check: string;
}

export default function Coupon({ totals, getPriceDetails, priceDetails }: any) {
  const { couponApplied, isValidCoupon } = priceDetails;
  const [open, setOpen] = useState(false);
  const [cpApplied, setCpApplied] = useState(isValidCoupon ? true : false);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [couponCode, setCouponCode] = useState(couponApplied || '');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [MRP, setMRP] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [userEmail, setUserEmail] = useState('');
  const [error, setError] = useState('');
  const [allowDomain, setAllowDomain] = useState([]);
  const [showOtpScreen, setShowOtpScreen] = useState(false);
  useEffect(() => {
    const MRP = totals?.find((val: any) => val.code == 'subTotal')?.value || 0;
    const Discount =
      totals?.find((val: any) => val.code == 'offerPrice')?.value || 0;
    setMRP(MRP);

    setDiscount(Discount);
    console.log(appliedCoupon, couponCode);
  }, [totals]);

  const [couponJustApplied, setCouponJustApplied] = useState(false);
  const dispatch = useDispatch();

  const handleFirstOrder = async () => {
    setCookie('first-order-discount', false);
    setCookie('login-redirect', '/cart');
    dispatch(
      setLoginModalState({
        leadsourceId: 101,
        notes: 'Login modal opened from cart',
      })
    );
  };

  useEffect(() => {
    if (couponJustApplied && priceDetails?.isValidCoupon) {
      const cartValueBefore =
        priceDetails?.totals?.find((item) => item.code === 'subTotal')?.value ??
        0;
      const cartValueAfter =
        priceDetails?.totals?.find((item) => item.code === 'total')?.value ?? 0;
      const discountAmount =
        priceDetails?.totals?.find((item) => item.code === 'coupon')?.value ??
        0;
      try {
        trackEvent('Coupon Code Applied', {
          'Cart Value Before Discount': cartValueBefore,
          'Cart Value After Discount': cartValueAfter,
          'Item Coupon Code': priceDetails.couponApplied || '',
          'Order Coupon Code': priceDetails.couponApplied || '',
          'Discount Amount': discountAmount,
          Source: 'Web',
          'Page URL': window.location.href,
          Timestamp: istDate(),
        });
      } catch (error) {
        console.error('Webengage Coupon code tracking error', error);
      } finally {
        setCouponJustApplied(false);
      }
    }
  }, [priceDetails]);

  const getCouponDiscountPrice = (coupon: Coupon) => {
    let disc = 0;

    if (coupon?.logged == true) {
      const discountValue = 20;
      disc = (discountValue / 100) * (MRP - discount);

      return parseInt(disc.toFixed(0)).toLocaleString();
    }

    const discountValue = parseFloat(coupon.discount);
    if (discountValue > 20) {
      const discnew = (20 / 100) * (MRP - discount);

      disc =
        discnew + ((discountValue - 20) / 100) * (MRP - (discount + discnew));
    } else {
      const discountValue = parseFloat(coupon.discount);
      disc = (discountValue / 100) * (MRP - discount);
    }

    return parseInt(disc.toFixed(0)).toLocaleString();
  };

  const fetchCoupons = async () => {
    setIsLoading(true);
    const persistedData = localStorage.getItem('persist:root');

    if (!persistedData) {
      console.warn('No persisted data found');
      return;
    }
    const rootState = JSON.parse(persistedData);
    const userState = rootState.user ? JSON.parse(rootState.user) : null;
    setUserEmail(userState?.user?.email);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/coupon-list`
      );
      setCoupons(response.data);
    } catch (error) {
      console.error('Failed to fetch coupons:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const code = couponCode.trim().toLowerCase();

    const matchedCoupon = coupons.find(
      (coupon) => coupon.code.toLowerCase() === code
    );

    if (!matchedCoupon) {
      setError('Invalid coupon code');
      return;
    }
    // const isLoggedUserAuthenticatedCoupons = ['wiprows10', 'woodws10'];
    if (isUserAuthorized == false && matchedCoupon?.logged == true) {
      setError('LoginNeeeded');
      return;
    }
    if (matchedCoupon?.domain_check) {
      const allowedDomains = matchedCoupon.domain_check
        .split(/[\r\n,;]+/)
        .map((d) => d.trim().toLowerCase())
        .filter(Boolean);
      setAllowDomain(allowedDomains);
      const userDomain = userEmail?.split('@')[1]?.toLowerCase();

      const isDomainAllowed = allowedDomains.some((domain) =>
        userDomain?.includes(domain)
      );

      if (!isDomainAllowed) {
        setError('You are not eligible for this coupon.');
        return;
      } else {
        setShowOtpScreen(true);
        return;
      }
    }

    setAppliedCoupon(couponCode.trim());
    setCpApplied(true);
    setOpen(false);
    sessionStorage.setItem('appliedCoupon', couponCode.trim());
    getPriceDetails();
  };
  const handleApplyCouponFromList = (coupon: any, discount?: any) => {
    setAppliedCoupon(coupon);
    sessionStorage.removeItem('appliedCoupon');
    sessionStorage.removeItem('appliedCoupondiscount');
    sessionStorage.setItem('appliedCoupon', coupon);
    sessionStorage.setItem('appliedCoupondiscount', discount);

    setCpApplied(true);
    getPriceDetails();
    setOpen(false);
    setCouponJustApplied(true);
    if (coupon && priceDetails.isValidCoupon) {
      setAppliedCoupon(coupon);
      setCpApplied(true);
    } else if (priceDetails.isValidCoupon === false) {
      setCpApplied(false);
      setAppliedCoupon(null);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  useEffect(() => {
    if (couponApplied) {
      setCouponCode(couponApplied);
      const couponToApply = coupons.find(
        (cp) => cp.code === couponApplied.trim()
      );
      if (couponToApply) {
        setAppliedCoupon(couponToApply);
      }
      setCpApplied(true);
    } else {
      setCouponCode('');
      setCpApplied(false);
    }
    const cpName = sessionStorage.getItem('appliedCoupon');
    if (cpName) {
      setAppliedCoupon(cpName);
    }
  }, [priceDetails]);
  const handleBackToCoupon = () => {
    setShowOtpScreen(false);
    setOpen(true);
  };
  // const firstOrderDscount = Boolean(getCookie('first-order-discount'));
  const isUserAuthorized = Boolean(getCookie('isUserAuthenticated'));
  const isWS200 = false;
  return (
    <div className="multicoupon-wrpr bg-white p-4 shadow mb-4">
      <section className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <WsStaticImage
            src="/images/svg/coupon.svg"
            alt="coupon icon"
            quality={75}
            width={25}
            height={25}
          />
          <p className="font-pangrammedium text-secondarytext text-font14">
            {isUserAuthorized ? (
              'Best coupon for you'
            ) : (
              <>
                {' '}
                <span
                  onClick={() => handleFirstOrder()}
                  className="text-primaryBg shadow-none hover:bg-transparent cursor-pointer"
                >
                  LOGIN
                </span>{' '}
                to unlock coupons!
              </>
            )}
          </p>
        </div>

        <button
          onClick={() =>
            isUserAuthorized ? handleBackToCoupon() : handleFirstOrder()
          }
          className="flex items-center font-pangrammedium bg-transparent text-primaryBg border-0 text-font15"
        >
          {isUserAuthorized && 'All Coupon'}
          <WsStaticImage
            src="/images/CaretRight.svg"
            alt="coupon icon"
            quality={75}
            width={24}
            height={24}
          />
        </button>
      </section>

      <div className="flex justify-between gap-1 items-center">
        <div className="flex items-center gap-2">
          <p className="font-pangrammedium text-font15 tracking-wide text-secondarytext">
            {priceDetails.couponApplied
              ? `Coupon Applied: ${priceDetails.couponApplied}`
              : 'Have a Coupon Code?'}
            <span
              className={`${priceDetails.couponMessage && priceDetails.isValidCoupon ? 'text-[#4CAF4F]' : priceDetails.couponMessage && priceDetails.isValidCoupon === false ? 'text-red-600' : 'text-secondary600'} block text-sm font-pangramregular`}
            >
              {priceDetails.couponMessage
                ? priceDetails.couponMessage
                : 'See more with exclusive offers'}
            </span>
          </p>
        </div>
        <Sheet
          open={open}
          onOpenChange={() => {
            setOpen((prev) => !prev);
            setShowOtpScreen(false);
          }}
        >
          <div className="">
            <SheetTrigger
              onClick={fetchCoupons}
              className="font-pangrammedium py-2 px-3 rounded bg-transparent text-primaryBg border border-primary400 shadow-none hover:bg-transparent hover:text-primary700 uppercase"
            >
              {priceDetails.couponApplied && priceDetails.couponApplied
                ? 'Change'
                : 'Apply'}
            </SheetTrigger>
          </div>
          <SheetContent className="w-full md:min-w-[450px] p-0 flex flex-col gap-0">
            <SheetHeader className="p-4 shadow">
              <SheetTitle className="text-base font-normal !text-secondarytext font-pangrammedium tracking-wide text-left pl-8">
                Coupons & Offers
              </SheetTitle>
            </SheetHeader>
            <SheetDescription className="overflow-y-auto flex-1">
              <form
                onSubmit={handleCouponSubmit}
                className="px-4 py-5 flex items-center gap-2 relative bg-lightgrayColor"
              >
                <Input
                  type="text"
                  placeholder="Enter Coupon Code"
                  className="bg-white rounded-sm !text-left pl-2"
                  value={couponCode}
                  onChange={(e) => {
                    setCouponCode(e.target.value);
                    setError('');
                    setShowOtpScreen(false);
                  }}
                />
                <Button
                  type="submit"
                  className="absolute right-4 top-5.5 px-4 py-4 h-[46px] rounded-r-sm rounded-l-none border-primaryBg !bg-primaryBg !text-white leading-5 uppercase font-pangrammedium"
                >
                  Apply
                </Button>
              </form>
              {error && (
                <div className="flex items-start gap-2 mx-3 mt-2 p-3 bg-red-50 border border-red-200 rounded-md text-red-600 text-sm font-pangramregular">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mt-[2px] flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v2m0 4h.01M4.93 4.93l14.14 14.14M12 2a10 10 0 100 20 10 10 0 000-20z"
                    />
                  </svg>

                  <p className="">
                    {error === 'LoginNeeeded' ? (
                      <>
                        Oops! You need to{' '}
                        <span
                          onClick={() => {
                            handleFirstOrder();
                            setOpen(false);
                          }}
                          className=" underline cursor-pointer hover:text-primary600 transition-colors"
                        >
                          LOGIN
                        </span>{' '}
                        to use this coupon.
                      </>
                    ) : (
                      error
                    )}
                  </p>
                </div>
              )}

              {showOtpScreen ? (
                <OtpVerification
                  userEmail={userEmail}
                  allowDomain={allowDomain}
                  onSuccess={() => {
                    // OTP verified — apply coupon
                    setAppliedCoupon(couponCode.trim());
                    setCpApplied(true);
                    setOpen(false);
                    sessionStorage.setItem('appliedCoupon', couponCode.trim());
                    getPriceDetails();
                    setShowOtpScreen(false);
                  }}
                />
              ) : (
                <div className="py-5 space-y-5">
                  {isLoading ? (
                    <div className="text-center py-4">Loading coupons...</div>
                  ) : coupons.filter((cp) => cp.specialcoupon !== 1).length >
                    0 ? (
                    coupons
                      ?.filter((cp) => cp.specialcoupon !== 1)
                      ?.map((cp, index) => {
                        const canApply =
                          cp.minOrderValue <= priceDetails.priceToBePaid;
                        if (cp.code == 'WS200' && isWS200) {
                          return null;
                        }
                        return (
                          <section
                            key={index}
                            className="border-b last:border-none mx-4"
                          >
                            <div className="flex justify-between items-center pb-2">
                              <p
                                className={`border-dashed border-primary300 px-4 py-1.5 border inline-block font-pangrammedium tracking-wide mb-2 
                            ${!canApply ? 'opacity-50 cursor-not-allowed text-secondary500 !border-secondary500 bg-lightgrayColor' : ''} 
                            ${cpApplied && priceDetails.couponApplied === cp?.code ? 'text-green-600 !border-green-600 bg-green-50' : canApply ? 'text-primaryBg bg-primary100' : ''}`}
                              >
                                {cp.code}
                              </p>
                              <button
                                type="button"
                                onClick={() =>
                                  handleApplyCouponFromList(cp.code)
                                }
                                className={`! text-font15 border-0 shadow-none font-pangrammedium uppercase p-2 tracking-wide 
                            ${!canApply ? 'opacity-50 cursor-not-allowed text-secondary500' : ''} 
                            ${cpApplied && priceDetails.couponApplied === cp?.code ? 'text-green-600' : 'text-primaryBg'}`}
                                disabled={!canApply}
                              >
                                {cpApplied &&
                                priceDetails.couponApplied === cp?.code
                                  ? 'Applied'
                                  : 'Apply'}
                              </button>
                            </div>

                            <p
                              className={`${!canApply ? 'opacity-50 cursor-not-allowed' : ''} font-pangrammedium text-secondarytext text-base pb-3`}
                            >
                              <span className="block font-pangramregular text-sm text-secondary700 tracking-wide">
                                {!canApply ? (
                                  <p className="text-sm text-secondarytext">
                                    <strong className="font-pangrammedium">
                                      Add ₹
                                      {Math.round(
                                        cp.minOrderValue -
                                          priceDetails.priceToBePaid
                                      ).toLocaleString()}
                                    </strong>{' '}
                                    more to activate this coupon{' '}
                                    {cp.discount > 20 && (
                                      <span>
                                        and get an extra {cp.discount - 20}% off
                                        your cart!
                                      </span>
                                    )}
                                    .
                                  </p>
                                ) : (
                                  <>
                                    {cp.code == 'WS200' ? (
                                      <>
                                        <strong className="font-pangrammedium text-sm text-secondarytext block">
                                          You saved ₹
                                          {getCouponDiscountPrice(cp)} + EXTRA
                                          ₹200 (First Order Discount)
                                        </strong>
                                        <span className="text-xs text-secondary500 block mt-1">
                                          *T&C: Extra ₹200 valid only on first
                                          order above ₹20,000
                                        </span>
                                      </>
                                    ) : (
                                      <>
                                        <strong className="font-pangrammedium text-sm text-secondarytext block">
                                          Saved ₹{getCouponDiscountPrice(cp)}
                                        </strong>
                                      </>
                                    )}
                                    saved! Don’t wait — order now and grab more
                                    exciting offers!.
                                  </>
                                )}
                              </span>
                            </p>
                          </section>
                        );
                      })
                  ) : (
                    <div className="text-center py-4">No coupons available</div>
                  )}
                </div>
              )}
            </SheetDescription>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
