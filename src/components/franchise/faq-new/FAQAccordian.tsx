import React, { useState } from 'react';
import styles from './FaqAccordion.module.scss';
// import { FaChevronDown, FaChevronUp } from "react-icons/fa";

type FAQItem = {
  question: string;
  answer: React.ReactNode; // For JSX content
  id: number;
};

type FAQAccordionProps = {
  faqs: FAQItem[];
};

const FAQAccordion: React.FC<FAQAccordionProps> = ({ faqs }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className={styles.faqaccordion}>
      <div className="container-1200 px-sm-0">
        <div className={styles['heading']}>
          <h2>Frequently Asked Questions (FAQ’s)</h2>
        </div>

        <div className={`${styles['faq']}`}>
          {faqs.map((faq, index) => (
            <div key={index} className={styles.faqItem}>
              <div
                className={styles.faqQuestion}
                onClick={() => toggleFAQ(index)}
                role="button"
                aria-expanded={activeIndex === index}
              >
                <h3>{faq.question}</h3>
                <span className={styles.faqArrow}></span>
              </div>
              <div
                className={`${styles.faqAnswer} ${
                  activeIndex === index ? styles.show : styles.hide
                }`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQAccordion;
