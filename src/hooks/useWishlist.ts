// hooks/useWishlist.ts
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCookie } from 'cookies-next';
import {
  addWishlist,
  getWishData,
  removeWishlist,
} from '@/store/features/wishListsSlice';
import { AppDispatch } from '@/store';

export function useWishlist(productId: string | number) {
  const dispatch = useDispatch<AppDispatch>();
  const wishlistIds =
    useSelector(getWishData)?.map((x: any) => x.product_id) ?? [];
  const [wished, setWished] = useState<boolean>(false);
  const [changed, setChanged] = useState<boolean>(false);

  useEffect(() => {
    const flag = wishlistIds.includes(Number(productId));
    setChanged(false);
    if (flag !== wished && !changed) {
      setWished(flag);
    }
  }, [wishlistIds, productId]);

  const toggleWishlist = async () => {
    if (getCookie('isUserAuthenticated')) {
      setWished(!wished);
      setChanged(true);
    }
    const post = { productId: `${productId}` };
    if (wished) await dispatch(removeWishlist(post));
    else await dispatch(addWishlist(post));
  };

  return { wished, toggleWishlist };
}
