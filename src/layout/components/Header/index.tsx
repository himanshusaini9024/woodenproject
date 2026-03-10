import dynamic from 'next/dynamic';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import WsStaticImage from '@/components/common/WsStaticImage';
import {
  ProfileIconSvg,
  StoreIconSvg,
  WishListIconSvg,
} from '@/components/CommonSvg';
import CustomLink from '@/components/CustomLink';
import NetCoreSearch from '@/components/search-new/search/NetCoreSearch';
import Search from '@/components/search-new/search/Search';
import { AppDispatch } from '@/store';

import WsImage from '@/components/common/WsImage';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { fetchRequestedSettings } from '@/store/features/commonSlice';
import { setMobileScreen } from '@/store/features/crmSlice';
import {
  getCustomerDetail,
  getCustomerDetails,
} from '@/store/features/customerSlice';
import { showLoginModal } from '@/store/features/loginSlice';
import { getIsUserAuthorized } from '@/store/features/userSlice';
import { getWishData, getWishlist } from '@/store/features/wishListsSlice';
import formatCurrency from '@/utils/common';
import Link from 'next/link';
import { useRouter } from 'next/router';
import menuJson from '../../../../public/json/menu.json';
import Autocomplete from './Autocomplete';
import styles from './style.module.scss';

const CartLink = dynamic(() => import('./cart-link'), { ssr: true });
const ProfileCard = dynamic(() => import('./profile-card'), { ssr: false });
const Header: React.FC = () => {
  useEffect(() => {
    window.addEventListener('scroll', isSticky);
    return () => {
      window.removeEventListener('scroll', isSticky);
    };
  }, []);
  const router = useRouter();

  const [press, setPress] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const wishlist = useSelector(getWishData);
  const [isHovered, setIsHovered] = useState(false);
  const [isHover, setIsHover] = useState(null);
  const [iAuthorized, setAuthorized] = useState(true);
  const userDetail = useSelector(getCustomerDetails);
  const isUserAuthorized = useSelector(getIsUserAuthorized);
  useEffect(() => {
    if (isUserAuthorized) {
      dispatch(getWishlist());
      dispatch(getCustomerDetail());
    }
    if (!iAuthorized && isUserAuthorized) {
      // addLastCart();
      localStorage.removeItem('cartLead');
    }
    setAuthorized(isUserAuthorized);
    dispatch(setMobileScreen(false));
  }, [isUserAuthorized]);

  // const addLastCart = async () => {
  //   dispatch(clearCart());
  //   if (items.length > 0) {
  //     const payload = {
  //       productId: items.map((u: any) => u.product_id)?.toString(),
  //       quantity: items.map((u: any) => u.quantity)?.toString(),
  //       comboId: items.map((u: any) => u.comboId ?? 0)?.toString(),
  //     };
  //     console.log('payload', payload)
  //     // await dispatch(addtoCart(payload));
  //   }
  //   await dispatch(getCartProducts());
  // };

  useEffect(() => {
    const cachedSettings = sessionStorage.getItem('requestedSettings');

    if (!cachedSettings) {
      dispatch(
        fetchRequestedSettings([
          'config_applycoupon',
          'config_imgvrsn',
          // 'store_count',
        ])
      ).then((action: any) => {
        if (action.type === 'fetchRequestedSettings/fulfilled') {
          sessionStorage.setItem(
            'requestedSettings',
            JSON.stringify(action.payload?.data)
          );
        }
      });
    }
  }, [dispatch]);
  const isSticky = () => {
    const header = document.querySelector('.header');
    const scrollTop = window.scrollY;
    scrollTop >= 100
      ? header?.classList?.add('header-fixed')
      : header?.classList?.remove('header-fixed');
  };
  const handleLoginModal = () => {
    dispatch(showLoginModal());
  };
  const handleClick = () => {
    setPress(true);
    setTimeout(() => {
      setPress(false);
    }, 100);
  };

  const [menuOpen, setMenuOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const fullNavBar: string[] = [
    '/',
    '/sofas',
    '/living-room-furniture',
    '/bedroom-furniture',
    '/dining-room-furniture',
    '/storage-furniture',
    '/study-room-furniture',
    '/penguin-mattress',
    '/home-decors',
    '/lamps-and-lighting',
    '/home-furnishing',
    '/outdoor-furniture',
    '/furniture-sale',
  ];

  const currentPath = router.asPath.split('?')[0];
  const isHome = fullNavBar.includes(currentPath);

  // const trackL1Category = (category: any) => {
  //   try {
  //     if (typeof window.webengage !== 'undefined' && window.webengage) {
  //       trackEvent('L1 Category Viewed', {
  //         "L1 Category URl": category.url,
  //         "L1 Category Name": category.category,
  //       });
  //     }
  //   } catch (error) {
  //     console.error('Error tracking L1 Category:', error);
  //   }
  // };

  // const trackL2Category = (category: any, subcategory: any) => {
  //   try {
  //     if (typeof window.webengage !== 'undefined' && window.webengage) {
  //       trackEvent('L2 Category Viewed', {
  //         "L1 Category URl": category.url,
  //         "L1 Category Name": category.category,
  //         "L2 Category URl": subcategory.url,
  //         "L2 Category Name": subcategory.subcategory,
  //       });
  //     }
  //   } catch (error) {
  //     console.error('Error tracking L2 Category:', error);
  //   }
  // };

  useEffect(() => {
    setIsClient(true);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };
  const handleToggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };
  const modularKitchen = [
    { text: '20,000+ happy customers', url: '/customers.svg' },
    { text: 'Branded Hardware and Materials', url: '/tools.svg' },
    { text: 'Up to 10-years* material warranty', url: '/warranty.svg' },
    { text: 'Stringent Quality Checks', url: '/quality-check.svg' },
  ];

  const Menu = () => {
    return (
      <>
        <ul
          className={`${styles.headerMenu} ${menuOpen ? styles.menuOpen : ''}`}
          onMouseLeave={() => setIsHovered(false)}
        >
          {menuJson?.map((item: any, index: number) => {
            if (item.category === 'Interiors') {
              return (
                <li
                  key={index}
                  onMouseOver={() => {
                    setIsHovered(true);
                    setIsHover(item.category);
                  }}
                  onMouseLeave={() => {
                    setIsHovered(false);
                    setIsHover(null);
                  }}
                >
                  <div
                    className={cn(
                      'cursor-pointer',
                      styles.menuLink,
                      isHover === item.category && '!text-primaryBg'
                    )}
                    onClick={closeMenu}
                  >
                    <p>{item.category}</p>
                    {isHover === item.category && (
                      <span
                        className="absolute left-0 right-0 bottom-[2px] mx-auto h-[2px] bg-primaryBg transition-all duration-200"
                        style={{ width: 'calc(100% - 35px)' }}
                      />
                    )}
                  </div>

                  {isClient && (
                    <div className={cn(styles.subMenu, 'container-fluid')}>
                      <div className={styles.subMenucontent}>
                        <section className="flex items-start justify-around gap-6 p-8">
                          <Card className="max-w-[34rem] w-1/2 lg:w-[40%] border-none shadow-none">
                            <CardHeader className="p-0 mb-6">
                              <CardTitle className="text-2xl text-secondarytext tracking-wide font-pangramregular font-normal pb-3">
                                Transform your home’s style with <br /> our
                                innovative{' '}
                                <strong className="font-pangrammedium font-medium">
                                  Design
                                </strong>
                              </CardTitle>
                              <p className="w-28 bg-gray-100 rounded-full h-0.5" />
                            </CardHeader>
                            <CardContent className="flex justify-start items-center px-0 gap-2">
                              {modularKitchen.map((item, i) => (
                                <section
                                  className="min-w-24 flex flex-col items-center gap-5"
                                  key={i}
                                >
                                  <WsStaticImage
                                    src={`/images/svg/${item.url}`}
                                    alt="icon"
                                    quality={100}
                                    width={38}
                                    height={38}
                                    className=""
                                    loading="lazy"
                                  />
                                  <p className="text-xs text-center font-pangramregular text-secondarytext tracking-wide">
                                    {item.text}
                                  </p>
                                </section>
                              ))}
                            </CardContent>
                          </Card>
                          <div className="w-1/2 lg:w-[60%] flex items-center justify-center gap-6">
                            <Link
                              href={`${process.env.NEXT_PUBLIC_BASE_URL}/modular-kitchen-designs`}
                              className="flex flex-col items-center group"
                            >
                              <WsImage
                                src="data/ws-nextjs/homenew-beta/modular-kitchen.jpg"
                                alt="kitchen image"
                                quality={100}
                                width={343}
                                height={236}
                                loading="lazy"
                                lazy={true} // only first slide is priority
                                className="rounded-md w-full h-full"
                              />
                              <p className="mt-2 text-lg font-pangrammedium text-secondarytext group-hover:text-primaryBg">
                                Modular Kitchen
                              </p>
                              <span className="text-sm font-pangramregular text-secondarytext">
                                Starting From {formatCurrency(149999)}
                              </span>
                            </Link>
                            <Link
                              href={`${process.env.NEXT_PUBLIC_BASE_URL}/modular-wardrobe-designs`}
                              className="flex flex-col items-center group"
                            >
                              <WsImage
                                src="data/ws-nextjs/homenew-beta/modular-wardrobe.jpg"
                                alt="kitchen image"
                                quality={100}
                                width={343}
                                height={236}
                                lazy={true} // only non-first slides lazy load
                                loading="lazy"
                                className="rounded-md w-full h-full"
                              />
                              <p className="mt-2 text-lg font-pangrammedium text-secondarytext group-hover:text-primaryBg">
                                Modular Wardrobe
                              </p>
                              <span className="text-sm font-pangramregular text-secondarytext">
                                Starting From {formatCurrency(49999)}
                              </span>
                            </Link>
                          </div>
                        </section>
                      </div>
                    </div>
                  )}
                </li>
              );
            }

            if (item.category === 'Sale' || item.category === 'WS Luxe') {
              return (
                <li key={index}>
                  <CustomLink href={item.url} className={styles.menuLink}>
                    <p className="text-primaryBg">{item.category}</p>
                  </CustomLink>
                </li>
              );
            }

            return (
              <li
                key={index}
                onMouseOver={() => {
                  setIsHovered(true);
                  setIsHover(item.category);
                }}
                onMouseLeave={() => {
                  setIsHovered(false);
                  setIsHover(null);
                }}
              >
                <CustomLink
                  href={item.url}
                  webengageEvent={'Menu Clicked'}
                  webengageProps={{
                    bannerIndex: index,
                    'Banner Name': item.category,
                    section: 'Menu',
                    Source: 'Desktop',
                  }}
                  className={cn(
                    styles.menuLink,
                    isHover === item.category && '!text-primaryBg'
                  )}
                  onClick={closeMenu}
                >
                  <p>{item.category}</p>
                  {isHover === item.category && (
                    <span
                      className="absolute left-0 right-0 bottom-[2px] mx-auto h-[2px] bg-primaryBg transition-all duration-200"
                      style={{ width: 'calc(100% - 35px)' }}
                    />
                  )}
                </CustomLink>

                <div className={cn(styles.subMenu, 'container-fluid')}>
                  <div className={styles.subMenucontent}>
                    <ul className={styles.submenuRow}>
                      {(isHome || isClient) &&
                        item.subcategories?.map(
                          (
                            subcategoryArray: any,
                            subcategoryArrayIndex: number
                          ) => (
                            <li
                              key={`sub_category_${subcategoryArrayIndex}`}
                              className={styles.subMenucard}
                            >
                              {subcategoryArray.map(
                                (
                                  sub_category: any,
                                  sub_categoryIndex: number
                                ) => (
                                  <ul
                                    key={`sub_category_${subcategoryArrayIndex}_${sub_categoryIndex}`}
                                    className={styles.submenuList}
                                  >
                                    <li>
                                      {sub_category.url ? (
                                        <CustomLink
                                          href={sub_category.url}
                                          className={styles.submenuLink}
                                          onClick={closeMenu}
                                          webengageEvent={'Menu Clicked'}
                                          webengageProps={{
                                            bannerIndex: index,
                                            'Banner Name': item.name,
                                            section: 'Menu',
                                            Source: 'Desktop',
                                          }}
                                        >
                                          <p className="capitalize text-base xl:text-sm text-darkColor">
                                            {sub_category.subcategory}
                                            {sub_category?.new && (
                                              <span
                                                style={{
                                                  background: '#ec0909',
                                                  color: '#fff',
                                                  fontSize: '10px',
                                                  lineHeight: '16px',
                                                  marginLeft: '3px',
                                                  padding: '1px 3px',
                                                  borderRadius: '3px',
                                                }}
                                              >
                                                {sub_category?.new}
                                              </span>
                                            )}
                                          </p>
                                        </CustomLink>
                                      ) : (
                                        <div className={styles.submenuLink}>
                                          <p className="capitalize !text-primaryBg">
                                            {sub_category.subcategory}
                                          </p>
                                        </div>
                                      )}
                                    </li>
                                    {sub_category.items.map(
                                      (item: any, itemIndex: number) => (
                                        <li
                                          key={`item_${subcategoryArrayIndex}_${sub_categoryIndex}_${itemIndex}`}
                                        >
                                          <CustomLink
                                            webengageEvent={'Menu Clicked'}
                                            webengageProps={{
                                              bannerIndex: index,
                                              'Banner Name': item.name,
                                              section: 'Menu',
                                              Source: 'Desktop',
                                            }}
                                            href={item.url}
                                            className={styles.submenuLink}
                                            onClick={closeMenu}
                                          >
                                            <span>{item.name}</span>
                                          </CustomLink>
                                        </li>
                                      )
                                    )}
                                  </ul>
                                )
                              )}
                            </li>
                          )
                        )}

                      {isClient && item.image && isHover === item.category && (
                        <li className={`${styles.subMenucard} self-start`}>
                          <CustomLink
                            href={item.image.url}
                            className={styles.submenuImg}
                            onClick={closeMenu}
                          >
                            <WsStaticImage
                              src={item.image.src}
                              alt={item.image.alt}
                              width={295}
                              height={500}
                              loading="lazy"
                            />
                          </CustomLink>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </>
    );
  };

  //  "NetCore" | "autosuggest" | "ws";
  const whichSearch: string = 'NetCore';
  const profileLabel =
    isUserAuthorized && userDetail?.firstname
      ? `Hi ${
          userDetail.firstname.length > 5
            ? `${userDetail.firstname.slice(0, 5)}...`
            : userDetail.firstname
        }`
      : 'Profile';

  return (
    <>
      <header className={styles.headerSection}>
        <div className={styles.headerInner}>
          <div
            className="container-fluid"
            onMouseOver={() => setIsHovered(false)}
          >
            <div className={styles.headerContent}>
              <div className={styles.headerLeft}>
                <Link href="/" className={styles.headerLogo}>
                  <WsStaticImage
                    src={'/images/header/new-logo.svg'}
                    alt="Home Furniture Online"
                    width={230}
                    height={55}
                    priority
                    quality={75}
                  />
                </Link>
              </div>
              <div className={styles.headerCenter}>
                <form>
                  {whichSearch === 'NetCore' && <NetCoreSearch />}
                  {whichSearch === 'autosuggest' && (
                    <div
                      className={`${styles.headerSearch} cursor-pointer`}
                      onClick={() => handleToggleModal()}
                    >
                      <div className="border border-gray-100 px-5 py-3 rounded-xs w-full text-secondary500">
                        Search Products, Colors & More..
                      </div>
                      <button type="button" aria-label="Search">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle
                            cx="11.8487"
                            cy="10.8962"
                            r="7.1181"
                            stroke="#515151"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M17 16L21 20"
                            stroke="#515151"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  )}
                  {whichSearch === 'ws' && (
                    <div className={`${styles.headerSearch} cursor-pointer`}>
                      <Autocomplete
                        press={press}
                        sendSearch={() => {}}
                        placeholder={'Search Products, Colors & More..'}
                      />
                      <button
                        type="button"
                        aria-label="Search"
                        onClick={handleClick}
                      >
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle
                            cx="11.8487"
                            cy="10.8962"
                            r="7.1181"
                            stroke="#515151"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M17 16L21 20"
                            stroke="#515151"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  )}
                </form>
              </div>
              <div className={styles.headerRight}>
                <ul className={styles.orderList}>
                  <li>
                    <CustomLink
                      href="/offline-furniture-store"
                      className={styles.orderLInk}
                    >
                      <span className="text-primaryBg">{StoreIconSvg}</span>
                      <p>Stores</p>
                    </CustomLink>
                  </li>
                  <li className={styles.profileDropdown}>
                    <span className={styles.orderLInk}>
                      <span>{ProfileIconSvg}</span>
                      <p>{profileLabel}</p>
                    </span>
                    <div className={styles.profileCard}>
                      <ProfileCard />
                    </div>
                  </li>
                  <li>
                    {iAuthorized ? (
                      <CustomLink href="/wishlist" className={styles.orderLInk}>
                        <span>{WishListIconSvg}</span>
                        <p>Wishlist ({wishlist?.length || 0})</p>
                      </CustomLink>
                    ) : (
                      <span
                        className={styles.orderLInk}
                        onClick={handleLoginModal}
                      >
                        <span>{WishListIconSvg}</span>
                        <p>Wishlist (0)</p>
                      </span>
                    )}
                  </li>
                  <li>
                    <CartLink isUserAuthorized={isUserAuthorized} />
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className={`${styles.headermenuContent} header`}>
            <div className="container-fluid">
              <p className={styles.CloseMenu}>
                <svg
                  width="25"
                  height="25"
                  viewBox="0 0 25 25"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <mask
                    id="mask0_950_723"
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width="25"
                    height="25"
                  >
                    <rect
                      x="0.292839"
                      y="0.64917"
                      width="24"
                      height="24"
                      fill="#D9D9D9"
                    />
                  </mask>
                  <g mask="url(#mask0_950_723)">
                    <path
                      d="M12.2928 14.0492L7.39284 18.9492C7.20951 19.1326 6.97617 19.2242 6.69284 19.2242C6.4095 19.2242 6.17617 19.1326 5.99284 18.9492C5.8095 18.7659 5.71784 18.5326 5.71784 18.2492C5.71784 17.9659 5.8095 17.7326 5.99284 17.5492L10.8928 12.6492L5.99284 7.74922C5.8095 7.56589 5.71784 7.33255 5.71784 7.04922C5.71784 6.76589 5.8095 6.53255 5.99284 6.34922C6.17617 6.16589 6.4095 6.07422 6.69284 6.07422C6.97617 6.07422 7.20951 6.16589 7.39284 6.34922L12.2928 11.2492L17.1928 6.34922C17.3762 6.16589 17.6095 6.07422 17.8928 6.07422C18.1762 6.07422 18.4095 6.16589 18.5928 6.34922C18.7762 6.53255 18.8678 6.76589 18.8678 7.04922C18.8678 7.33255 18.7762 7.56589 18.5928 7.74922L13.6928 12.6492L18.5928 17.5492C18.7762 17.7326 18.8678 17.9659 18.8678 18.2492C18.8678 18.5326 18.7762 18.7659 18.5928 18.9492C18.4095 19.1326 18.1762 19.2242 17.8928 19.2242C17.6095 19.2242 17.3762 19.1326 17.1928 18.9492L12.2928 14.0492Z"
                      fill="black"
                    />
                  </g>
                </svg>
              </p>

              <Menu />
            </div>
          </div>
        </div>
      </header>
      <div
        className={`${isHovered ? styles.hovered : styles.notHovered}`}
        onMouseEnter={() => setIsHovered(false)}
        onMouseOver={() => setIsHovered(false)}
      ></div>
      {isModalOpen && (
        <Search open={isModalOpen} handleModal={handleToggleModal} />
      )}
    </>
  );
};

export default Header;
