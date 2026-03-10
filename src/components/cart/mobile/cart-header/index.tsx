import WsStaticImage from '@/components/common/WsStaticImage';
import React from 'react';
import styles from './style.module.scss';
const CartHeadMobile: React.FC = () => {
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     const campaignDataRaw = getCookie('utmCampaignData');
  //     const storedLeadId = getCookie('leadId');
  //     const lead_id: any = getCookie('leadIdjour');
  //     const order_id = getCookie('orderId');
  //     const amtRaw = getCookie('orderAmount');
  //     const amt = amtRaw ? parseFloat(amtRaw) : null;
  //     const mobile_no: any = getCookie('leadIdjourMob');

  //     const campaignOrderUpdated = getCookie('campaignOrderUpdated');
  //     const leadCaptured = getCookie('leadCaptured');

  //     const campaign = campaignDataRaw ? JSON.parse(campaignDataRaw) : null;
  //     const campaign_id = campaign?.campaign_id;
  //     if (!campaign_id) return;

  //     const payloadBase = {
  //       campaign_id,
  //       mobile_no: mobile_no || '',
  //     };

  //     // First call — capture only lead
  //     if (lead_id && !leadCaptured) {
  //       const payload = {
  //         ...payloadBase,
  //         lead_id,
  //         order_id: null,
  //         amt: null,
  //       };

  //       fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/campaigns/lead`, {
  //         method: 'POST',
  //         headers: {
  //           'Content-Type': 'application/json',
  //         },
  //         body: JSON.stringify(payload),
  //       })
  //         .then((res) => res.json())
  //         .then((data) => {
  //           setCookie('leadCaptured', 'true', COOKIE_OPTIONS);
  //           setCookie('leadId', lead_id, COOKIE_OPTIONS);
  //           setCookie('campaign_id', data?.campaign?.campaign_id, COOKIE_OPTIONS);
  //         })
  //         .catch((err) => console.error('Error in lead-only call:', err));
  //     }

  //     // Debugging logs to check values before second call

  //     // Second call — order with captured lead
  //     if (storedLeadId && order_id && amt && campaignOrderUpdated !== 'true') {
  //       const payload = {
  //         ...payloadBase,
  //         lead_id: storedLeadId,
  //         order_id,
  //         amt,
  //       };

  //       fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/campaigns/lead`, {
  //         method: 'POST',
  //         headers: {
  //           'Content-Type': 'application/json',
  //         },
  //         body: JSON.stringify(payload),
  //       })
  //         .then((res) => res.json())
  //         .then((data) => {
  //           setCookie('campaignOrderUpdated', 'true', COOKIE_OPTIONS);
  //           setCookie('campaign_id', data?.campaign?.campaign_id, COOKIE_OPTIONS);
  //         })
  //         .catch((err) => console.error('Error in order campaign call:', err));
  //     }

  //     // Stop polling if both done
  //     if (
  //       getCookie('leadCaptured') &&
  //       getCookie('campaignOrderUpdated')
  //     ) {
  //       clearInterval(interval);
  //     }
  //   }, 2000); // check every 2 seconds

  //   return () => clearInterval(interval);
  // }, []);

  return (
    <header className={styles['cart-header']}>
      <div className={styles['cart-header-inner']}>
        <div className={styles['cart-header-left']}>
          <a
            className={styles['cart-header-back']}
            onClick={() => history.back()}
          >
            <WsStaticImage
              src={'/images/category/modal-arrow.svg'}
              width={230}
              height={80}
              alt="Home Furniture Online"
            />
            My Cart
          </a>
        </div>
        <div className={styles['cart-header-right']}>
          <p>Step 1/3</p>
        </div>
      </div>
    </header>
  );
};

export default CartHeadMobile;
