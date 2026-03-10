import WsStaticImage from '@/components/common/WsStaticImage';
import { userService } from '@/services/userService';
import { getCustomerDetails } from '@/store/features/customerSlice';
import { trackEvent } from '@/utils/webEngage';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { useSelector } from 'react-redux';
import style from './style.module.scss';
const Avatar = dynamic(() => import('@/components/common/Avatar'));

interface Props {
  // Define the props for your component here
}

const ProfileLeft: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const customer = useSelector(getCustomerDetails);
  let name = customer?.firstname ?? '';
  name = customer?.lastname ? name + ' ' + customer?.lastname : name;

  const page = usePathname();
  const setActive = (path: string) => (page.includes(path) ? style.active : '');
  return (
    <section className={style.myaccountleft}>
      <div className={style.profileleft}>
        <div>
          <div className={style.profile}>
            <figure>
              {name ? (
                <Avatar
                  firstName={name.split(' ')[0]}
                  lastName={name.split(' ')[1]}
                  size={50}
                />
              ) : (
                <WsStaticImage
                  src={'/images/account/placehold.svg'}
                  height={50}
                  width={50}
                  alt="Profile Picture"
                />
              )}
            </figure>
            <div>
              <h2>{name}</h2>
              <Link className={style.editaccount} href="/account-edit">
                <i className={style.backarrow}></i>
                Edit Account
              </Link>
            </div>
          </div>
          <nav className={style.menu}>
            <ul>
              <li>
                <Link href="/order-history" className={setActive('order')}>
                  <i className={style.ordersicon}></i> My Orders
                </Link>
              </li>
              <li>
                <Link href="/address-book" className={setActive('address')}>
                  <i className={style.addressicon}></i> Address Book
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className={setActive('wishlist')}>
                  <i className={style.wishlisticon}></i> Wishlist
                </Link>
              </li>
              <li>
                <Link href="/help-center" className={setActive('help')}>
                  <i className={style.supporticon}></i> Help Desk
                </Link>
              </li>
              <li>
                <Link href="/transactions" className={setActive('trans')}>
                  <i className={style.walleticon}></i> Wallet
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className={style.logout}>
          <Link href="/" onClick={() => {
            if (typeof window.webengage !== 'undefined' && window.webengage) {
              trackEvent('Logout Clicked')
              window.webengage.user.logout()
            }
            userService.logout()
          }}>
            Logout
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProfileLeft;
