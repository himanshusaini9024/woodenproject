import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { getStoreLocation } from '@/store/features/storeLocationSlice';
import {
  capitalizeFirstLetterOfEachWord,
  decodeHTMLEntities,
  getWhatsappStoreLink,
} from '@/utils/common';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { LocateFixed, MapPin, MapPinIcon, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';

// const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'), {
//   ssr: false,
// });
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));
const MapComponent = dynamic(() => import('@/components/common/MapComponent'), {
  ssr: false,
});
const LMapComponent = dynamic(() => import('@/components/common/LeafLetMap'), {
  ssr: false,
});
interface FurnitureStoresProps {
  city: string;
  stores: any[];
  desc: any;
  isMobile: any;
}

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
const FurnitureStores: React.FC<FurnitureStoresProps> = ({
  city,
  stores,
  desc,
  isMobile,
}) => {
  const inputRef: any = useRef(null);
  const [query, setQuery] = useState('');
  const [isEmpty, setEmpty] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const [markers, setMarkers] = useState<any[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filteredOptions, setFilteredOptions] = useState<any[]>([]);
  useEffect(() => {
    getMarkers();
    isMobile && setStoreUI(stores);
  }, [stores]);
  useEffect(() => {
    setQuery(city);
  }, [city]);

  const useGoogleMaps = process.env.NEXT_PUBLIC_GOOGLE_MAPS_USE || false;
  const getMapHtml = (location: any) => {
    const imageString = location?.mid1_banner_image?.[0].image;
    const imgUrl = `${imageBaseUrl?.replace('cache/', '')}${imageString?.replaceAll(' ', '%20')}`;

    return (
      <div style={{ display: 'flex', width: 'auto' }} className="storeDetail">
        <div style={{ width: '120px', marginRight: '10px' }}>
          <Image
            src={
              !imageString?.toLowerCase().includes('opening')
                ? imgUrl
                : '/images/store/fur-store-17.jpg'
            }
            quality={75}
            height={456}
            width={480}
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
            {location?.title}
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
    );
  };

  const getMarkers = () => {
    const markers: any[] = [];
    stores?.forEach((location: any) => {
      markers.push({
        lat: Number(location.latitude),
        lng: Number(location.longitude),
        title: location.city,
        contentHtml: getMapHtml(location),
      });
    });
    setMarkers(markers);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmpty(false);
    const value = event.target.value.split(' -')[0];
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
  };
  const callPinAPi = async (pin: string) => {
    const res: any = await dispatch(getStoreLocation({ pin, isCity: true }));
    const result = !res?.payload ? res : res?.payload;
    if (result?.length > 0) {
      setStoreUI(result);
    } else {
      setEmpty(true);
      setFilteredOptions([]);
    }
  };
  const setStoreUI = (stores: any) => {
    const data = stores?.filter((a: any) => a.longitude && a.latitude);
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
  };
  const handleMobileSearchOpen = () => {
    setSidebarOpen(true);
    setQuery(city);
    setStoreUI(stores);
    inputRef.current && inputRef.current?.focus();
  };

  const handleMobileSearchClose = () => {
    setSidebarOpen(false);
    setQuery(city);
    setFilteredOptions([]);
  };

  return (
    <>
      <section className='bg-white pt-0 md:pt-14' id="stores-in-city">
        <div className="container-fluid">
          {!isMobile && (
            <>
              <div className='text-center mx-auto'>
                <h1 className='text-center text-2xl font-redhatMedium text-secondarytext tracking-wide'>
                  Furniture Stores In {capitalizeFirstLetterOfEachWord(city)}
                </h1>
                {desc.description !== '' && (
                  <TextExpand content={desc.description} isHtml hasSymbols />
                )}
              </div>
            </>
          )}
          <div className='relative z-10 md:-mb-10'>
            <div className='max-w-[600px] mx-auto block md:flex items-center pt-5'>

              {isMobile ? (
                <div className='relative w-full bg-white'>

                  <LocateFixed className='text-primaryBg w-5 h-5 absolute top-3.5 left-2' />

                  <Input
                    type="text"
                    placeholder="Enter City Name, Pin Code"
                    name="alternateTelephone"
                    value={city}
                    onClick={handleMobileSearchOpen}
                    className='w-full pl-8 font-redhatRegular tracking-wide text-secondarytext'
                    id="Search city"
                  />
                  <span className='block md:hidden absolute right-0 top-0 p-3.5' >
                    <Search className='text-secondary600 w-5 h-5' />
                  </span>

                </div>

              ) : (
                <div className='relative w-full bg-white shadow-md rounded-sm'>

                  <LocateFixed className='text-primaryBg w-5 h-5 absolute top-4 left-2' />

                  <Input
                    type="text"
                    placeholder="Enter City Name, Pin Code"
                    name="alternateTelephone"
                    value={city}
                    onChange={handleChange}
                    className='pl-9 font-redhatRegular tracking-wide text-secondarytext h-14'
                    id="Search city"
                  />
                  <Link href="/offline-furniture-store" className='bg-primaryBg text-sm font-redhatRegular tracking-wide text-white absolute right-0 top-0 m-3.5 px-2 py-1 rounded-sm'>
                    OTHER CITY
                  </Link>
                </div>
              )}


            </div>
            <>
              {filteredOptions.length > 0 && !isMobile && (
                <ul className='max-w-[600px] absolute bg-white mx-auto w-auto left-0 right-0 p-4 z-20 shadow-lg'>
                  {filteredOptions?.map((option: any) => (
                    <li key={option.information_id} className='flex justify-start items-center gap-2 border-b w-full hover:bg-lightgrayColor'>
                      <MapPinIcon className='text-secondary500 w-5 h-5' />
                      <Link href={`/${option.url}`} className='font-redhatRegular text-sm tracking-wide text-secondarytext  hover:font-redhatMedium block py-3 w-full'>{option.title}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </>
            {query?.trim().length > 0 &&
              query != city &&
              !isMobile &&
              isEmpty && (
                <p className='!text-xs font-redhatRegular tracking-wide !text-dangerColor text-center'>
                  Sorry! Looks Like We're Not Nearby. But Stay tuned, we are
                  growing! Meanwhile, check out our other stores in below
                  cities.
                </p>
              )}
          </div>
        </div >
        <div className='md:bg-lightgrayColor md:py-14 relative border-b border-secondary200 md:border-none'>
          <div className="container-fluid">
            <div className='bg-white relative rounded-lg my-4'>
              {isMobile && (
                <div className='mb-5'>
                  <h1 className='text-center text-xl font-redhatMedium text-secondarytext tracking-wide'>
                    Furniture Stores In {capitalizeFirstLetterOfEachWord(city)}
                  </h1>
                  {desc.description != '' && (
                    <TextExpand content={desc.description} isHtml hasSymbols />
                  )}
                </div>
              )}
              <div className="block md:flex justify-between gap-3 md:p-5">

                <div className='w-full md:w-2/5 md:h-[696px] overflow-x-hidden overflow-y-auto rounded-sm'>

                  {stores?.map(
                    (store: any, i) =>
                      store?.city?.toLowerCase() === city.toLowerCase() &&
                      store?.store_address?.length > 0 && (

                        <div key={'store' + i}
                          className='block md:flex gap-2 group border-b border-secondary200 items-start md:p-5 md:pl-0  mb-5 md:mb-0 last:border-0 last:mb-0'
                        >
                          <Link
                            className='inline-flex justify-start flex-shrink-0'
                            href={store?.url}
                          >
                            <Image
                              src={
                                !store?.mid1_banner_image?.[0].image
                                  .toLowerCase()
                                  .includes('opening')
                                  ? `${imageBaseUrl?.replace('cache/', '')}${store?.mid1_banner_image?.[0].image}`
                                  : '/images/store/fur-store-17.jpg'
                              }
                              alt={
                                store?.mid1_banner_image?.[0].alt ||
                                store?.mid1_banner_image?.[0].title
                              }
                              quality={100}
                              width={200}
                              height={134}
                              className='w-full md:w-40 h-auto md:h-32 md:mr-1 align-top rounded-sm group-hover:grayscale transition-all duration-150'
                            />
                          </Link>
                          <div className='w-full px-2 py-4 md:p-0 text-center md:text-left'>
                            <Link
                              className='font-redhatMedium text-secondarytext group-hover:text-darkColor text-font15 tracking-wide whitespace-normal block transition-all duration-200'
                              href={store?.url}
                            >
                              {decodeHTMLEntities(store?.title)}
                            </Link>
                            <Link className='text-sm font-redhatRegular tracking-wide text-secondary600 mt-1 block' href={store?.mid1_banner_url ? store?.mid1_banner_url : `http://maps.google.com/?q=woodenstreet${store.store_address}`}>
                              {decodeHTMLEntities(store?.store_address)}
                            </Link>
                            <div className='hidden md:flex justify-between items-center mt-4'>
                              <Link
                                className='flex justify-center items-center gap-1 text-sm text-primaryBg font-redhatRegular'
                                target="_blank"
                                rel="nofollow"
                                href={
                                  isMobile
                                    ? getWhatsappStoreLink(store?.title)
                                    : store?.mid1_banner_url
                                      ? store?.mid1_banner_url
                                      : `http://maps.google.com/?q=woodenstreet${store.store_address}`
                                }
                              >
                                <MapPin className='text-primaryBg w-4 h-4' />{' '}
                                Get Location
                              </Link>
                              <Link
                                className='border border-secondary500 text-secondary600 text-sm rounded-sm font-redhatRegular py-1 px-4 text-center bg-white group-hover:bg-secondary200 transition-all'
                                href={store?.url}
                              >
                                View Detail
                              </Link>
                            </div>
                            <div
                              className='block md:hidden justify-between items-center mt-4'
                            >
                              <Link
                                className='flex justify-center items-center gap-1 text-sm text-primaryBg font-redhatRegular'
                                target="_blank"
                                href={
                                  isMobile
                                    ? getWhatsappStoreLink(store?.title)
                                    : store?.mid1_banner_url
                                      ? store?.mid1_banner_url
                                      : `http://maps.google.com/?q=woodenstreet${store.store_address}`
                                }
                              >
                                <WsStaticImage
                                  src={isMobile ? '/images/svg/whatsapp.svg' :
                                    '/images/store/direct-location.svg'
                                  }
                                  quality={75}
                                  height={21}
                                  width={21}
                                  alt="furniture"
                                  className='!mr-1'
                                />{' '}
                                Get Direction
                              </Link>
                              <Link
                                className='border border-primary600 text-primaryBg inline-block text-sm rounded-sm font-redhatRegular py-1 px-6 text-center bg-white hover:bg-lightgrayColor transition-all mt-2 md:mt-0'
                                href={store?.url}
                              >
                                View Detail
                              </Link>
                            </div>
                          </div>
                        </div>


                      )
                  )}
                </div>

                {markers?.length > 0 && (
                  <div className="hidden md:block w-3/5 z-0">
                    <div className=''>
                      {useGoogleMaps == 'true' ? (
                        <MapComponent markers={markers} />
                      ) : (
                        <LMapComponent markers={markers} />
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section >
      <Sheet open={sidebarOpen} onOpenChange={handleMobileSearchClose}>
        <SheetContent side="right" className="filter-search-city-sidebar p-0 w-full">
          <SheetHeader className="p-4 shadow">
            <SheetTitle className="text-base font-normal !text-secondarytext font-redhatMedium tracking-wide text-left pl-8">
              Search City
            </SheetTitle>
          </SheetHeader>
          <div className="px-4 pt-4 w-full">
            <div className="relative pb-2">
              <LocateFixed className="text-primaryBg w-5 h-5 absolute top-3.5 left-2" />
              <Input
                type="text"
                placeholder="Enter City Name, Pin Code"
                name="alternateTelephone"
                value={query}
                onChange={handleChange}
                className="pl-8 font-redhatRegular text-sm bg-lightgrayColor text-secondarytext tracking-wide border-0 shadow-none focus-visible:ring-0"
                id="Search city"
                ref={inputRef}
              />
            </div>

            {/* Filtered Options */}
            {filteredOptions?.length > 0 && (
              <ul className="mt-2 h-[90vh] overflow-y-auto" id="filter-id">
                {filteredOptions?.map((option: any) => (
                  <li
                    key={option.information_id}
                    className="relative flex justify-start items-start gap-2 ml-1 border-b border-secondary200 pt-3"
                  >
                    <MapPin className="text-secondary500 w-5 h-5" />
                    <Link
                      href={`/${option.url}`}
                      onClick={() => setSidebarOpen(false)}
                      className="font-redhatRegular text-secondarytext tracking-wide mb-4 block"
                    >
                      {option.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {/* Empty Message */}
            {query?.trim().length > 0 && query != city && isEmpty && (
              <p className="!text-xs font-robotoregular tracking-wide !text-dangerColor mt-2">
                Sorry! Looks Like We're Not Nearby. But stay tuned, we are growing!
                Meanwhile, check out our other stores in below cities.
              </p>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default FurnitureStores;
