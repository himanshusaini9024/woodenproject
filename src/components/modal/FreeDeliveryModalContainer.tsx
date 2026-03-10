import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import FreeDelivery from '@/layout/components/DiscountStrip/free-delivery';
import { RootState, AppDispatch } from '@/store';
import { closeFreeDeliveryModal } from '@/store/modal/freeDeliveryModalSlice';

const FreeDeliveryModalContainer = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { isOpen } = useSelector((state: RootState) => state.freeDeliveryModal);
    if (!isOpen) return null;

    return (
        <FreeDelivery open={isOpen} handleModal={() => dispatch(closeFreeDeliveryModal())} />
    );
};

export default FreeDeliveryModalContainer;
