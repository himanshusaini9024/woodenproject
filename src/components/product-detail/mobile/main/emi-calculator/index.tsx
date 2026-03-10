import React from 'react';
import dynamic from 'next/dynamic';
import bankData from '../../../../../../public/json/emi.json';
const WsTable = dynamic(() => import('@/components/common/WsTable/WsTable'));
import styles from './style.module.scss';
import formatCurrency, {
  calculateEmi,
  calculateTotalEmi,
} from '@/utils/common';
import {
  Accordion,
  AccordionItem as Item,
  AccordionItemProps,
} from '@szhsin/react-accordion';
import WsStaticImage from '@/components/common/WsStaticImage';

const AccordionItem: React.FC<AccordionItemProps> = ({ header, ...rest }) => (
  <Item
    {...rest}
    header={
      <>
        {header}
        <WsStaticImage
          className={styles.chevron}
          src={'/images/chevron-down.svg'}
          alt="Chevron Down"
          width={24}
          height={24}
        />
      </>
    }
    className={styles.item}
    buttonProps={{
      className: ({ isEnter }) =>
        `${styles.itemBtn} ${isEnter && styles.itemBtnExpanded}`,
    }}
    contentProps={{ className: styles.itemContent }}
    panelProps={{ className: styles.itemPanel }}
    headingTag={'p' as any}
  />
);

const EmiCalculatorMobile: React.FC<{ price: number }> = ({ price }) => {
  const bankEmiData: any = bankData;

  const headers = ['EMI Tenure', 'Interest', 'EMI', 'Total Payment'];

  return (
    <div
      className={`${styles['emi-plan-options-modal']} emi-plan-options-modal h-[550px] md:h-[650px] overflow-y-auto`}
    >
      <Accordion transition transitionTimeout={250} allowMultiple={false}>
        {Object.keys(bankEmiData).map((bank: any, index: number) => (
          <AccordionItem
            header={formatBankName(bank)}
            initialEntered={index == 0 ? true : false}
            itemKey={`Item-${index + 1}`}
            key={index}
          >
            <WsTable
              headers={headers}
              data={bankEmiData[bank].map((plan: any) => [
                plan.tenure,
                plan.interest > 0 ? `${plan.interest}%` : `No Cost EMI`,
                formatCurrency(
                  Math.ceil(
                    calculateEmi(price, plan.interest, parseInt(plan.tenure))
                  )
                ),
                formatCurrency(
                  Math.ceil(
                    calculateTotalEmi(
                      price,
                      plan.interest,
                      parseInt(plan.tenure)
                    )
                  )
                ),
              ])}
            />
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

const formatBankName = (bank: string) => {
  let name = bank
    .replace(/([A-Z])/g, ' $1') // Add a space before each uppercase letter
    .trim() // Trim any leading/trailing spaces
    .replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize the first letter of each word

  switch (bank) {
    case 'hdfcBank':
    case 'iciciBank':
      const bankName = name.split(' ');
      name = bankName[0].toUpperCase() + ' ' + bankName[1];
    case 'rblBank':
      name = name.split(' ')[0].toUpperCase();
  }
  return name;
};

export default EmiCalculatorMobile;
