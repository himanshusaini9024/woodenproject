import { AppDispatch } from '@/store';
import { addItem, addtoCart } from '@/store/features/cartSlice';
import { hapticfeedback } from '@/utils/common';
import { trackAddToCartEventNitro } from '@/utils/nitro';
import {
  showCustomSuccessToast,
  showCustomSuccessToastDesktop,
} from '@/utils/toastUtils';
import { trackAddToCartEvent } from '@/utils/webEngage';
import { useMediaQuery } from '@react-hook/media-query';
import { useRouter } from 'next/router';
import { useRef } from 'react';
import { useDispatch } from 'react-redux';

interface AddToCartInput {
  product_id: string | number;
  name: string;
  special_price?: number;
  price: number;
  quantity?: number;
  flat_off?: number;
  image: string;
  url: string;
  comboId?: string | number;
}

export const useAddToCart = () => {
  const dispatch = useDispatch<AppDispatch>();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const router = useRouter();
  const lastAddedProductIds = useRef<Set<string | number>>(new Set());

  const addToCart = (
    item: AddToCartInput,
    quantity: number = 1,
    showToast: boolean = true
  ) => {
    const itemToPass = {
      product_id: item.product_id,
      quantity: quantity,
      url: item.url,
      comboId: item.comboId ?? '0',
    };

    dispatch(addItem(itemToPass));
    dispatch(
      addtoCart({
        quantity: itemToPass.quantity.toString(),
        productId: itemToPass.product_id.toString(),
        comboId: itemToPass.comboId ? itemToPass.comboId.toString() : '',
      })
    );

    hapticfeedback();
    lastAddedProductIds.current.add(item.product_id);
    trackAddToCartEvent(item, quantity);
    trackAddToCartEventNitro(item, quantity);

    if (showToast) {
      isMobile
        ? showCustomSuccessToast(`Added to Cart`)
        : showCustomSuccessToastDesktop(item.name);
    } else {
      router.push('/cart');
    }
  };
  const addComboToCart = (
    items: AddToCartInput[],
    showToast: boolean = true
  ) => {
    const productIds: string[] = [];
    const quantities: string[] = [];
    const comboIds: string[] = [];
    items.forEach((item) => {
      const quantity = item.quantity ?? 1;
      addToCart(item, quantity, false);
      productIds.push(item.product_id.toString());
      quantities.push(quantity.toString());
      comboIds.push(item.comboId?.toString() ?? '0');

      trackAddToCartEvent(item, quantity);
      trackAddToCartEventNitro(item, quantity);
    });

    dispatch(
      addtoCart({
        productId: productIds.join(','),
        quantity: quantities.join(','),
        comboId: comboIds.join(','),
      })
    );

    if (showToast && items.length > 0) {
      isMobile
        ? showCustomSuccessToast(`Combo added to cart`)
        : showCustomSuccessToastDesktop('Combo added to cart');
    }
  };

  const wasJustAdded = (productId: number) => {
    return lastAddedProductIds.current.has(productId);
  };
  return { addToCart, addComboToCart, wasJustAdded };
};
