import { cartIconSvg } from '@/components/CommonSvg';
import CustomLink from '@/components/CustomLink';
import { RootState } from '@/store';
// import { getAllProducts } from '@/store/features/commonSlice';
import { sumValuesByKey } from '@/utils/common';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import styles from './style.module.scss';

export default function CartLink({ isUserAuthorized }: { isUserAuthorized: boolean }) {
  const items = useSelector((state: RootState) => state.cart?.items ?? []);

  const cartCount = useSelector((state: RootState) => state.cart?.cartCount ?? 0);


  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    setHasMounted(true);
  }, []);

  const totalQty = isUserAuthorized ? cartCount : sumValuesByKey(items, 'quantity');

  return (
    <CustomLink href="/cart" className={styles.orderLInk}>
      <span>{cartIconSvg}</span>
      <p>Cart ({hasMounted ? totalQty : 0})</p>
    </CustomLink>
  );
}
