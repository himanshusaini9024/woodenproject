import React from 'react';
import { extractAndParseSchemas } from '@/utils/categoryHelpers';
import VideoCarousel from './VideoCarousel';

export default function WebStoryCategoryPage({ data, isMobile }: any) {
  const schemaGtm = extractAndParseSchemas(data?.seo?.jsonLdData, 202);
  const currentComponentMap: any = {
    'product-video-carousel': VideoCarousel,
  };
  return (
    <>
      <div className="home-wrapper">
        {data?.data?.map((section: any, index: number) => {
          const key = `${section.section?.title}-${index}`;

          const Component = currentComponentMap[section.component];
          if (Component) {
            return typeof Component === 'function' ? (
              <Component
                key={key}
                items={section.section}
                isMobile={isMobile}
              />
            ) : (
              React.cloneElement(Component, {
                key: key,
                items: section.section,
                isMobile,
              })
            );
          }
          return null;
        })}
      </div>
      {schemaGtm.length > 0 &&
        schemaGtm.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema, null, 2),
            }}
          />
        ))}
    </>
  );
}
