import { AppDispatch } from '@/store';
import { fetchRequestedSettings } from '@/store/features/commonSlice';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

interface Setting {
  key: string;
  value: string;
}

export const useRequestedSettings = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [storeCount, setStoreCount] = useState<string | null>(null);

  useEffect(() => {
    const cachedSettings = sessionStorage.getItem('requestedSettings');

    if (!cachedSettings) {
      dispatch(
        fetchRequestedSettings([
          'config_applycoupon',
          'config_imgvrsn',
          'store_count',
        ])
      ).then((action: any) => {
        if (action.type === 'fetchRequestedSettings/fulfilled') {
          sessionStorage.setItem(
            'requestedSettings',
            JSON.stringify(action.payload?.data)
          );

          const settingsData = action.payload?.data;
          const couponSetting = settingsData?.find(
            (setting: Setting) => setting.key === 'config_applycoupon'
          );
          if (couponSetting) {
            setCouponCode(couponSetting.value);
          }
          const storeSetting = settingsData?.find(
            (setting: Setting) => setting.key === 'store_count'
          );
          if (storeSetting) {
            setStoreCount(storeSetting.value);
          }
        }
      });
    } else {
      const settingsData: Setting[] = JSON.parse(cachedSettings);
      const couponSetting = settingsData?.find(
        (setting: Setting) => setting.key === 'config_applycoupon'
      );
      if (couponSetting) {
        setCouponCode(couponSetting.value);
      }
      const storeSetting = settingsData?.find(
        (setting: Setting) => setting.key === 'config_applycoupon'
      );
      if (storeSetting) {
        setStoreCount(storeSetting.value);
      }
    }
  }, [dispatch]);

  return {
    couponCode,
    storeCount,
  };
};
