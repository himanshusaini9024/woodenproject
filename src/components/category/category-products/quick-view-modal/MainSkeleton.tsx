import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const MainSkeleton = () => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        gap: '10px',
        width: '100%',
        minHeight: '700px',
      }}
    >
      {/* Image and Thumbnails */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexDirection: 'column',
          width: '55%',
        }}
      >
        <Skeleton height={500} width={600} />
        <div
          style={{
            display: 'inline-flex',
            flexWrap: 'wrap',
            // justifyContent: 'space-between',
            marginTop: '16px',
            gap: '10px',
          }}
        >
          <Skeleton height={80} width={90} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={90} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={90} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={90} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={90} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={90} style={{ borderRadius: '10px' }} />
          {/* <Skeleton height={80} width={90} style={{ borderRadius: '10px' }} />
            <Skeleton height={80} width={90} style={{ borderRadius: '10px' }} />
            <Skeleton height={80} width={90} style={{ borderRadius: '10px' }} />
            <Skeleton height={80} width={90} style={{ borderRadius: '10px' }} />
            <Skeleton height={80} width={90} style={{ borderRadius: '10px' }} />
            <Skeleton height={80} width={90} style={{ borderRadius: '10px' }} /> */}
        </div>
      </div>

      <div style={{ width: '45%' }}>
        {/* Product Details */}
        <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
          <Skeleton height={30} width={200} />
          <Skeleton height={30} width={'60%'} style={{ marginTop: '10px' }} />
          <Skeleton height={40} width={150} style={{ marginTop: '10px' }} />
          <Skeleton height={80} width={450} style={{ marginTop: '10px' }} />
          <Skeleton height={30} width={'80%'} style={{ marginTop: '5px' }} />
          <Skeleton height={30} width={'80%'} style={{ marginTop: '5px' }} />
          <Skeleton height={30} width={'80%'} style={{ marginTop: '5px' }} />
          <Skeleton height={30} width={'80%'} style={{ marginTop: '5px' }} />
          <Skeleton height={30} width={'80%'} style={{ marginTop: '5px' }} />
          <Skeleton height={30} width={'80%'} style={{ marginTop: '5px' }} />
          {/* <Skeleton height={30} width={'80%'} style={{ marginTop: '5px' }} />
            <Skeleton height={30} width={'80%'} style={{ marginTop: '5px' }} /> */}
        </div>
      </div>
    </div>
  );
};

export default MainSkeleton;
