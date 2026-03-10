import Link from 'next/link';
import { useRouter } from 'next/router';
import styles from './style.module.scss';

import WsStaticImage from '@/components/common/WsStaticImage';
import { AppDispatch } from '@/store';
import { customerJourenyDetails } from '@/store/features/crmSlice';
import { getCookie,setCookie } from 'cookies-next';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import ClientSlider from './client-slider';
import FooterMenu from './footer-menu';
import CustomLink from '@/components/CustomLink';
import BodyOverflowHandler from '../BodyOverflowHandler';

export const COOKIE_OPTIONS = {
  maxAge: 60 * 60 * 24 * 7,
  path: '/',
};

const Footer = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [leadId, setLeadId] = useState<string | null>(null);
  useEffect(() => {
    // Function to check and update the cookie value
    const updateLeadId = () => {
      const newLeadId: any = getCookie('leadIdjour');
      if (newLeadId !== leadId) {
        setLeadId(newLeadId);
      }
    };

    updateLeadId();

    const interval = setInterval(updateLeadId, 1500);

    return () => clearInterval(interval);
  }, [leadId]);

  useEffect(() => {
    if (!leadId) return;

    const interval = setInterval(() => {
      const mob = getCookie('leadIdjourMob');
      const journeyRaw = sessionStorage.getItem('customerJourney');
      const customerJourney = journeyRaw ? JSON.parse(journeyRaw) : [];

      if (customerJourney.length > 0) {
        const customerJourneyData = {
          lead_mobile: mob || 0,
          journeyData: customerJourney,
          lead_id: leadId,
        };
        dispatch(customerJourenyDetails(customerJourneyData));
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [dispatch, leadId]);

  // useEffect(() => {
  //   const isProductPage = router.pathname.includes('product'); // Adjust this condition based on your actual slug
  //   console.log('isProductPage', isProductPage);
  //   // Override the `overflow` style only if it's a product page
  //   const observer = new MutationObserver(() => {
  //     if (!isProductPage) {
  //       document.body.style.overflow = 'unset';
  //       console.log('vhsng')
  //     }
  //   });

  //   // Observe style changes on the body
  //   observer.observe(document.body, {
  //     attributes: true,
  //     attributeFilter: ['style'],
  //   });

  //   return () => {
  //     observer.disconnect();
  //   };
  // });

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
        cid:lead_id,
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
  

  // useEffect(() => {
  //   const saveCampaignData = async () => {
  //     const campaignCookie = getCookie('utmCampaignData');

  //     const hasCampaignParams = utm_source && utm_medium && utm_campaign;

  //     if (hasCampaignParams && !campaignCookie) {
  //       const campaignData = {
  //         utm_source,
  //         utm_medium,
  //         utm_campaign,
  //         cid,
  //         pl,
  //         kw,
  //         utm_adgroup,
  //         gad_source,
  //         gad_campaignid,
  //         date_added: new Date().toISOString(),
  //         session: 1,
  //       };

  //       try {
  //         const response = await fetch(
  //           `${process.env.NEXT_PUBLIC_API_BASE_URL}/campaigns/create`,
  //           {
  //             method: 'POST',
  //             headers: {
  //               'Content-Type': 'application/json',
  //             },
  //             body: JSON.stringify(campaignData),
  //           }
  //         );

  //         const data = await response.json();

  //         if (data?.campaign?.campaign_id) {
  //           setCookie(
  //             'utmCampaignData',
  //             JSON.stringify({
  //               ...campaignData,
  //               campaign_id: data.campaign.campaign_id,
  //             }),
  //             COOKIE_OPTIONS
  //           );
  //         }
  //       } catch (error) {
  //         console.error('Error creating campaign:', error);
  //       }
  //     }
  //   };

  //   saveCampaignData();
  // }, []);

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     const campaignDataRaw = getCookie('utmCampaignData');
  //     const storedLeadId = getCookie('leadIdjour');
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
  //     if (getCookie('leadCaptured') && getCookie('campaignOrderUpdated')) {
  //       clearInterval(interval);
  //     }
  //   }, 2000); // check every 2 seconds

  //   return () => clearInterval(interval);
  // }, []);

  return (
    <>
      {/* <FooterStrip /> */}

      <div className={styles.footerwrapper}>
        {router.asPath != '/' && <ClientSlider />}

        <section className={styles.footerSection}>
          <div className={styles.footerInner}>
            <div className="container-fluid">
              <div className={styles.footerTop}>
                <FooterMenu />
              </div>
              <div className={styles.footerMiddle}>
                <div className="wdRow ">
                  <div className="wdCol-lg-5 wdCol-md-4">
                    <div className={styles.footerlocation}>
                      <p>
                        <span>Delivery Across India : </span> Ahmedabad,
                        Bangalore, Bhopal, Chandigarh, Chennai, Coimbatore,
                        Faridabad, Ghaziabad, Goa, Gurgaon, Hyderabad, Indore,
                        Jaipur and{' '}
                        <CustomLink
                          className="text-link-primary"
                          href="/locations"
                        >
                          More Cities
                        </CustomLink>
                      </p>
                    </div>
                  </div>
                  <div className="wdCol-lg-4 wdCol-md-4">
                    <div className={styles.footerpay}>
                      <p>We accept</p>
                      <ul>
                        <li>
                          <WsStaticImage
                            src={'/images/footer/footer-cards.png'}
                            alt="footer"
                            width={500}
                            height={60}
                            loading="lazy"
                          />
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="wdCol-lg-3 wdCol-md-4">
                    <div className={styles.footerpay}>
                      <p>Download App</p>
                      <ul>
                        <li>
                          <Link
                            target="_blank"
                            className={styles.footerapp}
                            href="https://play.google.com/store/apps/details?id=com.woodenstreet"
                            rel="nofollow noreferrer"
                          >
                            <WsStaticImage
                              src={'/images/footer/app-icon.png'}
                              alt="android"
                              width={150}
                              height={60}
                              loading="lazy"
                            />
                          </Link>
                          <Link
                            target="_blank"
                            className={styles.footerapp}
                            href="https://apps.apple.com/in/app/wooden-street/id1162068644?ls=1"
                            rel="nofollow noreferrer"
                          >
                            <WsStaticImage
                              src={'/images/footer/ios-icon.png'}
                              alt="ios"
                              width={150}
                              height={60}
                              loading="lazy"
                            />
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.footerBottom}>
                <div className={styles.footerBottomleft}>
                  <Link href="/" className={styles.footerLogo}>
                    <WsStaticImage
                      src={'/images/footer/logofooter.svg'}
                      alt="logo"
                      width={100}
                      height={60}
                    />
                  </Link>
                  <div className={styles.footercopyRight}>
                    <ul>
                      <li>
                        <CustomLink href="/terms-of-use">
                          Terms of Use
                        </CustomLink>
                      </li>
                      <li>
                        <CustomLink href="/security-and-privacy">
                          Security
                        </CustomLink>
                      </li>
                      <li>
                        <CustomLink href="/return-and-refunds">
                          Return & Refund
                        </CustomLink>
                      </li>
                      <li>
                        <CustomLink href="/payment-policy">
                          Payment Policy
                        </CustomLink>
                      </li>
                      <li>
                        <CustomLink href="/grievance-redressal">
                          Grievance Cell
                        </CustomLink>
                      </li>
                    </ul>
                    <p>
                      © 2015-{new Date().getFullYear()} Woodenstreet.com. All
                      rights reserved.
                    </p>
                    <p>The Woodenstreet Furnitures Private Limited</p>
                  </div>
                </div>
                <div className={styles.footerBottomright}>
                  <div className={styles.footerRegisteredOffice}>
                    <p>
                      <b>Registered Office</b>
                      <br />
                      <b>The Woodenstreet Furniture's Pvt.Ltd.-</b>
                      <span>101-104, Luhadia Tower,</span>
                      <br />
                      <span>Ashok Marg, C Scheme, Jaipur-302001.</span>
                      <br />
                      <b>Corporate Identity Number:</b>
                      <span>U36100RJ2015PTC047992</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <BodyOverflowHandler />
    </>
  );
};

// export async function createCampaign(campaignData: any) {
//   try {
//     const response = await fetch(
//       `${process.env.NEXT_PUBLIC_API_BASE_URL}/campaigns/create`,
//       {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(campaignData),
//       }
//     );

//     const data = await response.json();
//     if (data?.campaign?.campaign_id) {
//       sessionStorage.setItem(
//         'utmCampaignData',
//         JSON.stringify({
//           ...campaignData,
//           campaign_id: data.campaign.campaign_id,
//         })
//       );
//     }
//   } catch (err) {
//     console.error('Error logging campaign:', err);
//   }
// }
export default Footer;
