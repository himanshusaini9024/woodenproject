import formatCurrency from '@/utils/common';
import styles from './style.module.scss';
import dynamic from 'next/dynamic';
// import Countdown from 'react-countdown';
const CountdownHoc = dynamic(
  () => import('@/components/common/count-down-hoc'),
  { ssr: false }
);
interface Props {
  product: any;
}

const TodayDeal: React.FC<Props> = ({ product }) => {
  return (
    <>
      <div className={styles['today-deal']}> Today's Deal:</div>
      <div className={styles['discount-div']}>
        <p className={styles['usecoupon']}>
          {' '}
          <span className={styles['offerprice']}>
            {formatCurrency(product.special_price - product.flat_off)}
          </span>{' '}
        </p>
        <div className={styles['discount-icon']}>
          <div>
            <div>
              <p className={styles['text']}>
                <span className={styles['discount-number']}>
                  {formatCurrency(product.flat_off)}
                </span>
                <span className={styles['inst-discount']}>
                  Instant *<br /> Discount
                </span>
              </p>
            </div>
            <div className={styles['headingOnline']}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ verticalAlign: 'middle' }}
              >
                <path
                  d="M12 6.75V12H17.25"
                  stroke="#ffffff"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M12 20.25C16.5563 20.25 20.25 16.5563 20.25 12C20.25 7.44365 16.5563 3.75 12 3.75C7.44365 3.75 3.75 7.44365 3.75 12C3.75 16.5563 7.44365 20.25 12 20.25Z"
                  stroke="#ffffff"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M18.364 2.45407L21.546 5.63605"
                  stroke="#ffffff"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M2.4541 5.63605L5.63608 2.45407"
                  stroke="#ffffff"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>{' '}
              <CountdownHoc />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TodayDeal;
