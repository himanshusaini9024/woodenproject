import React from 'react';
import dynamic from 'next/dynamic';

import styles from '../style.module.scss';
import {
  Accordion,
  AccordionItem as Item,
  AccordionItemProps,
  useAccordionProvider,
  ControlledAccordion,
} from '@szhsin/react-accordion';
const WsTab = dynamic(() => import('@/components/common/WsTab/WsTab'));
const WsTabPanel = dynamic(
  () => import('@/components/common/WsTab/WsTabPanel')
);
import { decodeHTMLEntities, parseHtml } from '@/utils/common';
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

interface WebFAQTabProps {
  categoryFaqs: any;
  faqSearch: string;
  setSearch: (val: string) => void;
}

const WebFAQTab: React.FC<WebFAQTabProps> = ({
  categoryFaqs = [],
  faqSearch,
  setSearch,
}) => {
  const [selectedTab, setSelectedTab] = React.useState(0);
  const handleTabClick = (index: number) => {
    setSelectedTab(index);
    setSearch('');
  };

  const providerValue = useAccordionProvider({
    transition: true,
    transitionTimeout: 250,
  });

  const showSearch = () => {
    const faqs: any[] = [];
    categoryFaqs?.filter((item: any) =>
      item?.category?.filter((faq: any) => {
        if (faq?.topic?.toLowerCase().includes(faqSearch.toLowerCase()))
          faqs.push(faq);
      })
    );
    // const a= e?.description?.replace('<a href=\"javascript:;\"','<a href=\"javascript:;\" onClick=\{handleClick}\');
    return faqs?.map((faq: any, index: number) => (
      <AccordionItem
        header={faq.topic}
        key={index}
        initialEntered={index == 0 ? true : false}
      >
        {parseHtml(decodeHTMLEntities(faq.description))}
      </AccordionItem>
    ));
  };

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
      <div className={styles['emi-plan-right']}>
        <div className={styles['backtolist']}>
          <WsStaticImage
            src="/images/account/back.svg"
            alt="Back Arrow"
            width={16}
            height={16}
          />
          Back
        </div>
        {faqSearch === '' ? (
          categoryFaqs?.map((item: any, index: number) => (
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
                      header={faq.topic}
                      key={index}
                      initialEntered={index == 0 ? true : false}
                    >
                      {parseHtml(decodeHTMLEntities(faq.description))}
                    </AccordionItem>
                  ))}
                </Accordion>
              </ControlledAccordion>
            </WsTabPanel>
          ))
        ) : (
          <ControlledAccordion providerValue={providerValue}>
            <Accordion transition transitionTimeout={50}>
              {showSearch()}
            </Accordion>
          </ControlledAccordion>
        )}
      </div>
    </>
  );
};

export default WebFAQTab;
