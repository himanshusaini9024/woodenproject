// components/Header.tsx

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { AppDispatch } from '@/store';
import { getCustomerDetail } from '@/store/features/customerSlice';
import { showLoginModal } from '@/store/features/loginSlice';
import { hideMenu, showMenu } from '@/store/features/mobileMenuSlice';
import { getIsUserAuthorized } from '@/store/features/userSlice';
import { getWishData, getWishlist } from '@/store/features/wishListsSlice';
import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import Autocomplete from '../../Header/Autocomplete';
import HeaderNav from './HeaderNav';
import styles from './style.module.scss';
const FastModal = dynamic(() => import('./fast-delivery-modal'));
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));
const WsPopup = dynamic(() => import('@/components/common/WsPopup'));

import WsImage from '@/components/common/WsImage';
import WsStaticImage from '@/components/common/WsStaticImage';
import SearchSidebar from '@/components/search-new/search/mobile/SearchSidebar';
// import { popularCategories } from '@/components/search-new/search/searchData';
//import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import {
  fastDeliverySvgIcon,
  HamBurgerSvgIcon,
  SearchSvgIcon,
  WishListMobileIconSvg,
  WsLogoSvgIcon,
} from '@/components/CommonSvg';
import CustomLinkIOS from '@/components/CustomLinkIOS';
import CartMobile from '@/layout/components/mobile/HeaderMobile/cart';
import { fetchRequestedSettings } from '@/store/features/commonSlice';
import { setMobileScreen } from '@/store/features/crmSlice';
import { tabs } from './contstant';
import NewSearch from './newsearch';
import { cn } from '@/lib/utils';
const HeaderMobile: React.FC = () => {
  const router = useRouter();
  const searchItemRef = useRef<HTMLLIElement>(null);
  const pathname = router.pathname;
  const [type, setType] = useState(0);
  const dispatch = useDispatch<AppDispatch>();
  const wishlist = useSelector(getWishData) ?? [];
  const [isModalOpen, setShowModal] = useState(false);
  const [headerFix, setHeaderFix] = useState<boolean>(false);
  const [iAuthorized, setAuthorized] = useState(true);
  const [isClearSearch, setClearSearch] = useState(false);
  const [isSearchOpen, setSearchToggle] = useState(false);
  const isUserAuthorized = useSelector(getIsUserAuthorized);
  const [recentSearch, setRecentSearch] = useState<any[]>([]);
  const [filteredOptions, setFilteredOptions] = useState<any[]>([]);
  const backArray = [
    '/order-history',
    '/account',
    '/account-edit',
    '/product/',
    '/help-center',
  ];
  const backArrayIsMatch = backArray.some((path) => pathname.startsWith(path));
  // const { isIntersecting } = useIntersectionObserver({
  //   threshold: 0,
  // })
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
    dispatch(setMobileScreen(true));
  }, [isUserAuthorized]);

  useEffect(() => {
    window.addEventListener('scroll', isSticky);
    return () => {
      window.removeEventListener('scroll', isSticky);
    };
  }, []);

  const isSticky = () => {
    const scrollTop = window.scrollY;
    scrollTop >= 100 ? setHeaderFix(true) : setHeaderFix(false);
  };

  useEffect(() => {
    if (localStorage.recentSearch) {
      const items: any[] = JSON.parse(localStorage.recentSearch);
      setRecentSearch(items);
    }
  }, []);

  useEffect(() => {
    const cachedSettings = sessionStorage.getItem('requestedSettings');

    if (!cachedSettings) {
      // If no cached data is found, fetch and store it in sessionStorage
      dispatch(
        fetchRequestedSettings([
          'config_applycoupon',
          'config_imgvrsn',
          // 'store_count',
        ])
      ).then((action: any) => {
        if (action.type === 'fetchRequestedSettings/fulfilled') {
          // Store the fetched data in sessionStorage
          sessionStorage.setItem(
            'requestedSettings',
            JSON.stringify(action.payload?.data)
          );
        }
      });
    }
  }, [dispatch]);
  const toggleSidebar = () => {
    setFilteredOptions([]);
    setSearchToggle(!isSearchOpen);
  };

  useEffect(() => {
    dispatch(hideMenu());
  }, [pathname]);

  const handleShowMenu = () => {
    dispatch(showMenu());
  };

  const handleBackButton = () => {
    router.back();
  };

  const handleShowSearch = (e?: any) => {
    // setShowSearch(!isShowSearch);
    setFilteredOptions([]);
    e?.preventDefault();

    setSearchToggle(!isSearchOpen);
  };

  const handleShowSearchRecentSearch = (searchKey: string) => {
    setSearchToggle(!isSearchOpen);
    router.push(searchKey);
  };

  const handleWishlistRedirect = (e: any) => {
    if (!isUserAuthorized) {
      e.preventDefault();
      dispatch(showLoginModal());
    } else router.push('/account?type=wishlist');
  };

  const handleToggle = () => {
    setShowModal(!isModalOpen);
  };
  const handleClearSearch = () => {
    setFilteredOptions([]);
    setClearSearch(!isClearSearch);
  };
  const handleOptionClick = (option: any) => {
    if (option?.text && option?.url) {
      if (recentSearch.length > 4) recentSearch.pop();
      const post = { text: option?.text, url: option?.url };
      recentSearch.unshift(post);
      setRecentSearch(recentSearch);
      localStorage.recentSearch = JSON.stringify(recentSearch);
    }
    setSearchToggle(!isSearchOpen);
    router.push(`/${decodeHTMLEntities(option.url)}`);
  };
  const hasInteractedRef = useRef(false);

  useEffect(() => {
    const handleInteraction = () => {
      hasInteractedRef.current = true;
      document.removeEventListener('mousemove', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };

    document.addEventListener('mousemove', handleInteraction);
    document.addEventListener('touchstart', handleInteraction);

    return () => {
      document.removeEventListener('mousemove', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };
  }, []);
  const isHome = pathname === '/' || pathname === '/home-new';
  return (
    <>
      {headerFix && <div className="min-h-[150px]"></div>}

      <header
        className={cn(
          'header-mobile',
          styles['header-mobile-section'],
          'min-h-[61px]',
          isHome ? 'bg-home-gradient-one' : 'border-0',
          headerFix && 'header-fixed',
          headerFix && isHome && 'bg-home-gradient-two'
        )}
      >
        {isHome && headerFix ? (
          <div className={styles['header-inner']}>
            <span
              id="menutouch"
              className={styles['menu-mobile-btn']}
              onClick={handleShowMenu}
              onTouchStart={handleShowMenu}
            >
              {HamBurgerSvgIcon}
            </span>
            <NewSearch />
            <ul className={styles['order-list']}>
              <li>
                <CartMobile isUserAuthorized={isUserAuthorized} />
              </li>
            </ul>
          </div>
        ) : (
          <div className={styles['header-inner']}>
            {backArrayIsMatch ? (
              <span
                className={styles['menu-mobile-btn']}
                onClick={handleBackButton}
              >
                <WsStaticImage
                  src={'/images/account/back.svg'}
                  alt="Back Arrow"
                  width={100}
                  height={100}
                  key={'back'}
                />
              </span>
            ) : (
              <span
                id="menutouch"
                className={styles['menu-mobile-btn']}
                onClick={handleShowMenu}
                onTouchStart={handleShowMenu}
              >
                {HamBurgerSvgIcon}
              </span>
            )}

            <CustomLinkIOS
              href={`${process.env.NEXT_PUBLIC_BASE_URL}/`}
              className={styles['header-logo']}
              aria-label="Woodenstreet Logo"
            >
              {WsLogoSvgIcon}
            </CustomLinkIOS>
            <ul className={styles['order-list']}>
              {!isHome && (
                <>
                  <li ref={searchItemRef}>
                    <p
                      className={styles['order-link']}
                      onClick={handleShowSearch}
                      onTouchEnd={handleShowSearch}
                    >
                      {SearchSvgIcon}
                    </p>
                  </li>
                  <li>
                    <p className={styles['order-link']} onClick={handleToggle}>
                      {fastDeliverySvgIcon}
                    </p>
                  </li>
                </>
              )}
              <li>
                <span
                  className={`${styles['order-link']} ${styles['order-card']}`}
                  onClick={(e) => handleWishlistRedirect(e)}
                >
                  {wishlist?.length > 0 && (
                    <span className={styles['card-number']}>
                      {wishlist?.length ?? 0}
                    </span>
                  )}
                  {WishListMobileIconSvg}
                </span>
              </li>
              <li>
                <CartMobile isUserAuthorized={isUserAuthorized} />
              </li>
            </ul>
          </div>
        )}
      </header>

      {isHome && <NewSearch />}
      {!backArrayIsMatch && <HeaderNav />}
      <WsPopup isOpen={isModalOpen} onClose={handleToggle}>
        <FastModal handleFastClose={handleToggle} isOpen={isModalOpen} />
      </WsPopup>
      {setSearchToggle ? (
        <SearchSidebar
          isSearchOpen={isSearchOpen}
          handleShowSearch={handleShowSearch}
          setSearchToggle={setSearchToggle}
        />
      ) : (
        <WsSidebar
          noPad
          isOpen={isSearchOpen}
          onClose={handleShowSearch}
          title={
            <div className={styles['header-center']}>
              <form>
                <div className={styles['header-search']}>
                  <span className={styles['search']} onClick={handleShowSearch}>
                    <svg
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M20.25 12H3.75"
                        stroke="#515151"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M10.5 5.25L3.75 12L10.5 18.75"
                        stroke="#515151"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div className={styles['search-form']}>
                    <Autocomplete
                      isMobile
                      isClearSearch={isClearSearch}
                      sendSearch={(val) => setFilteredOptions(val)}
                      placeholder="Search Products, Colors & More .."
                      setSearchToggle={setSearchToggle}
                    />
                    <button
                      aria-label="search"
                      type="button"
                      onClick={handleClearSearch}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 20.448 20.408"
                      >
                        <g transform="translate(0 0)">
                          <path
                            d="M20.448,1.786,19.263.6,10.224,9.624,1.185.6,0,1.786l9.039,9.021L0,19.828l1.185,1.183,9.039-9.021,9.039,9.021,1.185-1.183-9.039-9.021Z"
                            transform="translate(0 -0.603)"
                            fill="#333"
                          ></path>
                        </g>
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          }
        >
          <div className={styles['resent-searchs']}>
            {filteredOptions?.length > 0 ? (
              <div className={styles.dropdown}>
                <ul
                  className={`${styles['search-menu']} !list-none ${filteredOptions.length === 1 ? styles.mb10 : ''}`}
                >
                  {filteredOptions?.map((option: any) => (
                    <li
                      key={'search' + option.value}
                      className={`${styles.select} !list-none !ml-0`}
                      onClick={() => handleOptionClick(option)}
                    >
                      <span>{parseHtml(decodeHTMLEntities(option.label))}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <>
                {recentSearch.length > 0 ? (
                  <ul className={styles['search-menu']} id="recentSearchData">
                    <p className="pl-3 pt-3 !text-base !font-pangrammedium !text-secondarytext">
                      Recent Search{' '}
                    </p>

                    {recentSearch?.map((search, i) => (
                      <li key={i} className={`!list-none !ml-0`}>
                        <Link
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            handleShowSearchRecentSearch(search.url);
                          }}
                        >
                          {search.text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  ''
                )}
                <div
                  className={styles['Trending']}
                  style={{ display: 'block' }}
                >
                  <p className={styles['cat-head']}>Trending Categories</p>
                  <ul className={styles['cat-list']}>
                    {[
                      'SOFA',
                      'LIVING ROOM',
                      'BED ROOM',
                      'DINING & KITCHEN',
                      'HOME DECOR',
                      'LAMP & LIGHTING',
                      'FURNISING',
                    ].map((x: any, i: number) => (
                      <li
                        key={'type' + i}
                        onClick={() => setType(i)}
                        className={`${styles['category-title']} ${type === i ? styles['active'] : ''}`}
                      >
                        {x}
                      </li>
                    ))}
                  </ul>
                  <article className={styles['ws-scroll']}>
                    <div className={`${styles['category-list']}`}>
                      {tabs[type].items.map((a: any, i: number) => (
                        <Link
                          key={i}
                          href={a.href}
                          className={styles['single-category']}
                          onClick={toggleSidebar}
                        >
                          <WsImage
                            height={110}
                            width={127}
                            src={a.src}
                            alt={`Woodenstreet Buy Online ${a.alt}`}
                            quality={75}
                            sizes="100vw"
                            key={a.name + i}
                          />
                          <p>{decodeHTMLEntities(a.name)}</p>
                        </Link>
                      ))}
                    </div>
                  </article>
                </div>
              </>
            )}
          </div>
        </WsSidebar>
      )}
    </>
  );
};

export default HeaderMobile;
