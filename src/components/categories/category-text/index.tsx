import { decodeHTMLEntities } from '@/utils/common';
import React from 'react';
import styles from './style.module.scss';

interface CategoryTextProps {
  items?: string;
}

const CategoryText: React.FC<CategoryTextProps> = ({ items }) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';

  const transformLinks = (html: string) => {
    if (!html) return '';
    const decoded = decodeHTMLEntities(html);

    // Parse <a> tags and prepend baseUrl if href is relative
    return decoded.replace(/<a\s+([^>]*href=["'])(\/[^"']*)(["'][^>]*)>/gi, (match: any, p1: any, href: any, p3: any) => {
      // If already absolute (http, https, mailto, tel, etc.), skip
      if (/^(https?:|mailto:|tel:|#)/i.test(href)) {
        return `<a ${p1}${href}${p3}>`;
      }
      return `<a ${p1}${baseUrl}${href}${p3}>`;
    });
  };

  const withFullUrl = transformLinks(items || '');
  if (!items) return null;
  return (
    <section className={styles['store-text-section']}>
      <div className="container-fluid mx-auto">
        <div
          dangerouslySetInnerHTML={{
            __html: withFullUrl,
          }}
        />
      </div>
    </section>
  );
};

export default CategoryText;