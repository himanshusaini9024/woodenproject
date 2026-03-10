'use client';
import React, { useState } from 'react';
import Style from './style.module.scss';

const Faq = () => {
  // State to keep track of which FAQ item is expanded
  const [expandedIndex, setExpandedIndex] = useState(0);

  // Example FAQ data
  const faqs = [
    {
      question: 'What is the best way to Design a Bedroom?',
      answer: (
        <>
          <div className={Style['faq-content']}>
            <p>The best way for bedroom design involves various factors:</p>
            <ul>
              <li>Choose on the best color for the walls</li>
              <li>Planning a layout that fits perfectly</li>
              <li>Selecting the best bed for your room design</li>
              <li>Bedding should never be ignored</li>
              <li>Always go for a practical design</li>
              <li>Add small units of storage</li>
            </ul>
          </div>
        </>
      ),
      id: 1,
    },
    {
      question: 'Which color is best for the Bedroom?',
      answer: (
        <>
          <div className={Style['faq-content']}>
            <p>The best way for bedroom design involves various factors:</p>
            <ul>
              <li>Choose on the best color for the walls</li>
              <li>Planning a layout that fits perfectly</li>
              <li>Selecting the best bed for your room design</li>
              <li>Bedding should never be ignored</li>
              <li>Always go for a practical design</li>
              <li>Add small units of storage</li>
            </ul>
          </div>
        </>
      ),
      id: 2,
    },
    {
      question: 'How Can I Make My Bedroom Luxurious?',
      answer: (
        <>
          <div className={Style['faq-content']}>
            <p>The best way for bedroom design involves various factors:</p>
            <ul>
              <li>Choose on the best color for the walls</li>
              <li>Planning a layout that fits perfectly</li>
              <li>Selecting the best bed for your room design</li>
              <li>Bedding should never be ignored</li>
              <li>Always go for a practical design</li>
              <li>Add small units of storage</li>
            </ul>
          </div>
        </>
      ),
      id: 3,
    },
  ];

  const handleToggle = (index: any) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <>
      <section className={Style['faq-section']}>
        <div className="container-1240">
          <div className={Style['heading']}>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className={Style['faq-details']}>
            <div className={Style['faq']}>
              {faqs.map((faq, index) => (
                <div key={faq.id} className={Style['faq-item']}>
                  <div
                    className={`${Style['faq-question']} ${expandedIndex === index ? Style['expanded'] : Style['collapsed']}`}
                    onClick={() => handleToggle(index)}
                  >
                    <p className={Style['faq-title']}>{faq.question}</p>
                    <div className={Style['faq-icon']}>
                      {/*    <WsStaticImage
                      src={`/images/franchise/${expandedIndex === index ? 'minus' : 'plus'}.svg`}
                      className={
                        expandedIndex === index ? Style['minus'] : Style['plus']
                      }
                      alt={expandedIndex === index ? 'Minus' : 'Plus'}
                      width={18}
                      height={18}
                    /> */}
                    </div>
                  </div>
                  {expandedIndex === index && (
                    <div className={Style['faq-answer']}>{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Faq;
