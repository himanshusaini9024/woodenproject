import React from 'react';
import bankData from '../../../../../public/json/emi.json';
import styles from './style.module.scss';
import formatCurrency, {
  calculateEmi,
  calculateTotalEmi,
} from '@/utils/common';
import dynamic from 'next/dynamic';

const WsTab = dynamic(() => import('@/components/common/WsTab/WsTab'));
const WsTabPanel = dynamic(
  () => import('@/components/common/WsTab/WsTabPanel')
);
const WsTable = dynamic(() => import('@/components/common/WsTable/WsTable'));
const EmiCalculator: React.FC<{ price: number }> = ({ price }) => {
  const [selectedTab, setSelectedTab] = React.useState(0);
  const handleTabClick = (index: number) => {
    setSelectedTab(index);
  };

  const bankEmiData: any = bankData;

  const headers = ['EMI Tenure', 'Interest', 'EMI', 'Total Payment'];

  return (
    <div className={styles['emi-plan-options-modal']}>
      <div className={styles['emi-plan-left']}>
        {Object.keys(bankData).map((bank, index) => (
          <WsTab
            key={index}
            label={formatBankName(bank)}
            index={index}
            selectedTab={selectedTab}
            onClick={handleTabClick}
            orientation="vertical"
          />
        ))}
      </div>
      <div className={styles['emi-plan-right']}>
        {Object.keys(bankEmiData).map((bank: any, index: number) => (
          <WsTabPanel
            key={index}
            value={selectedTab}
            index={index}
            orientation="vertical"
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
          </WsTabPanel>
        ))}
      </div>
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

export default EmiCalculator;
