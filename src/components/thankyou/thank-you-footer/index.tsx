import WsStaticImage from '@/components/common/WsStaticImage';
import React from 'react';
import styles from './style.module.scss';
interface Props {
  // Define the props for your component here
}
const CartFooter: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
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
  //         order_id: order_id ? order_id : null,
  //         amt: amt ? amt : null,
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
  //           deleteCookie('orderId');
  //           deleteCookie('orderAmount');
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

  const startYear = 2015;
  const currentYear = new Date().getFullYear();
  const yearText = startYear === currentYear ? `${startYear}` : `${startYear}-${currentYear}`;
  return (
    <footer className={styles['cart-footer']}>
      <div className="container-1100">
        <div className={styles['cart-footer-content']}>
          <div className={styles['left']}>
            <span>© {yearText} Woodenstreet.com. All rights reserved.</span>
          </div>
          <div className={styles['right']}>
            <WsStaticImage
              height={150}
              width={400}
              quality={75}
              //loading="eager"
              priority
              src={'/images/cart-payment.jpg'}
              alt=""
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default CartFooter;
