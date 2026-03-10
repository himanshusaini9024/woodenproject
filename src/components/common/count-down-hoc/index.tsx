import { getCounterEndDate } from '@/utils/common';
import React from 'react';
import Countdown from 'react-countdown';

interface Props {
  text?: string;
  // Define the props for your component here
}

const CountdownHoc: React.FC<Props> = ({
  text = 'Deal Ends On',
  /* Destructure props here */
}) => {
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
            <span
              id="timerquick"
              style={{ paddingRight: '9px' }}
              className="font-pangramregular text-sm"
            >
              {text} {props?.days ? `${props.days}d ` : ''} {props.hours}h{' '}
              {props.minutes}m {props.seconds}s
            </span>
          );
        }
      }}
    />
  );
};

export default CountdownHoc;
