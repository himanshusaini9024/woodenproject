import React from 'react';
import { AccordionItem as Item } from '@szhsin/react-accordion';

import styles from './style.module.scss';

import WsStaticImage from '@/components/common/WsStaticImage';

interface AccordionItemProps {
  header: React.ReactNode;
  [key: string]: any; // To allow additional props
}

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
      className: ({ isEnter }: { isEnter: boolean }) =>
        `${styles.itemBtn} ${isEnter ? styles.itemBtnExpanded : ''}`,
    }}
    contentProps={{ className: styles.itemContent }}
    panelProps={{ className: styles.itemPanel }}
    headingTag={'p' as any}
  />
);

export default AccordionItem;
