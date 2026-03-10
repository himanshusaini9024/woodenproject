import React from 'react';
import { decodeHTMLEntities, parseHtml } from '@/utils/common';

interface StoresTextProps {
  data?: any;
}

const StoresText: React.FC<StoresTextProps> = ({ data }) => {
  return (
    <div className='content-common container-fluid mx-auto py-5 md:py-10'>
      <div className=''>
        {data &&
          parseHtml(decodeHTMLEntities(data.description.description_new))}
      </div>
    </div>
  );
};

export default StoresText;
