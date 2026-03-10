import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import {
  getCityStoresList,
  getStoreLocation,
} from '@/store/features/storeLocationSlice';
import { decodeHTMLEntities } from '@/utils/common';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { getCookie } from 'cookies-next';
import styles from './style.module.scss';
// import { openStoreVisitModal } from '@/store/modal/storeVisitModalContainerSlice';
import StoreOfferStrip from '@/components/strips/StoreOfferStrip';
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'), {
  ssr: false,
});
const MapComponent = dynamic(() => import('@/components/common/MapComponent'), {
  ssr: false,
});
const LMapComponent = dynamic(() => import('@/components/common/LeafLetMap'), {
  ssr: false,
});
interface ExperienceStoresProps {
  cityList: any;
  stores: any;
  isMobile: any;
}
const getMapHtml = (location: any) => {
  const imageString = location?.mid1_banner_image?.[0]?.image;
  const imgUrl = `${imageBaseUrl?.replace('cache/', '')}${imageString?.replaceAll(' ', '%20')}`;
  return (
    <div>
      <div style={{ display: 'flex', width: 'auto' }} className="storeDetail">
        <div style={{ width: '120px', marginRight: '10px' }}>
          <Image
            src={
              !imageString.toLowerCase().includes('opening')
                ? imgUrl
                : '/images/store/fur-store-17.jpg'
            }
            quality={75}
            width={0}
            height={0}
            sizes="100vw"
            alt="city-store"
            style={{
              height: '114px',
              width: '120px',
              maxWidth: 'unset',
            }}
          />
        </div>
        <div className="detailmap">
          <p
            className="text-small"
            style={{ margin: '0 0 5px', fontFamily: 'pangrammedium' }}
          >
            {location?.name}
          </p>
          <span className="storeAdd">
            {decodeHTMLEntities(location?.store_address)}
          </span>
          <div style={{ display: 'flex', justifyContent: 'space-around' }}>
            <Link
              className="storeDetail"
              href={location?.url}
              style={{ color: '#E27A34' }}
            >
              View Detail
            </Link>
            <Link
              target="_blank"
              href={
                location?.mid1_banner_url
                  ? location?.mid1_banner_url
                  : `http://maps.google.com/?q=woodenstreet${location.store_address}`
              }
              className="direction-link"
              style={{ color: '#E27A34' }}
            >
              Get Location
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const ExperienceStores: React.FC<ExperienceStoresProps> = ({
  stores,
  cityList,
  isMobile,
}) => {
  const inputRef: any = useRef(null);
  const dispatch = useDispatch<AppDispatch>();
  // const stores = useSelector(getAllCityStoresList);
  const [query, setQuery] = useState('');
  const [isEmpty, setEmpty] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filteredOptions, setFilteredOptions] = useState<any[]>([]);

  interface CityData {
    city: string;
    count: number;
    top_banner_image: string;
  }

  interface ExtractedData {
    city: string;
    url: string;
    count: string;
    imgSrc: string;
    alt: string;
  }

  const extractStoreData = (sourceData: CityData[]): ExtractedData[] => {
    const result: ExtractedData[] = [];

    sourceData?.forEach((city) => {
      result.push({
        city: city.city,
        url: `/furniture-store-${city.city.toLowerCase()}`,
        count: `${city.count} Stores`,
        imgSrc: `${process.env.NEXT_PUBLIC_PRODUCT_IMAGE_S3_BUCKET_BASE_URL}${city.top_banner_image}`,
        alt: `furniture-${city.city.toLowerCase()}`,
      });
    });

    // Optional: Sort by store count (if you want the cities with more stores to come first)
    // result.sort((a, b) => {
    //   const countA = parseInt(a.count.split(" ")[0], 10);
    //   const countB = parseInt(b.count.split(" ")[0], 10);
    //   return countB - countA;
    // });

    return result;
  };

  const useGoogleMaps = process.env.NEXT_PUBLIC_GOOGLE_MAPS_USE || false;

  const experienceStores = extractStoreData(cityList);

  const twoStores = experienceStores
    .filter((store: ExtractedData) => store.count === '2 Stores')
    .reverse();

  const oneStore = experienceStores
    .filter((store: ExtractedData) => store.count === '1 Stores')
    .reverse();

  const restStores = experienceStores.filter(
    (store: ExtractedData) =>
      store.count !== '2 Stores' && store.count !== '1 Stores'
  );

  const reorderedStores = [...restStores, ...twoStores, ...oneStore];

  // const getMarkers = () => {
  //   const markers =
  //     stores?.length > 0
  //       ? stores.map((location: any) => {
  //         return {
  //           position: {
  //             lat: Number(location.lat),
  //             lng: Number(location.lng),
  //           },
  //           title: location.city,
  //         };
  //       })
  //       : [];
  //   return markers;
  // };

  const getMarkers = () => {
    const storesData = stores?.filter((store: any) => store?.lat && store?.lng);
    const markers =
      storesData?.length > 0
        ? storesData.map((location: any) => {
          return {
            lat: Number(location?.lat),
            lng: Number(location?.lng),
            title: location.city,
            contentHtml: getMapHtml(location),
          };
        })
        : [];
    return markers;
  };

  useEffect(() => {
    dispatch(getCityStoresList());
    setQuery(getCookie('pincode') || '');
    const pincode = getCookie('pincode');
    setQuery(pincode || '');
    if (pincode) {
      callPinAPi(pincode);
    }
  }, []);
  // const openOffer = (e: any) => {

  //   e.preventDefault();
  //   if (!getCookie('woodenstreetUserAuthToken')) {
  //     dispatch(openStoreVisitModal());

  //   }

  // };
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmpty(false);
    const value = event.target.value;
    const isNum = Number(value?.trim().charAt(0));
    value?.trim().charAt(0) === '' && setFilteredOptions([]);
    if (isNum) {
      if (value.length < 7) {
        setQuery(value);
        if (value.length === 6) callPinAPi(value);
      }
    } else {
      setQuery(value);
      if (value.length > 2) callPinAPi(value);
    }
    // const filtered = value? stores.filter((result: any) =>result.store_address.toLowerCase().includes(value.toLowerCase())): [];
    // setFilteredOptions(filtered);
  };
  const callPinAPi = async (pin: string) => {
    const res: any = await dispatch(getStoreLocation({ pin, isCity: true }));
    const result = !res?.payload ? res : res?.payload;
    if (result?.length > 0) {
      const data = result?.filter((a: any) => a.longitude && a.latitude);
      let name = data[0]?.city.charAt(0).toUpperCase();
      name += data[0]?.city.slice(1).toLowerCase();
      name += ', ' + data[0]?.state.charAt(0).toUpperCase();
      name += data[0]?.state.slice(1).toLowerCase();
      const url = 'furniture-store-' + data[0]?.city.toLowerCase();
      const item = {
        url,
        title: name + ', India  ',
      };
      const storeData = data.filter((x: any) => x.url !== url);
      storeData.unshift(item);
      setFilteredOptions(storeData);
    } else {
      setEmpty(true);
      setFilteredOptions([]);
    }
  };
  const handleMobileSearchOpen = () => {
    setSidebarOpen(true), inputRef.current && inputRef.current?.focus();
  };
  const handleMobileSearchClose = () => {
    setSidebarOpen(false);
    setQuery('');
    setFilteredOptions([]);
  };
  return (
    <>
      {/* cust-banner */}
      <section className={styles['expe-stores-section']}>
        <div className={styles['expe-stores-inner']}>
          <div className="container-1250">
            <div className={styles['expe-stores-content']}>
              <div className="wdRow">
                <div className="wdCol-12">
                  <div className={styles['heading']}>
                    {!isMobile && (
                      <h1 className={styles.subHeading}>
                        Wooden Street Experience Stores
                      </h1>
                    )}
                    <p>
                      {' '}
                      Need Help :{' '}
                      <Link
                        href={`tel:+91-9314444747}`}
                        className={styles['link']}
                      >
                        +91-9314444747
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
              <div className="wdRow">
                <div className="wdCol-lg-5 wdCol-md-6 wdCol-sm-12">
                  <div className={styles['search-city-card']}>
                    <div className={styles['search-city-card-top']}>
                      <div className={styles['input-group']}>
                        <span className={styles['input-group-text']}>
                          <WsStaticImage
                            src={'/images/store/gps.svg'}
                            quality={75}
                            height={25}
                            width={25}
                            alt="furniture"
                          />
                        </span>
                        {isMobile ? (
                          <input
                            type="text"
                            placeholder="Enter City Name, Pin Code"
                            name="alternateTelephone"
                            value={query}
                            onClick={handleMobileSearchOpen}
                            className={`${styles['form-control']}`}
                            id="Search city"
                          />
                        ) : (
                          <input
                            type="text"
                            placeholder="Enter City Name, Pin Code"
                            name="alternateTelephone"
                            value={query}
                            onChange={handleChange}
                            className={`${styles['form-control']}`}
                            id="Search city"
                          />
                        )}
                        <span className={styles['input-group-text']}>
                          <WsStaticImage
                            src={'/images/store/Search.svg'}
                            quality={75}
                            height={25}
                            width={25}
                            alt="furniture"
                          />
                        </span>
                      </div>
                      <>
                        {filteredOptions?.length > 0 && !isMobile && (
                          <ul className={styles.store_list}>
                            {filteredOptions?.map((option: any) => (
                              <li key={option.information_id}>
                                <Link href={`/${option.url}`}>
                                  {option.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    </div>

                    {query?.trim().length > 0 && !isMobile && isEmpty && (
                      <p className={styles['txtError']}>
                        Sorry! Looks Like We're Not Nearby. But Stay tuned, we
                        are growing! Meanwhile, check out our other stores in
                        below cities.
                      </p>
                    )}
                    <div className={styles['search-city-card-middle']}>
                      <div className={styles['search-city-card-heading']}>
                        <h2 className={styles.subHead}>Browse By City</h2>
                      </div>

                      <ul className={styles['city-list']}>
                        {reorderedStores.map((store, i) => (
                          <li key={i}>
                            <Link
                              className={styles['city-link']}
                              href={store.url}
                            >
                              <Image
                                src={store.imgSrc}
                                quality={75}
                                height={100}
                                width={100}
                                alt={store.alt}
                              />
                              <p>
                                {store.city} <span>{store.count}</span>
                              </p>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="wdCol-lg-7 wdCol-md-6 wdCol-sm-12">
                  <div className={styles['expe-stores-map']}>
                    {/* <GoogleMap
                      markers={getMarkers()}
                      center={{
                        lat: 20.757378152060404,
                        lng: 72.11084008847716,
                      }}
                    /> */}

                    {/* <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15281510.533710891!2d72.11084008847716!3d20.757378152060404!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sin!4v1721630493450!5m2!1sen!2sin&markers=19.076,72.8777|28.6139,77.2090|13.0827,80.2707|22.5726,88.3639
"
                     // loading="lazy"
                    ></iframe> */}

                    {/* <MapComponent markers={getMarkers()} />
                    <LMapComponent markers={getMarkers()} /> */}

                    {useGoogleMaps == 'true' ? (
                      <MapComponent markers={getMarkers()} />
                    ) : (
                      <LMapComponent markers={getMarkers()} />
                    )}
                  </div>
                </div>
              </div>
            </div>
            <StoreOfferStrip />
          </div>
        </div>
      </section>
      {/* {isMobile && (
        <div className={`container ${styles['store-banner']}`}>
          <Image
            //loading="eager"
            src={'/images/store-new/store-strip.jpg'}
            alt="Offline Furniture store"
            className="lazy loaded"
            quality={75}
            width={684}
            height={250}
          />
        </div>
      )} */}
      <WsSidebar
        isOpen={sidebarOpen}
        onClose={handleMobileSearchClose}
        mainSideBarClass="filter-search-city-sidebar"
      >
        <div className={styles['furnitur-store-search']}>
          <div
            className={`${styles['search-city-card']} ${styles['search-city-sidebar']}`}
          >
            <div className={styles['search-city-card-top']}>
              <div className={`${styles['input-group']}`}>
                <span className={styles['input-group-text']}>
                  <WsStaticImage
                    src={'/images/store/gps.svg'}
                    quality={75}
                    height={25}
                    width={25}
                    alt="furniture"
                  />
                </span>
                <input
                  type="text"
                  placeholder="Enter City Name, Pin Code"
                  name="alternateTelephone"
                  value={query}
                  onChange={handleChange}
                  className={`${styles['form-control']}`}
                  id="Search city"
                  ref={inputRef}
                />
                {/* <span className={styles['input-group-text']}>
                    <WsStaticImage
                      src="/images/store/Search.svg"
                      quality={75}
                      height={25}
                      width={25}
                      alt="furniture"
                    />
                  </span> */}
              </div>
              <>
                {filteredOptions?.length > 0 && (
                  <ul className={styles.store_list}>
                    {filteredOptions?.map((option: any) => (
                      <li key={option.information_id}>
                        <Link href={`/${option.url}`}>{option.title}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            </div>
            {query?.trim().length > 0 && isEmpty && (
              <p className={styles['txtError']}>
                Sorry! Looks Like We're Not Nearby. But Stay tuned, we are
                growing! Meanwhile, check out our other stores in below cities.
              </p>
            )}
          </div>
        </div>
      </WsSidebar>
    </>
  );
};

export default ExperienceStores;
