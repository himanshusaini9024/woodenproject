'use client';
import React, { useState } from 'react';
import Style from './style.module.scss';

const FaqMobile = () => {
  // State to keep track of which FAQ item is expanded
  const [expandedIndex, setExpandedIndex] = useState(0);

  // Example FAQ data
  const faqs = [
    {
      question: 'What are the Area requirements?',
      answer: (
        <>
          <div className={Style['faq-content']}>
            <p>
              2000-3000 Sq. Ft. is the total Area required including 300 Sq. Ft.
            </p>
          </div>
        </>
      ),
      id: 1,
    },
    {
      question: 'What is the Franchise Fee?',
      answer: (
        <>
          <div className={Style['faq-content']}>
            <p>
              2000-3000 Sq. Ft. is the total Area required including 300 Sq. Ft.
            </p>
          </div>
        </>
      ),
      id: 2,
    },
    {
      question: 'Do you have any Royalty fees?',
      answer: (
        <>
          <div className={Style['faq-content']}>
            <p>
              2000-3000 Sq. Ft. is the total Area required including 300 Sq. Ft.
            </p>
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
                    <h4 className={Style['faq-title']}>{faq.question}</h4>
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

export default FaqMobile;
