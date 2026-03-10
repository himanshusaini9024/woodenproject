import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const MainSkeleton = () => {
  return (
    <>
      <div>
        {/* Product Details */}
        <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
          <Skeleton height={30} width={200} />
          <Skeleton height={30} width={'60%'} style={{ marginTop: '10px' }} />
          <Skeleton height={40} width={150} style={{ marginTop: '10px' }} />
          <Skeleton height={80} width={550} style={{ marginTop: '10px' }} />
          <Skeleton height={30} width={'80%'} style={{ marginTop: '5px' }} />
          <Skeleton height={30} width={'80%'} style={{ marginTop: '5px' }} />
          <Skeleton height={30} width={'80%'} style={{ marginTop: '5px' }} />
          <Skeleton height={30} width={'80%'} style={{ marginTop: '5px' }} />
        </div>

        {/* Offers and Buttons */}
        <div
          style={{
            display: 'flex',
            // justifyContent: 'space-between',
            marginTop: '25px',
            gap: '10px',
          }}
        >
          <Skeleton height={80} width={170} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={170} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={170} style={{ borderRadius: '10px' }} />
        </div>

        <Skeleton
          height={30}
          width={125}
          style={{ borderRadius: '10px', marginTop: '15px' }}
        />

        <div
          style={{
            display: 'flex',
            // justifyContent: 'space-between',
            marginTop: '10px',
            gap: '10px',
          }}
        >
          <Skeleton height={140} width={125} style={{ borderRadius: '10px' }} />
          <Skeleton height={140} width={125} style={{ borderRadius: '10px' }} />
          <Skeleton height={140} width={125} style={{ borderRadius: '10px' }} />
          <Skeleton height={140} width={125} style={{ borderRadius: '10px' }} />
        </div>
      </div>
    </>
  );
};

export default MainSkeleton;
