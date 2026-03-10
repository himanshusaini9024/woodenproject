import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const CategorySkeleton = () => {
  return (
    <div
      style={{
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
      }}
      className="container-1240"
    >
      <div style={{ textAlign: 'left' }}>
        <Skeleton width={200} height={24} style={{ marginBottom: '8px' }} />
      </div>

      <div style={{ textAlign: 'center' }}>
        <Skeleton width={200} height={24} style={{ marginBottom: '8px' }} />
        <Skeleton width={120} height={16} />
        <Skeleton
          count={1}
          width={'60%'}
          style={{ marginTop: '10px', marginBottom: '20px' }}
        />
      </div>

      <div
        style={{
          // padding: '20px',
          display: 'flex',
          flexDirection: 'row',
          gap: '60px',
          margin: '0 auto',
        }}
      >
        <div>
          <Skeleton height={110} width={100} />
          <Skeleton width={100} height={16} style={{ marginTop: '5px' }} />
        </div>
        <div>
          <Skeleton height={110} width={100} />
          <Skeleton width={100} height={16} style={{ marginTop: '5px' }} />
        </div>
        <div>
          <Skeleton height={110} width={100} />
          <Skeleton width={100} height={16} style={{ marginTop: '5px' }} />
        </div>
        <div>
          <Skeleton height={110} width={100} />
          <Skeleton width={100} height={16} style={{ marginTop: '5px' }} />
        </div>
        <div>
          <Skeleton height={110} width={100} />
          <Skeleton width={100} height={16} style={{ marginTop: '5px' }} />
        </div>
      </div>
    </div>
  );
};

export default CategorySkeleton;
