import { generateDefultLocationPage } from '@/utils/generateDefultLocationPage';
import React from 'react';
import CategoryInformationNew from '../infomation/CategoryInformationNew';
import HocHead from '../HOC/HocHead';

interface LocationProps {
  slug: string;
  data: any;
  id: string;
  type: string;
  isMobile: boolean;
  stores?: any;
}

const Location: React.FC<LocationProps> = ({ slug, data, isMobile }) => {
  const hocHeadData = {
    meta: {
      title: data.meta_title,
      description: data.meta_description,
    },
  };

  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq?.('track', 'PageView');
  }
  if (typeof window !== 'undefined' && Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: 'pageview',
      page: `${process.env.NEXT_PUBLIC_BASE_URL}/${slug}`,
    });
  }
  const escapeForJson = (str: string) =>
    str
      .replace(/\\/g, '\\\\')
      .replace(/"/g, '\\"')
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r');
  const decodedJson = JSON.stringify(generateDefultLocationPage())
    .replaceAll('{{title}}', escapeForJson(data.title))
    .replaceAll('{{description}}', escapeForJson(data.description));
  // Parse the JSON
  const reactData = JSON.parse(decodedJson);

  data.react_data = Array.isArray(reactData)
    ? reactData.map((item: any) => {
      if (item.component === 'category-info') {
        return {
          ...item,
          section: data.footer_description || '',
        };
      }
      return item;
    })
    : reactData;
  return (
    <>
      <HocHead seo={hocHeadData}></HocHead>
      <CategoryInformationNew
        data={data?.react_data}
        isMobile={isMobile}
        slug={slug}
      />
    </>
  );
};

export default Location;
