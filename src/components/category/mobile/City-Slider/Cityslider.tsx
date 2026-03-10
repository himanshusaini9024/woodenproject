import React, { useEffect, useState } from 'react';
import { AppDispatch } from '@/store';
import { getCookie } from 'cookies-next';
import WsImage from '@/components/common/WsImage';
import { useDispatch, useSelector } from 'react-redux';
import { getFastUpdate } from '@/store/features/commonSlice';
import {
  getStoreLocation,
  getStoresPincode,
} from '@/store/features/storeLocationSlice';
import CustomLink from '@/components/CustomLink';
// import { calculateDistance } from '@/utils/common';
interface CitysliderProps {
  stores?: any;
  city?: any;
}
const CitysliderMobile: React.FC<CitysliderProps> = () => {
  const [pin, setPin] = useState('');
  const [city, setCity] = useState('');
  // const swiperRef: any = useRef(null);
  const dispatch = useDispatch<AppDispatch>();
  const [stores, setStores] = useState<any[]>([]);
  const isFastUpdate = useSelector(getFastUpdate);
  const store = useSelector(getStoresPincode);
  useEffect(() => {
    const pin = getCookie('pincode');
    if (pin) fetchStore(pin);
    else getFromFast();
  }, [store]);
  useEffect(() => {
    if (isFastUpdate) getFromFast();
  }, [isFastUpdate]);
  const getFromFast = () => {
    const exp = localStorage.getItem('expressSession');
    if (exp) {
      const espJson = JSON.parse(exp);
      const pin = getCookie('pincode');
      if (!pin || pin !== espJson?.pincode) fetchStore(espJson.pincode);
    }
  };
  const fetchStore = async (pin: string) => {
    try {
      const res = await dispatch(getStoreLocation({ pin, isCity: true }));
      if (res?.payload?.length > 0) {
        setPin(pin);
        const sorted = res?.payload.sort(
          (a: any, b: any) => a.information_id - b.information_id
        );
        setStores(sorted);
        setCity(res?.payload?.[0]?.city ?? '');
      }
    } catch (error) {
      console.error('handleSubmit ~ error:', error);
    }
  };

  return (
    <>
      {pin !== '' ? (
        <div className='px-3 py-5 bg-white'>

          <div className='text-center font-pangrammedium text-secondarytext text-lg tracking-wide'>STORE IN {city ?? ''}</div>
          <div className='whitespace-nowrap overflow-auto scrollbar-hide'>
            {stores?.map((store: any, i: number) => (

              <CustomLink
                key={i}
                href={`${process.env.NEXT_PUBLIC_BASE_URL}/${store?.url}`}
                className=' inline-block mr-3 mb-1 whitespace-normal max-w-60'
              >
                <figure>
                  <WsImage
                    src={store?.mid1_banner_image?.[0]?.image}
                    // customerLoader={false}
                    width={214}
                    height={196}
                    alt={
                      store?.mid1_banner_image?.[0].alt ||
                      store?.mid1_banner_image?.[0].title
                    }
                    quality={100}
                    priority={false}
                    sizes="100vw"
                    className='w-auto h-auto object-cover mb-1 rounded-lg'
                  />
                </figure>
                <p className='font-pangramregular tracking-wide text-sm text-secondarytext mb-2'>{store?.title}</p>
                {/* {getDistance(store)} */}
                <span className='text-primaryBg font-pangramregular tracking-wide mb-2 block text-xs underline'>View Store</span>
              </CustomLink>
            ))}
          </div>

          <CustomLink
            href="/offline-furniture-store"
            className='max-w-40 text-center text-secondarytext border border-secondary300 px-4 py-2 rounded-full font-pangramregular tracking-wide my-3 mx-auto block hover:bg-lightgrayColor'
          >
            View All Stores
          </CustomLink>
        </div>
      ) : (
        <></>
      )}
    </>
  );
};

export default CitysliderMobile;
