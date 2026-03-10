import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
const TextExpand = dynamic(() => import('@/components/common/TextExpand'));

interface Props {
  // Define the props for your component here
}

const Description: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  return (
    <>
      <TextExpand
        content={
          <>
            Furniture is always the top priority among everything when it comes
            to home. The space feels incomplete without the decorative elements
            and comforting furniture. Hence, we are here for you as we bring
            luxury and wide variety wooden furniture store in Bangalore. Here,
            you can get discounts up to 75% off on your favorite designer
            furniture and an additional 10% store discount. You can also avail
            amazing benefits, like free doorstep delivery, fast shipping, and
            free installation, when you purchase from Wooden Street, the best
            furniture store in Bangalore. We offer you to discover thousands of
            stylish and unique designs in furniture and home decor at{' '}
            <Link href="/furniture" className="text-link-primary">
              wooden street stores in India.
            </Link>{' '}
            Be it any room, we immediately change your dull space into a sublime
            look. Look over this page to scrutinize the best furniture shop in
            Bangalore.
          </>
        }
        isHtml={false}
        hasSymbols={true}
        // width={'70%'}
      />
    </>
  );
};

export default Description;
