'use client';

import React from 'react';
import FAQAccordion from './FAQAccordian';

const FAQNew: React.FC = () => {
  const faqs = [
    {
      question: 'Which products can I sell on WOODENSTREET Store?',
      answer: (
        <>
          <p>You can sell items in the following categories on WOODENSTREET:</p>
          <ul>
            <li>Decor</li>
            <li>Lamps & Lights</li>
            <li>Outdoor Furniture</li>
            <li>Rugs and carpets</li>
            <li>Wooden Swings/Jhulas</li>
            <li>Dining</li>
            <li>Mattresses</li>
            <li>Curtains</li>
            <li>Bar</li>
            <li>Storage</li>
            <li>Mirrors</li>
            <li>Kids Products</li>
          </ul>
        </>
      ),
      id: 1,
    },
    {
      question: 'Will I get charged for listing a product?',
      answer: (
        <>
          <p>There is no charge for listing a product on WOODENSTREET.</p>
        </>
      ),
      id: 2,
    },
    {
      question: 'How can I update the stock of my products?',
      answer: (
        <>
          <p>
            You can update the stock of your products through the seller
            dashboard.
          </p>
        </>
      ),
      id: 3,
    },
    {
      question: 'How do I upload my items on WOODENSTREET?',
      answer: (
        <>
          <p>You can upload your items via the seller portal on our website.</p>
        </>
      ),
      id: 4,
    },
  ];

  return (
    <div>
      {/* <h1>FAQ Accordion</h1> */}
      <FAQAccordion faqs={faqs} />
    </div>
  );
};

export default FAQNew;
