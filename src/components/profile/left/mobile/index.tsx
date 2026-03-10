import dynamic from 'next/dynamic';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import WsStaticImage from '@/components/common/WsStaticImage';
import { userService } from '@/services/userService';
import { getCustomerDetails } from '@/store/features/customerSlice';
import style from './style.module.scss';
import { trackEvent } from '@/utils/webEngage';
const Avatar = dynamic(() => import('@/components/common/Avatar'));

interface Props {
  handleshow?: (val: string) => void;
}
const MobileProfileLeft: React.FC<Props> = ({ handleshow }) => {
  const [name, setName] = useState('');
  const customer = useSelector(getCustomerDetails);
  const showBlock = (block: string) => handleshow && handleshow(block);
  useEffect(() => {
    let name = customer?.firstname ?? '';
    name = customer?.lastname ? name + ' ' + customer?.lastname : name;
    setName(name);
  }, [customer]);
  useEffect(() => {
    if (localStorage.customerDetails) {
      const customer = JSON.parse(localStorage.customerDetails);
      let name = customer.firstname ?? '';
      name = customer.lastname ? name + ' ' + customer.lastname : name;
      setName(name);
    }
  }, []);

  return (
    <section className={style.myaccountleft}>
      <div className={style.profileleft}>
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
            <span
              className={style.editaccount}
              onClick={() => showBlock('account')}
            >
              <i className={style.backarrow}></i>
              Edit Account
            </span>
          </div>
        </div>
        <nav className={style.menu}>
          <ul>
            <li
              onClick={() => showBlock('order')}
              className={`${style.menuList}`}
            >
              <span className={style['iconbg']}>
                <i className={style.ordersicon}></i>
              </span>

              <p className={style['rightText']}>
                <p>My Orders</p>
                <span>Manage and track your order here</span>
              </p>
            </li>
            <li
              onClick={() => showBlock('address')}
              className={`${style.menuList}`}
            >
              <span className={style['iconbg']}>
                <i className={style.addressicon}></i>
              </span>

              <p className={style['rightText']}>
                <p>Address Book</p>
                <span>Manage your delivery addresses here</span>
              </p>
            </li>
            <li
              onClick={() => showBlock('wishlist')}
              className={`${style.menuList}`}
            >
              <span className={style['iconbg']}>
                <i className={style.wishlisticon}></i>
              </span>

              <p className={style['rightText']}>
                <p>Wishlist</p>
                <span>Check Your Wishlist Product</span>
              </p>
            </li>

            <li
              onClick={() => showBlock('wallet')}
              className={`${style.menuList}`}
            >
              <span className={style['iconbg']}>
                <i className={style.walleticon}></i>
              </span>

              <p className={style['rightText']}>
                <p>Wallet</p>
                <span>Redeem money from your wallet</span>
              </p>
            </li>
            <li className={`${style.menuList}`}>
              <Link href="/help-center">
                <span className={style['iconbg']}>
                  <i className={style.supporticon}></i>
                </span>
              </Link>
              <Link href="/help-center">
                <p className={style['rightText']}>
                  <p>Support Desk</p>
                  <span>Get complete assistance 24x7</span>
                </p>
              </Link>
            </li>
          </ul>
        </nav>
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

export default MobileProfileLeft;
