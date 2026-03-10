import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { getWallet } from '@/store/features/commonSlice';
import formatCurrency from '@/utils/common';
import { trackEvent } from '@/utils/webEngage';
import { throttle } from 'lodash';
import style from './style.module.scss';
import Transactions from './Transactions';

interface Props {
  // Define the props for your component here
}
const Wallet: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const dispatch = useDispatch<AppDispatch>();
  const [wallets, setWalletList] = useState<any[]>([]);
  const [total, setWalletTotal] = useState(0);
  const [count, setCount] = useState(1);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [getAll, setGetAll] = useState(false);
  useEffect(() => {
    getWalletList();
  }, [page]);
  const getWalletList = async () => {
    try {
      if (count > (page - 1) * 10) {
        setLoading(true);
        const response: any = await dispatch(getWallet(page));
        if (response?.payload?.code === 200) {
          const previous = page > 1 ? wallets : [];
          const data = response?.payload?.data;
          const newData = data?.data?.rows;
          if (data?.totalWalletAmount) setWalletTotal(data?.totalWalletAmount);
          if (newData?.length > 0) {
            const alldata = previous.concat(newData);
            setWalletList(alldata);
            setCount(data?.data?.count ?? 0);
          }
          if (typeof window.webengage !== 'undefined' && window.webengage) {
            const walletBalance = data?.totalWalletAmount != null ? parseFloat(data?.totalWalletAmount.toFixed(2)) : 0;

            trackEvent('Wallet Viewed', {
              'Wallet Balance': walletBalance
            })
          }
        }
      } else setGetAll(true);
    } catch (error) {
      console.error('getWalletList ~ error:', error);
    }
    setLoading(false);
  };
  const handleScroll = useCallback(
    throttle(() => {
      const productDiv: HTMLElement | null =
        document.getElementById('ws-wallet');
      if (productDiv) {
        const { scrollTop, /* scrollHeight, */ clientHeight } =
          document.documentElement;
        if (
          scrollTop + clientHeight >= productDiv.offsetHeight - 150 &&
          !loading &&
          !getAll
        ) {
          setPage((prev) => prev + 1);
        }
      }
    }, 200),
    [loading]
  );
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);



  return (
    <section className="myaccount-right">
      <div className={style.orderSection}>
        <div className={style.cardheader}>
          <div className={style.leftside}>
            <h3>Wallet</h3>
            <p>View Your Browsing History</p>
          </div>
        </div>

        {/* wish */}
        <div>
          <div className={style.walletContainer}>
            <div className={style.balanceContainer}>
              <div className={style.balanceImage}>
                <WsStaticImage
                  src={'/images/account/wallete.png'}
                  height={40}
                  width={40}
                  alt="wallete"
                />
              </div>
              <div>
                <h2 className='font-pangrammedium text-lg text-secondarytext tracking-wide'>Total Wallet Balance</h2>
                <h1 className={style.balance}>
                  {formatCurrency(total?.toFixed(2) ?? 0)}
                </h1>
              </div>
            </div>
            {loading ? (
              <div
                style={{
                  display: 'flex',
                  minHeight: '400px',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <WsStaticImage
                  width={160}
                  height={30}
                  alt="Loading..."
                  src={'/images/30.gif'}
                  quality={75}
                // loading="lazy"
                />
              </div>
            ) : wallets?.length > 0 ? (
              <>
                <Transactions wallets={wallets} />
              </>

            ) : (
              <article className={style['empty-wallet']}>
                <figure>
                  <WsStaticImage
                    src={'/images/account/wallet-new.svg'}
                    height={40}
                    width={40}
                    alt="wallete"
                  />
                </figure>
                <p>You do not have any transactions!</p>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Wallet;
