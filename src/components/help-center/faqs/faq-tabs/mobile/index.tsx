import React, { useState } from 'react';
import styles from '../style.module.scss';
import {
  Accordion,
  AccordionItem as Item,
  AccordionItemProps,
  useAccordionProvider,
  ControlledAccordion,
} from '@szhsin/react-accordion';
import dynamic from 'next/dynamic';
import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import WsStaticImage from '@/components/common/WsStaticImage';
const WsTab = dynamic(() => import('@/components/common/WsTab/WsTab'));
const WsTabPanel = dynamic(
  () => import('@/components/common/WsTab/WsTabPanel')
);
const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));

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
    className={styles['item']}
    buttonProps={{
      className: ({ isEnter }) =>
        `${styles.itemBtn} ${isEnter && styles.itemBtnExpanded}`,
    }}
    contentProps={{ className: styles.itemContent }}
    panelProps={{ className: styles.itemPanel }}
    headingTag={'p' as any}
  />
);

interface MobileFAQTabProps {
  categoryFaqs: any;
}

const MobileFAQTab: React.FC<MobileFAQTabProps> = ({ categoryFaqs = [] }) => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [openSidebar, setOpenSidebar] = useState(false);

  const handleTabClick = (index: number) => {
    setSelectedTab(index);
    setOpenSidebar(true);
  };

  const providerValue = useAccordionProvider({
    transition: true,
    transitionTimeout: 250,
  });

  return (
    <>
      <div className={styles['emi-plan-left']}>
        {categoryFaqs.map((category: any, index: number) => (
          <WsTab
            key={index}
            label={category.name}
            index={index}
            selectedTab={selectedTab}
            onClick={handleTabClick}
            orientation="vertical"
            // className={styles.helpTabMain}
          >
            <div className={styles.helpTab}>
              {parseHtml(category.image)}
              <div>
                <p className={styles.title}>{category.name}</p>
                <p className={styles.description}>{category.description}</p>
              </div>
            </div>
          </WsTab>
        ))}
      </div>
      <WsSidebar isOpen={openSidebar} onClose={() => setOpenSidebar(false)}>
        <div className={styles['emi-plan-right']}>
          <div
            className={styles['backtolist']}
            onClick={() => setOpenSidebar(false)}
          >
            <WsStaticImage
              src="/images/account/back.svg"
              alt="Back Arrow"
              width={16}
              height={16}
            />
            Back
          </div>
          {categoryFaqs.map((item: any, index: number) => (
            <WsTabPanel
              key={index}
              value={selectedTab}
              index={index}
              orientation="vertical"
            >
              <ControlledAccordion providerValue={providerValue}>
                <Accordion transition transitionTimeout={50}>
                  {item?.category?.map((faq: any, index: number) => (
                    <AccordionItem
                      key={index}
                      header={faq.topic}
                      initialEntered={index == 0 ? true : false}
                    >
                      {parseHtml(decodeHTMLEntities(faq.description))}
                    </AccordionItem>
                  ))}
                </Accordion>
              </ControlledAccordion>
            </WsTabPanel>
          ))}
        </div>
      </WsSidebar>
    </>
  );
};

export default MobileFAQTab;
