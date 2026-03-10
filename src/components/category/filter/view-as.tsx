import React, { useEffect, useState } from 'react';
// import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
import { setViewColumn } from '@/store/features/viewColumnSlice';
//import { useMediaQuery } from '@react-hook/media-query';
import { useDispatch } from 'react-redux';

interface Props {
  cols?: number;
}

const ViewAs: React.FC<Props> = ({cols }) => {
  const [viewCol, setViewCol] = useState(cols);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setViewColumn(viewCol));
  }, [viewCol]);

  const handleViewCol = (col: number) => {
    setViewCol(col);
  };

  //const isMobile = useMediaQuery('(max-width: 1280px)');


  const viewOptions = [
    { col: 2, src: '/images/category-new/2-bar.svg' },
    { col: 3, src: '/images/category-new/3-bar.svg' },
  ];

  // if (!isMobile) {
  //   viewOptions.push(
  //     { col: 4, src: '/images/category-new/4-bar.svg' },
  //   )
  // }

  return (
    <ul className="flex items-center gap-4">
      <li>
        <span className="text-secondarytext text-font16 font-pangrammedium tracking-wide">
          {' '}
          View As{' '}
        </span>
      </li>
      <li className="flex shadow-md py-2 px-2 rounded-radius15 border-lightgrayColor border cursor-pointer">
        {viewOptions.map(({ col, src }) => (
          <span
            key={col}
            onClick={() => handleViewCol(col)}
            className={` ml-1 mr-2 pr-2 border-r last:border-r-0 last:mr-0`}
          >
            <WsStaticImage
              src={src}
              alt={`view as ${col} columns`}
              key={col}
              quality={75}
              width={20}
              height={18}
              style={{
                width: '26px',
                height: '20px',
                filter: viewCol === col ? 'brightness(0.5)' : 'none',
              }}
            //loading="eager"
            />
          </span>
        ))}
      </li>
    </ul>
  );
};

export default ViewAs;
