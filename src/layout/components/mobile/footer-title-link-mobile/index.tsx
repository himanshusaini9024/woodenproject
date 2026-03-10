import WsStaticImage from '@/components/common/WsStaticImage';
import CustomLink from '@/components/CustomLink';
import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import {
  Accordion,
  AccordionItemProps,
  AccordionItem as Item,
} from '@szhsin/react-accordion';
import { useRouter } from 'next/router';
import React from 'react';
import AskExpert from '../../AskExpert/AskExpert';
import styles from './style.module.scss';
interface FooterTitleMobileProps {
  informationData: any;
  error: string | null;
}

const FooterTitleMobile: React.FC<FooterTitleMobileProps> = ({
  informationData,
}) => {
  /**
   * @type {React.ExoticComponent<import('@szhsin/react-accordion').AccordionItemProps>}
   */
  const router = useRouter();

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
      headingProps={{
        className: styles['item-heading'],
      }}
      buttonProps={{
        className: ({ isEnter }) =>
          `${styles.itemBtn} ${isEnter && styles.itemBtnExpanded}`,
      }}
      contentProps={{ className: styles.itemContent }}
      panelProps={{ className: styles.itemPanel }}
      headingTag={'p' as any}
    />
  );
  if (router.route === '/account') return <></>;
  return (
    <>
      <div
        className={`${styles['footer-title-section']} ${router.route == '/[slug]' ? styles['footer-title-pb'] : ''}`}
        style={{ paddingBottom: '0px' }}
      >
        {/* `transitionTimeout` prop should be equal to the transition duration in CSS */}
        <Accordion transition transitionTimeout={250} initialEntered>
          {/* initialEntered */}
          <AccordionItem header="More About Woodenstreet">
            <article
              className={styles['bottom-link']}
              style={{ display: 'block' }}
            >
              <CustomLink href="/offline-furniture-store">
                Our Stores
              </CustomLink>
              <CustomLink href="/custom-furniture">Custom Furniture</CustomLink>
              <CustomLink href="/sell-on-woodenstreet">
                Sell on WoodenStreet
              </CustomLink>
              <CustomLink href="/furniture-franchise">
                Become a Franchise
              </CustomLink>
              <CustomLink href="/furniture-exporters">Exporters</CustomLink>
              <CustomLink href="/hotel-furniture">Hotel Furniture</CustomLink>
              <CustomLink href="/bulk-orders">Bulk Order</CustomLink>
              <CustomLink href="/terms-of-use">Terms of Use</CustomLink>
              <CustomLink href="/security-and-privacy">Security</CustomLink>
              <CustomLink href="/return-and-refunds">
                Return &amp; Refund
              </CustomLink>
              <CustomLink href="/payment-policy">Payment Policy</CustomLink>
              <CustomLink href="/grievance-redressal">
                Grievance Cell
              </CustomLink>

              <div>
                <AskExpert />
              </div>

              <article className={styles['delivery-city']}>
                <span>Delivery Across India</span>
                Ahmedabad, Bangalore, Bhopal, Chandigarh, Chennai, Coimbatore,
                Faridabad, Ghaziabad, Goa, Gurgaon, Hyderabad, Indore, Jaipur,
                Jodhpur, Kochi, Kolkata, Lucknow, Ludhiana, Mumbai, Nagpur, Navi
                Mumbai, New Delhi, Noida, Pimpri Chinchwad, Pune, Secunderabad,
                Surat, Udaipur, Thane, Vadodara, Mysore &amp;
                <CustomLink href="/locations" style={{ color: '#e57200' }}>
                  {' '}
                  Across India
                </CustomLink>
                .
              </article>
            </article>
            <div className={styles['footer-content-bottom']}>
              {informationData?.description?.description_new
                ? parseHtml(
                  decodeHTMLEntities(
                    informationData.description.description_new
                  )
                )
                : parseHtml(decodeHTMLEntities(informationData?.section))}
            </div>
          </AccordionItem>
        </Accordion>
      </div>
    </>
  );
};

export default FooterTitleMobile;
