import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { getWallet } from '@/store/features/commonSlice';
import formatCurrency, { convertDateTime } from '@/utils/common';
import { trackEvent } from '@/utils/webEngage';
import { throttle } from 'lodash';
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import style from './style.module.scss';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';

interface Props {
  handleshow?: () => void;
}

interface Wallet {
  customer_transaction_id: number
  customer_id: number
  order_id: number
  description: string
  amount: number
  date_added: string
  status: number
  cashback_type: "debit" | "ws_cashback"
  added_by: string
}
const WalletMobile: React.FC<Props> = ({ handleshow }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(1);
  const [total, setWalletTotal] = useState(0);
  const [getAll, setGetAll] = useState(false);
  const [loading, setLoading] = useState(false);
  const [wallets, setWalletList] = useState<any[]>([]);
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
            if (page === 1) setPage(2);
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
          !getAll &&
          count > (page - 1) * 10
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
    <>
      <section className="myaccount-right">
        <div className={style.orderSection}>
          <div className={style.cardheader}>
            <div className={style.leftside}>
              <span className={style['menu-mobile-btn']}>
                <span onClick={handleshow}>
                  <WsStaticImage
                    src="/images/account/back.svg"
                    alt="Back Arrow"
                    width={30}
                    height={30}
                  />
                </span>
              </span>
              <h3>Wallet</h3>
            </div>
          </div>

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
                  <h2 className='font-pangramregular text-secondarytext tracking-wide'>Total Wallet Balance</h2>
                  <h1 className={`${style.balance} font-pangrammedium`}>
                    {formatCurrency(total?.toFixed(2) ?? 0)}
                  </h1>
                </div>
              </div>
              <Tabs defaultValue="all" className="w-full h-screen overflow-y-auto">
                <TabsList className="grid grid-cols-3 w-full bg-white rounded-sm text-sm font-pangramregular tracking-wide sticky top-0 shadow-sm">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="debit">Debits</TabsTrigger>
                  <TabsTrigger value="ws_cashback">Cashbacks</TabsTrigger>
                </TabsList>

                {/* All */}
                <TabsContent value="all" className="font-pangramregular tracking-wide text-secondarytext">
                  <TransactionTable wallets={wallets} />
                </TabsContent>

                {/* Debit */}
                <TabsContent value="debit" className="font-pangramregular tracking-wide text-secondarytext">
                  <TransactionTable
                    wallets={wallets.filter((w) => w.cashback_type === "debit")}
                  />
                </TabsContent>

                {/* Cashback */}
                <TabsContent value="ws_cashback" className="font-pangramregular tracking-wide text-secondarytext">
                  <TransactionTable
                    wallets={wallets.filter((w) => w.cashback_type === "ws_cashback")}
                  />
                </TabsContent>
              </Tabs>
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
                  {/* <div
                    className={style.transactionsContainer}
                    id="ws-wallet"
                    onScroll={handleScroll}
                  >
                    <h3>Recent Transactions</h3>
                    {wallets?.map((wallet: any, i) => (
                      <div className={style.transactionCard} key={i}>
                        <div className={style.transactionDetails}>
                          <h3 className={style.transactionTitle}>
                            {wallet.cashback_type ?? 'Offer Refund'}
                          </h3>
                          <p className={style.transactionMeta}>
                            {convertDate(wallet.date_added, 'DD MMM YYYY')} | Order
                            ID : #{wallet.order_id}
                          </p>
                        </div>
                        <div className={style.transactionAmount}>
                          {formatCurrency(wallet.amount)}
                        </div>
                      </div>
                    ))}
                  </div> */}
                </>
              ) : (
                <article className={style['empty-wallet']}>
                  <figure>
                    <WsStaticImage
                      src={'/images/account/wallet.svg'}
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
    </>
  );
};

function TransactionTable({ wallets }: { wallets: Wallet[] }) {
  return (
    <div className="space-y-3 mt-4 h-screen overflow-y-auto " style={{ height: "120dvh" }}>
      {wallets.map((wallet) => (
        <Card
          key={wallet.customer_transaction_id}
          className="rounded-xl shadow-sm hover:shadow-md transition cursor-pointer mx-3"
        >
          <CardContent className="flex items-center justify-between p-3">
            <div className="flex items-start gap-2">
              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-lightgrayColor">
                <span className="text-darkColor text-sm font-pangrammedium">
                  {wallet.cashback_type === "ws_cashback" ? "CB" : "₹"}
                </span>
              </div>

              {/* Text Details */}
              <div className='w-52'>
                <p className="font-medium text-secondarytext text-font13">
                  {wallet.description}
                </p>
                <p className="text-xs text-gray-500">
                  Order ID: {wallet.order_id}
                </p>
                <p className="text-xs text-gray-400">
                  {convertDateTime(wallet.date_added)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`text-font12 md:text-font14 font-pangramregular ${wallet.amount < 0 ? "text-red-500" : "text-green-600"}`}>
                {wallet.amount < 0 ? "-" : "+"}
                {formatCurrency(Math.abs(wallet.amount))}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default WalletMobile;
