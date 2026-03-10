import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const ProductSkeleton = () => {
  return (
    <div
      style={{
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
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
          <Skeleton height={80} width={85} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={85} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={85} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={85} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={85} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={85} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={85} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={85} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={85} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={85} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={85} style={{ borderRadius: '10px' }} />
          <Skeleton height={80} width={85} style={{ borderRadius: '10px' }} />
        </div>
      </div>
    </div>
  );
};

export default ProductSkeleton;
