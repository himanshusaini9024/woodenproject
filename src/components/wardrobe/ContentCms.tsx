import { decodeHTMLEntities } from '@/utils/common';
import React from 'react';


interface Props {
  data?: any;
  // Define the props for your component here
}

const ContentCms: React.FC<Props> = ({ data }) => {
  return (
    <section className="bg-white py-0 md:py-14">
      <div className='footer-common container-fluid' dangerouslySetInnerHTML={{
        __html: decodeHTMLEntities(data),
      }}>
      </div>
    </section>
  );
};

export default ContentCms;
