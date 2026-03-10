import { getCounterEndDate } from '@/utils/common';
import { useMediaQuery } from '@react-hook/media-query';
import { AlarmClock } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import Countdown from 'react-countdown';
import WsImage from '../../common/WsImage';

export function TimerHeader({ timerItems }: any) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  return (
    <div className="flex justify-center items-center gap-2 md:gap-2 lg:gap-4 px-4 md:px-0 pt-5 md:pt-0">
      <div className="flex md:flex-col text-dangerColor font-redhatMedium gap-1">
        <AlarmClock className='inline-block md:hidden animate-bounce w-[18px] h-[18px]' />
        <p className="text-font15 md:text-2xl tracking-wide md:uppercase font-bold font-redhatMedium text-left">
          Sale{' '}
          <span className="inline-block md:block md:text-font15 capitalize tracking-wide font-redhatMedium text-left md:ml-0">Ends In</span>
        </p>

      </div>
      <p className="md:hidden w-2 h-0.5 rounded-full bg-dangerColor" />
      <div className="flex justify-evenly items-center space-x-2 lg:space-x-2 xl:space-x-2">
        {timerItems.map((item: any, index: any) => (
          <div key={index} className="relative flex md:flex-col items-center text-dangerColor font-redhatMedium">
            <span className="text-sm md:text-base lg:text-2xl leading-5 text-center tabular-nums">
              {String(item.value).padStart(2, '0')}
              {index < timerItems.length - 1 && !isMobile && (
                <span className="ml-2 text-base lg:text-xl leading-5 font-redhatMedium text-red-600">
                  :
                </span>
              )}
            </span>
            <span className="md:mt-0.5 text-sm self-start text-dangerColor md:text-secondary700 font-redhatMedium">
              {isMobile ? item.shortlabel : item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
export default function SaleAndBankOffers({ offers }: any) {

  const [currentIndex, setCurrentIndex] = useState(0);
  const [mounted, setMounted] = React.useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % offers.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [offers.length]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const timerItemsLoading = [
    { value: 0, label: 'Days', shortlabel: 'd' },
    { value: 7, label: 'Hrs', shortlabel: 'h' },
    { value: 16, label: 'Mins', shortlabel: 'm' },
    { value: 50, label: 'Secs', shortlabel: 's' },
  ];

  return (
    <div className="w-full md:w-[55%] flex flex-col md:flex-row justify-around items-center bg-white rounded-md shadow text-center md:px-3.5">
      <div className="space-x-3 rounded-md text-red-600 font-semibold">
        {mounted ? <Countdown
          date={`${getCounterEndDate()}T00:00:00`}
          intervalDelay={0}
          precision={3}
          autoStart
          renderer={(props) => {
            if (props.completed) return null;

            const timerItems = [
              { value: props.days, label: 'Days', shortlabel: 'd' },
              { value: props.hours, label: 'Hrs', shortlabel: 'h' },
              { value: props.minutes, label: 'Mins', shortlabel: 'm' },
              { value: props.seconds, label: 'Secs', shortlabel: 's' },
            ];

            return <TimerHeader timerItems={timerItems} />
          }}
        /> :
          <TimerHeader timerItems={timerItemsLoading} />
        }
      </div>

      <p
        className="hidden md:block h-10 w-0.5 rounded-full bg-gray-200"
      />


      <div className="hidden md:inline-block relative min-h-12 min-w-[16rem] xl:min-w-[20rem]">
        {offers.map((offer: any, index: number) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full h-full content-center transition-transform duration-700 ease-in-out ${index === currentIndex
              ? 'translate-y-0 opacity-100 z-10'
              : '-translate-y-2 opacity-0 z-0'
              }`}
          >
            <WsImage
              src={offer.image}
              key={offer.image}
              alt={offer.alt || 'Bank Offer'}
              quality={100}
              width={338}
              height={38}
              lazy={true}
              loading='lazy'
            />
          </div>
        ))}
      </div>
      <div className="block md:hidden whitespace-nowrap overflow-auto space-x-2 scrollbar-hide px-[10px] py-4">
        {offers.map((offer: any, index: number) => (
          <div
            key={index}
            className='inline-block h-[65px] min-h-[65px]'
          >
            <WsImage
              src={offer.image}
              key={offer.image}
              alt={offer.alt || 'Bank Offer'}
              quality={100}
              width={258}
              height={38}
              lazy={true}
              loading='lazy'
              className='inline-block align-top h-full w-auto'
            />
          </div>
        ))}
      </div>
    </div >
  );
}
