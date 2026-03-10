import React from 'react';
import styles from './style.module.scss';
import Link from 'next/link';
import {
  capitalizeWords,
  convertDateTime,
  decodeHTMLEntities,
} from '@/utils/common';

type Props = {
  ticket: any;
};

const Ticket: React.FC<Props> = ({ ticket }) => {
  const encode = (str: any) => {
    if (typeof str === 'number') {
      str = str.toString();
    }
    return Buffer?.from(str).toString('base64');
  };

  const replace = (str: string) => {
    const rplaceString = str
      ?.replace(/\(#(\d+)\)/, '$1')
      .replace(/#/g, ' ')
      .trim();

    const encoded = Buffer.from(rplaceString).toString('base64');

    return encoded;
  };

  return (
    <div
      className={`${styles.tickelist} ${styles.orders}`}
      onClick={() =>
        (window.location.href = `./ticket-conversation?ticketId=${encode(ticket?.id)}&ord=${replace(ticket?.subject)}&status=${encode(ticket?.status)}`)
      }
    >
      <div className={styles.flex}>
        <label>
          Ticket No : &nbsp;
          <span>
            <Link
              href={`./ticket-conversation?ticketId=${encode(ticket?.id)}&ord=${replace(ticket?.subject)}&status=${encode(ticket?.status)}`}
              passHref
            >
              #{ticket.id}
            </Link>
          </span>
        </label>
      </div>
      <div className={styles.flex + ' ' + styles.type}>
        <label>
          Type : &nbsp;
          <span>{capitalizeWords(decodeHTMLEntities(ticket.subject))}</span>
        </label>
      </div>
      <div className={styles.flex + ' ' + styles.date + ' ' + styles.type}>
        <label>
          Create Date :
          <span>
            {convertDateTime(
              ticket?.custom_fields?.cf_created_at || ticket.created_at,
              'DD MMM YYYY hh:mm A'
            )}
          </span>
        </label>
        <label>
          Ticket Subject:
          <span>
            {capitalizeWords(decodeHTMLEntities(ticket.description)).length > 15
              ? `${capitalizeWords(decodeHTMLEntities(ticket.description)).slice(0, 15)}...`
              : capitalizeWords(decodeHTMLEntities(ticket.description))}
          </span>
        </label>
      </div>
      <div className={styles.flex + ' ' + styles.type}>
        <label>
          Status:
          <span className={styles[ticket.status.toLowerCase()]}>
            {' '}
            {capitalizeWords(ticket.status)}{' '}
          </span>
        </label>
      </div>
    </div>
  );
};

export default Ticket;
