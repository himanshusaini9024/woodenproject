import React from 'react';
import dynamic from 'next/dynamic';
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));
import { decodeHTMLEntities, parseHtml } from '@/utils/common';

interface Props {
  desc: any;
  // Define the props for your component here
}

const Description: React.FC<Props> = ({
  desc /* Destructure props here */,
}) => {
  return (
    <p>
      <TextExpand
        content={parseHtml(decodeHTMLEntities(desc.description))}
        isHtml={false}
        hasSymbols={false}
      />
    </p>
  );
};

export default Description;
