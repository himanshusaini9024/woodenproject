import WsStaticImage from '@/components/common/WsStaticImage';
import React, { useEffect } from 'react';
import styles from './style.module.scss';
import { setCookie } from 'cookies-next';
import { COOKIE_OPTIONS } from '@/layout/components/Footer';
import { useRouter } from 'next/router';
import { getCookie } from '@/utils/common';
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

  const router = useRouter();
  const { ad_source, ad_id } = router.query;

  /* Store ad_source and ad_id in cookie */
  useEffect(() => {
    if (ad_source && ad_id) {
      setCookie("ad_source", ad_source, COOKIE_OPTIONS);
      setCookie("ad_id", ad_id, COOKIE_OPTIONS);
    }
  }, [ad_source, ad_id]);

  /* Fire lead + ad mapping only when cookies are available */
  useEffect(() => {
    const lead_id: any = getCookie("leadIdjour");
    const adIdCookie: any = getCookie("ad_id");
    const adSourceCookie: any = getCookie("ad_source");
    const LeadSave: any = getCookie("LeadSave");
    // Only call API when all required values exist
    if (lead_id && adIdCookie && !LeadSave) {
      const payload = {
        utm_campaign: adIdCookie,
        cid: lead_id,
        utm_source: adSourceCookie || "",
      };

      fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/campaigns/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
        .then((res) => res.json())
        .then((data) => {
          setCookie("LeadSave", 1);
          console.log("Ad + Lead mapping saved:", data);
        })
        .catch((err) => console.error("Error in lead-only call:", err));
    }
  }, []); // <-- runs only once AFTER mount

  return (
    <footer className={styles['cart-footer']}>
      <div className="container-1100">
        <div className={styles['cart-footer-content']}>
          <div className={styles['left']}>
            <span>
              {' '}
              ©2015-{new Date().getFullYear()} Woodenstreet.com. All rights
              reserved.
            </span>
          </div>
          <div className={styles['right']}>
            <div className={styles['pay-img']}>
              <WsStaticImage
                height={150}
                width={54}
                quality={40}
                //loading="eager"
                priority
                src={'/images/footer/visa-img.svg'}
                alt=""
              />
            </div>
            <div className={styles['pay-img']}>
              <WsStaticImage
                height={150}
                width={67}
                quality={40}
                //loading="eager"
                priority
                src={'/images/footer/master-card-img.svg'}
                alt=""
              />
            </div>
            <div className={styles['pay-img']}>
              <WsStaticImage
                height={150}
                width={72}
                quality={40}
                //loading="eager"
                priority
                src={'/images/footer/discover-img.svg'}
                alt=""
              />
            </div>
            <div className={styles['pay-img']}>
              <WsStaticImage
                height={150}
                width={40}
                quality={40}
                //loading="eager"
                priority
                src={'/images/footer/american-img.svg'}
                alt=""
              />
            </div>
            <div className={styles['pay-img']}>
              <WsStaticImage
                height={150}
                width={85}
                quality={40}
                //loading="eager"
                priority
                src={'/images/footer/upi-img.svg'}
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default CartFooter;
