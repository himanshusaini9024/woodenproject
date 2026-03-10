import React, { useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import styles from '../../payment-policy/payment-policy/style.module.scss';
const Breadcrumbs = dynamic(() => import('@/components/common/bread-crumb'));
interface SecurityAndPrivacyProps {
  data: any;
}

const SecurityAndPrivacy: React.FC<SecurityAndPrivacyProps> = ({ data }) => {
  useEffect(() => {
    setTimeout(() => {
      const allLinks: any = document.getElementsByClassName('all-links');
      for (let i = 0; i < allLinks?.length; i++) {
        allLinks[i].style.display = 'none';
      }
    }, 500);
  }, [data]);
  return (
    <>
      {/* breadcrumb */}
      {/* <section className={styles['breadcrumb-section']}> <div className="container-1240"> */}
      <Breadcrumbs isSetPath />
      {/* <div className={`${styles['breadcrumbs']}`}><ul><li><Link href="/" className={`${styles['bread-link']}`}>Home</Link></li>
              <li><Link href="/customer-stories"className={`${styles['bread-link']} ${styles['active']}`}>Security & Privacy</Link></li></ul></div></div></section> */}
      {/* cust-banner */}
      <section className={styles['pay-policy-section']}>
        <div className="container-fluid px-sm-0">
          <div className={styles['pay-policy-inner']}>
            <div className={styles['pay-policy-left-menu']}>
              <div className={styles['pay-policy-menu-title']}>
                <h3>Quick Links</h3>
              </div>
              <ul className={styles['pay-policy-menu']}>
                <li>
                  <Link
                    href={'/about-us'}
                    className={styles['policy-menu-link']}
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href={'/careers'}
                    className={styles['policy-menu-link']}
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href={'/media'} className={styles['policy-menu-link']}>
                    Media
                  </Link>
                </li>
                <li>
                  <Link
                    href={'/terms-of-use'}
                    className={styles['policy-menu-link']}
                  >
                    Terms of use
                  </Link>
                </li>
                <li>
                  <Link
                    href={'/security-and-privacy'}
                    className={`${styles['policy-menu-link']} ${styles['active']}`}
                  >
                    Security & Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href={'/return-and-refunds'}
                    className={`${styles['policy-menu-link']}`}
                  >
                    Return & Refund
                  </Link>
                </li>
                <li>
                  <Link
                    href={'/payment-policy'}
                    className={`${styles['policy-menu-link']}`}
                  >
                    Payment Policy
                  </Link>
                </li>
                {/* <li>
                  <Link
                    href={'/blog/type-of-wood-for-furniture'}
                    className={styles['policy-menu-link']}
                  >
                    Type Of Wood
                  </Link>
                </li> */}
              </ul>
            </div>
            <div className={styles['pay-policy-right']}>
              <div className={styles['pay-policy-content']}>
                {parseHtml(decodeHTMLEntities(data))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SecurityAndPrivacy;
