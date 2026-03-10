import dynamic from 'next/dynamic';
import React from 'react';
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));

interface Props {
  description?: any;
  // Define the props for your component here
}

const Description: React.FC<Props> = ({
  description,
  /* Destructure props here */
}) => {
  return (
    <div>
      <TextExpand content={description} isHtml={true} hasSymbols={false} />
    </div>
  );
};

export default Description;
