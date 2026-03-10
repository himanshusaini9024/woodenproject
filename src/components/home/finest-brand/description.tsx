import dynamic from 'next/dynamic';
import Link from 'next/link';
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
    <p>
      <TextExpand
        content={
          description || (
            <>
              Buy{' '}
              <Link href="/furniture" className="  " target="_blank">
                Furniture
              </Link>{' '}
              Online from our extensive collection of wooden furniture units to
              give your home an elegant touch at affordable prices. We offer a
              wide range of wooden furniture online to suit your home interiors.
              You can either buy furniture carved out of solid wood material
              from our offerings or get it customized to match your
              requirements. Buy furniture online and find the features,
              functionality, dimensions of the products, all with great ease.
              You can also avail the exciting deals and discount offers on our
              online furniture store.
            </>
          )
        }
        isHtml={true}
        hasSymbols={false}
        // width={'70%'}
      />
    </p>
  );
};

export default Description;
