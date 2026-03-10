import React from 'react';
import Link from 'next/link';
import styles from './style.module.scss';
import { useMediaQuery } from '@react-hook/media-query';
import TopPicks from '@/components/top-picks';
import PopularCategory from '@/components/category/mobile/popular-category';

interface TextSearchProps {
  search: string;
}
const TextSearch: React.FC<TextSearchProps> = ({ search }) => {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <div className={styles['search-body']}>
      <div className={`${styles['search-empty-section']}`}>
        <section className={styles['noresult']}>
          <div className="container-1200" data-gtm-vis-has-fired9560732_740={1}>
            <h3> We're Sorry! </h3>
            <p>
              We can't seem to find any products that match your search for
              <span> "{search}"</span>
            </p>
            <p>
              Can’t find what you are looking for ?
              <Link href="/support-form"> Contact Us </Link>
            </p>
          </div>
        </section>
        {isMobile ? <PopularCategory /> : <TopPicks />}
      </div>
    </div>
  );
};

export default TextSearch;
