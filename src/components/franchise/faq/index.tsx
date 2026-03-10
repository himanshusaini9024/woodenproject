import React, { useState } from 'react';
import Style from './style.module.scss';
import {
  Accordion,
  AccordionItem as Item,
  AccordionItemProps,
} from '@szhsin/react-accordion';

const AccordionItem: React.FC<AccordionItemProps> = ({ header, ...rest }) => (
  <Item
    {...rest}
    header={header}
    headingTag={'p' as any}
    buttonProps={{
      style: {
        width: '100%',
      },
      className: ({ isEnter }) =>
        `${Style.itemBtn} ${isEnter && Style.itemBtnExpanded}`,
    }}
  />
);

const Faq = () => {
  // State to keep track of which FAQ item is expanded
  const [expandedIndex, setExpandedIndex] = useState(0);
  const handleToggle = (index: any) => {
    setExpandedIndex(index);
  };
  // Example FAQ data
  const faqs = [
    {
      question: 'What are the Area requirements? ',
      answer: (
        <>
          <p>
            2000-3000 Sq. Ft. is the total Area required including 300 Sq. Ft.
          </p>
        </>
      ),
      id: 1,
    },
    {
      question: 'What is the Franchise Fee?',
      answer: (
        <>
          <p>Franchise Fee is 1,25,000/- plus applicable Taxes for one time.</p>
        </>
      ),
      id: 2,
    },
    {
      question: 'Do you have any Royalty fees?',
      answer: (
        <>
          <p>No, we do not charge any Royalty Fee!</p>
        </>
      ),
      id: 3,
    },
    {
      question: 'What is Territorial rights?',
      answer: (
        <>
          <p>
            Territorial rights means 100% (online/offline) orders received from
            that particular territory will be routed through the Franchise.
          </p>
        </>
      ),
      id: 4,
    },
    {
      question:
        'Who bears the Shipping charges when products are sent to Franchise store?',
      answer: (
        <>
          <p>
            Wooden Street bears the total shipping cost from its manufacturing
            units till the franchise store.
          </p>
        </>
      ),
      id: 4,
    },
  ];
  return (
    <>
      <section className={Style['faq-section']}>
        <div className="container-1200 px-sm-0">
          <div className={Style['heading']}>
            <h2>Frequently Asked Questions (FAQ’s)</h2>
          </div>

          <div className={`${Style['faq']} furnitu-fran-faq`}>
            <Accordion
              transition
              transitionTimeout={250}
              className={Style['accrodion']}
            >
              {faqs?.map((faq: any, index: number) => {
                return (
                  <div
                    className={`accrodion-inner ${expandedIndex == index ? Style['active'] : ''} `}
                    key={faq.id + 'faq' + index}
                  >
                    <AccordionItem
                      header={
                        // <div
                        //   className={`${Style['faq-question']} ${expandedIndex === index ? Style['expanded'] : Style['collapsed']}`}
                        //   onClick={() => handleToggle(index)}
                        // >
                        //   <h4 className={Style['faq-title']}>{faq.question}</h4>
                        //   <div className={Style['faq-icon']}>
                        //      <WsStaticImage
                        //       src={`/images/franchise/${expandedIndex === index ? 'minus' : 'plus'}.svg`}
                        //       className={
                        //         expandedIndex === index ? Style['minus'] : Style['plus']
                        //       }
                        //       alt={expandedIndex === index ? 'Minus' : 'Plus'}
                        //       width={18}
                        //       height={18}
                        //     />
                        //   </div>
                        // </div>
                        <div className={Style['accrodion-head']}>
                          <p>{faq.question}</p>
                          <span className={Style['accr-expand']}></span>
                        </div>
                      }
                      initialEntered={index == 0 ? true : false}
                      itemKey={`Item-${index + 1}`}
                      key={index}
                      onClick={() => handleToggle(index)}
                    >
                      <div key={faq.id} className={Style['faq-item']}>
                        {expandedIndex === index && (
                          <div
                            className={`${Style['faq-answer']} ${Style['accrodion-content']}`}
                          >
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    </AccordionItem>
                  </div>
                );
              })}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
};

export default Faq;
