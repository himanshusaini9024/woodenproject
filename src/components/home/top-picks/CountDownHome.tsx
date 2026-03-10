import React from 'react';
import Countdown from 'react-countdown';
import { getCounterEndDate } from '@/utils/common';
import styles from './style.module.scss';
const CountDownHome = () => {
  return (
    <Countdown
      date={`${getCounterEndDate()}T00:00:00`}
      intervalDelay={0}
      precision={3}
      autoStart
      renderer={(props) => {
        if (props.completed) {
          return null;
        } else {
          return (
            <span className={styles['sale-end']}>
              Sale Ends On{' '}
              <span className={styles['sale-end-time']}>
                {props?.days
                  ? `${props.days.toString().padStart(2, '0')}d `
                  : ''}
                {props.hours.toString().padStart(2, '0')}h{' '}
                {props.minutes.toString().padStart(2, '0')}m{' '}
                {props.seconds.toString().padStart(2, '0')}s
              </span>
            </span>
          );
        }
      }}
    />
  );
};

export default CountDownHome;
