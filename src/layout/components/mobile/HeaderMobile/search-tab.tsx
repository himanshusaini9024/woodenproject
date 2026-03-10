import React, { useState } from 'react';
import styles from './style.module.scss'; // Assuming CSS module is being used
import WsImage from '@/components/common/WsImage';
import { tabs } from './contstant';
import CustomLink from '@/components/CustomLink';

const SearchTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const decodeHTMLEntities = (text: string) => {
    const textarea = document.createElement('textarea');
    textarea.innerHTML = text;
    return textarea.value;
  };

  return (
    <div className={styles['Trending']} style={{ display: 'block' }}>
      <p className={styles['cat-head']}>Trending Categories</p>
      <ul className={styles['cat-list']}>
        {tabs.map((tab, index) => (
          <li
            key={`tab-${index}`}
            onClick={() => setActiveTab(index)}
            className={`${styles['category-title']} ${activeTab === index ? styles['active'] : ''}`}
          >
            {tab.title}
          </li>
        ))}
      </ul>
      <article className={styles['ws-scroll']}>
        <div className={styles['category-list']}>
          {tabs[activeTab].items.map((item, index) => (
            <CustomLink
              key={`item-${index}`}
              href={item.href}
              className={styles['single-category']}
            >
              <WsImage
                height={110}
                width={127}
                src={item.src}
                alt={item.alt}
                // loading="lazy"
                quality={75}
                sizes="100vw"
              />
              {decodeHTMLEntities(item.name)}
            </CustomLink>
          ))}
        </div>
      </article>
    </div>
  );
};

export default SearchTabs;
