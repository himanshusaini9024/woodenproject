import CustomLink from '@/components/CustomLink';
import { RootState } from '@/store';
import { sumValuesByKey } from '@/utils/common';
import { useSelector } from 'react-redux';
import styles from './style.module.scss';
import { cartIconMobileSvg } from '@/components/CommonSvg';

const CartMobile = ({ isUserAuthorized }: { isUserAuthorized: boolean }) => {
  const { items } = useSelector((state: RootState) => state.cart);
  const cartCount = useSelector((state: RootState) => state.cart?.cartCount ?? 0);


  const totalQty = isUserAuthorized ? cartCount : sumValuesByKey(items, 'quantity');
  return (
    <CustomLink href="/cart" className={`${styles['order-link']} ${styles['order-card']}`}>
      <span className={styles['card-number']} style={{ display: totalQty > 0 ? '' : 'none' }}>
        {totalQty || 0}
      </span>
      {cartIconMobileSvg}
    </CustomLink>
  );
};

export default CartMobile;
