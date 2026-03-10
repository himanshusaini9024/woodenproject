import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { setFastOnOff } from '@/store/features/commonSlice';
import { openFreeDeliveryModal } from '@/store/modal/freeDeliveryModalSlice';

const Fastdelivery = () => {
  const [isFastDelivery, setIsFastDelivery] = useState(false);
  const dispatch = useDispatch<AppDispatch>();

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('expressSession');
      const parsed = saved ? JSON.parse(saved) : null;
      if (parsed?.isOn) {
        setIsFastDelivery(true);
        dispatch(setFastOnOff(true));
      }
    } catch (error) {
      console.warn('Invalid expressSession data:', error);
    }
  }, [dispatch]);

  const toggleFastDelivery = () => {
    const saved = localStorage.getItem('expressSession');
    if (!saved) {
      dispatch(openFreeDeliveryModal(''));
      setTimeout(() => {
        const newSession = { isOn: true };
        localStorage.setItem('expressSession', JSON.stringify(newSession));
        setIsFastDelivery(true);
        dispatch(setFastOnOff(true));
      }, 5000);
      return;
    }

    try {
      const parsed = JSON.parse(saved);
      const updatedState = !isFastDelivery;
      parsed.isOn = updatedState;
      localStorage.setItem('expressSession', JSON.stringify(parsed));
      setIsFastDelivery(updatedState);
      dispatch(setFastOnOff(updatedState));
    } catch (error) {
      console.warn('Failed to parse expressSession:', error);
    }
  };

  return (
    <div className="py-[15px] px-5 toggle-btn">
      <label className="inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          className="sr-only peer"
          checked={isFastDelivery}
          onChange={toggleFastDelivery}
        />
        <div className="relative w-11 h-6 bg-secondary300 rounded-full peer-checked:bg-primaryBg after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-transform peer-checked:after:translate-x-full"></div>
        <span className="ml-5 font-pangrammedium text-font14 text-secondary700 uppercase">
          Fast Delivery
        </span>
      </label>
    </div>
  );
};

export default Fastdelivery;
