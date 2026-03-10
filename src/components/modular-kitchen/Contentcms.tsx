import React, { useEffect, useRef, useState } from 'react';
import { decodeHTMLEntities } from '@/utils/common';

interface Props {
  data: any;
  // isMobile:boolean;
}

const ContentCms: React.FC<Props> = ({ data }) => {
  const [expanded, setExpanded] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    if (contentRef.current) {
      const fullHeight = contentRef.current.scrollHeight;
      if (fullHeight > 200) {        // If more than 200px, show "Read More"
        setShowButton(true);
      }
    }
  }, []);


  return (
    <>
      <div className='common-details content-common container-fluid relative' ref={contentRef}>
        <div
          className={`overflow-hidden transition-all duration-300 `}
          style={{
            maxHeight: expanded ? "100%" : "200px", // collapsed height
          }}
          dangerouslySetInnerHTML={{
            __html: decodeHTMLEntities(data),
          }}

        />
        {showButton && (
          <p className="text-center absolute right-0 bottom-0 !m-0 bg-white px-2">
            <button
              onClick={() => setExpanded((prev) => !prev)}
              className="p-1 text-primaryBg font-redhatMedium underline"
            >
              {expanded ? "Read Less" : "Read More"}
            </button>
          </p>
        )}
      </div>
    </>
  );
};

export default ContentCms;
