import WsSidebar from '@/components/common/WsSidebar';
import WsStaticImage from '@/components/common/WsStaticImage';
import EmiCalculatorMobile from '@/components/product-detail/mobile/main/emi-calculator';
import { parseHtml } from '@/utils/common';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useState } from 'react';
import styles from './style.module.scss';

const CountdownHoc = dynamic(
  () => import('@/components/common/count-down-hoc'),
  { ssr: false }
);
interface SpecialOffersProps {
  flatoff: any;
  product?: any;
}

const SpecialOffers: React.FC<SpecialOffersProps> = ({ flatoff, product }) => {
  const [modal, setModal] = useState({
    open: false,
    description: '',
    type: 't&c',
  });
  const productPrice = product?.price || 0;

  const offers = [
    // {
    //   title: '9th Anniversary Sale',
    //   discount:
    //     'Apply Coupon 9YEARS & Get Upto 20% Off (price inclusive of discount)',
    //   termsAndConditions: 'festival_offer_tc',
    //   description:
    //     '<div class="terms-slide"><p class="head">Terms &amp; Conditions</p><style>.terms-slide{max-height: 500px;overflow-y: scroll;}</style><ol><li>This offer is valid until the stocks last.</li><li>The final price mentioned is inclusive of the offer.</li><li>Offer is applicable on the selected products. In the event the user returns any/all products in the order placed during the offer period, and not maintaining the minimum purchase value, as required to avail the Offer, he/she shall not be eligible for the Offer. And, the amount availed as a discount under the offer shall stand deducted from any refund(s) processed for the returned product(s).</li></ol></div>',
    // },
    {
      title: 'No Cost EMI',
      description: '3-Month No-Cost EMI on ₹25,000+ Cart Value!',
    },
    {
      title: 'Summer Sale',
      discount: `  Apply Coupon SUMMER25 & Get Upto 20% Off (price inclusive of discount)`,
      termsAndConditions: 'T&C',
      description:
        '<div class="terms-slide"><p class="head">Terms &amp; Conditions</p><style>.terms-slide{max-height: 500px;overflow-y: scroll;}</style><ol><li>This offer is valid until the stocks last.</li><li>The final price mentioned is inclusive of the offer.</li><li>Offer is applicable on the selected products. In the event the user returns any/all products in the order placed during the offer period, and not maintaining the minimum purchase value, as required to avail the Offer, he/she shall not be eligible for the Offer. And, the amount availed as a discount under the offer shall stand deducted from any refund(s) processed for the returned product(s).</li></ol></div>',
    },
    {
      title: 'Store Discount',
      discount:
        'Upto ₹25,000* Instant Discount on orders placed at your nearest experience stores',
      termsAndConditions: 'store',
      description:
        '<div class="terms-slide"><p class="head">Terms &amp; Conditions</p><style>.terms-slide{max-height: 500px;overflow-y: scroll;}.paytable{margin-top: 10px;}.paytable td,.paytable th{padding: 5px;}</style><ol><li>This offer is valid until the stocks last.</li><li>Get instant discounts on orders placed at the experience stores.<table border="1" class="paytable" style="border-collapse: collapse;"><thead><tr><th>Order Value</th><th>Instant Discount</th></tr></thead><tbody><tr><td>₹ 10 -80 k</td><td>2%</td></tr><tr><td>₹ 80 k - 2 Lac</td><td>3%</td></tr><tr><td>₹ 2 Lac - 5 Lac</td><td>4%</td></tr><tr><td>₹ 5 Lac - 7 Lac</td><td>5%</td></tr><tr><td>₹ 7 Lac - 10 Lac</td><td>7%</td></tr><<tr><td>₹ 10 Lac Above</td><td>10%</td></tr></tbody></table></li><li>Offer is applicable on the selected products. In the event the user returns any/all products in the order placed during the offer period, and not maintaining the minimum purchase value, as required to avail the Offer, he/she shall not be eligible for the Offer. And, the amount availed as a discount under the offer shall stand deducted from any refund(s) processed for the returned product(s).</li><li>Store discounts cannot be clubbed with any other discounts.</li></ol></div>',
    },
    {
      title: '5% Instant Discount',
      discount: 'on HDFC Bank Credit Card EMI & Debit Card EMI',
      termsAndConditions: 'bankOffer',
      description:
        '<div class="terms-slide"><p class="head">Terms &amp; Conditions</p><style>.terms-slide{max-height: 500px;overflow-y: scroll;}</style><ol><li>5% Instant Discount upto ₹ 5000 on a min order value of ₹20,000 only on HDFC Credit/Debit Cards EMI. The offer can be availed only once per card during the offer period.</li><li>This offer is not applicable on No-Cost EMI.</li><li>The offer is an instant discount and will be provided upfront at the time of purchase.</li><li>HDFC Bank holds out no warranty or makes no representation about the quality, delivery, or otherwise of the services offered by the partner. Any dispute or claim regarding the services/offers must be resolved by the Card Holder/s with the partner directly without any reference to HDFC Bank.</li><li>HDFC Bank shall not be liable in any manner whatsoever for any loss/damage/claim that may arise out of the use or otherwise of any goods/services/assured gifts/gift vouchers availed by the Card Holder/s under the said Offer offered by the partner.</li><li>HDFC Bank shall not be held liable for any delay or loss that may be caused in the delivery of the services.</li><li>This Offer is made available to the Customers selected at the discretion of HDFC Bank.</li><li>The offer cannot be combined with any other offer.</li><li>If a promo code is mentioned as part of the communication (please refer to the Offer details tab), then the customer has to use the code to avail the offer; in case the code is not used, the Discount/Cashback cannot be credited back to the customer at a later date.</li><li>Any person availing this offer shall be deemed to have accepted these Terms and Conditions.</li><li>HDFC Bank reserves the right, at any time, without prior notice and without assigning any reason whatsoever, to add/alter/modify/change or vary all these terms and conditions or to replace, wholly or in part, this offer by another offer, whether like this offer or not, or to extend or withdraw it altogether.</li><li>Eligible benefits for this promotion (such as Reward points/cashback) will only be posted to accounts that are active at the time of posting.</li><li>Benefits will not be posted on credit card accounts which are permanently delinquent or closed at the time of posting.</li><li>Benefits will also not be posted on retail credit card accounts that are flagged for working capital usage.</li><li>HDFC Bank Cardholders are not bound in any way to participate in this offer. Any participation is voluntary, and the offer is being made purely on a best effort basis.</li><li>Nothing herein amounts to a commitment by HDFC Bank to conduct further, similar, or other offers.</li><li>This offer is not applicable on virtual cards, Consumer Durable, VPA, Fleet, R&amp;R Commercial, Purchase cards, Intermiles, Paytm, Equitas, Swiggy, Flipkart Wholesale, Pine Labs, Emirates, Harley, IBIBO, and IRCTC Cards.</li><li>This offer is non-cashable, not extendable, and non-negotiable.</li><li>Purchases eligible for Instant Discount/Cashback on HDFC Bank Credit Card will not qualify for Reward Points. The same will be reversed within 120 days.</li><li>If a card member has more than 1 (one) HDFC Bank Credit/Debit Card, spends on the cards cannot be clubbed by the card member to qualify for the said offer.</li><li>The above offer is by way of a special offer co-funded by the Bank &amp; Merchant for select HDFC Bank Credit/Debit Cardholders only, and nothing contained herein shall prejudice or affect the terms and conditions of the card member agreement. The terms of the above schemes shall be in addition to and not in derogation of the terms contained in the card member agreement.</li><li>All disputes, if any, arising out of or in connection with or because of the above offers or otherwise relating hereto shall be subject to the exclusive jurisdiction of the competent courts/tribunals in Mumbai only, irrespective of whether courts/tribunals in other areas have concurrent or similar jurisdiction.</li><li>Any query regarding the program will be entertained till 60 days from the posting date. After said date, the Bank will not entertain any correspondence or communication regarding this Program from the cardholder.</li><li>Any Tax, service charge, or other charges levied with regards to the Promotional Offer may be borne by the Card Holder/winner.</li></ol></div>',
    },
    // {
    //   title: 'No Cost EMI',
    //   description: '6-Month No-Cost EMI on ₹50,000+ Cart Value!',
    // },
  ];

  const filteredOffers = offers.filter((offer) => {
    if (offer.description && offer.description.includes('No-Cost EMI')) {
      return productPrice >= 15000;
    }
    return true;
  });

  const handleModalOpen = (description: any, type: string) => {
    setModal({ open: true, description: description, type: type });
  };
  const handleModalClose = () => {
    setModal({ open: false, description: '', type: 't&c' });
  };
  return (
    <>
      <div className={styles['offer-section']}>
        <span className={styles['title-head']}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.7969 7.6079L6.82985 12.3138C6.7113 12.4118 6.67178 12.6079 6.79033 12.7255C6.84961 12.804 6.92864 12.8432 7.02743 12.8432C7.08671 12.8432 7.16574 12.8236 7.20526 12.7844L13.1723 8.07849C13.2909 7.98045 13.3304 7.78438 13.2118 7.66673C13.1131 7.52947 12.9352 7.50987 12.7969 7.6079Z"
              fill="#333333"
              stroke="#333333"
              strokeWidth="0.2"
            ></path>
            <path
              d="M8.42838 9.70599C8.50741 9.70599 8.58645 9.70599 8.66548 9.68638C9.47558 9.56874 10.0486 8.80405 9.91026 7.98054C9.85099 7.58839 9.63365 7.23545 9.31751 7.00016C9.00137 6.76487 8.6062 6.66684 8.21103 6.72566C7.81587 6.78448 7.46021 7.00016 7.22311 7.31388C6.98601 7.6276 6.88722 8.01975 6.94649 8.4119C7.06504 9.17659 7.71707 9.70599 8.42838 9.70599ZM8.29007 7.33349C8.32959 7.33349 8.38886 7.31388 8.42838 7.31388C8.86306 7.31388 9.25823 7.6276 9.31751 8.07857C9.39654 8.56876 9.06065 9.01973 8.56669 9.09816C8.07273 9.17659 7.61828 8.84326 7.53925 8.35308C7.46021 7.86289 7.81586 7.41192 8.29007 7.33349Z"
              fill="#333333"
              stroke="#333333"
              strokeWidth="0.2"
            ></path>
            <path
              d="M11.5895 10.6862C10.7597 10.6862 10.0879 11.3529 10.0879 12.1764C10.0879 13 10.7597 13.6666 11.5895 13.6666C12.4194 13.6666 13.0912 13 13.0912 12.1764C13.0714 11.3529 12.3996 10.6862 11.5895 10.6862ZM11.5895 13.0588C11.0956 13.0588 10.6806 12.647 10.6806 12.1568C10.6806 11.6666 11.0956 11.2549 11.5895 11.2549C12.0835 11.2549 12.4984 11.6666 12.4984 12.1568C12.4787 12.6666 12.0835 13.0588 11.5895 13.0588Z"
              fill="#333333"
              stroke="#333333"
              strokeWidth="0.2"
            ></path>
            <path
              d="M18.9802 10C18.9802 9.98039 19 9.94118 19 9.92157C19 9.07843 18.1109 8.64706 17.3403 8.27451C16.787 8 16.1943 7.70588 16.0362 7.35294C15.8782 6.98039 16.0955 6.37255 16.3128 5.80392C16.6092 5 16.9056 4.17647 16.3524 3.62745C15.7991 3.07843 15.0088 3.27451 14.2184 3.45098C13.6652 3.56863 13.0922 3.70588 12.7168 3.54902C12.3414 3.39216 12.0252 2.90196 11.7289 2.43137C11.2942 1.76471 10.82 1 9.99012 1C9.16026 1 8.68606 1.76471 8.27113 2.45098C7.97475 2.94118 7.67838 3.43137 7.30296 3.58824C6.92755 3.7451 6.3348 3.60784 5.78156 3.47059C4.99122 3.27451 4.18112 3.07843 3.64764 3.60784C3.0944 4.15686 3.37102 4.98039 3.62788 5.78431C3.82547 6.37255 4.00329 6.96078 3.84523 7.35294C3.68716 7.72549 3.13392 8 2.60044 8.27451C1.84962 8.66667 1 9.09804 1 9.92157C1 9.94118 1 9.98039 1.01976 10C1.01976 10.0196 1 10.0588 1 10.0784C1 10.902 1.84962 11.3529 2.60044 11.7255C3.13392 12 3.68716 12.2745 3.84523 12.6471C4.00329 13.0196 3.80571 13.6275 3.62788 14.2157C3.37102 15.0196 3.0944 15.8431 3.64764 16.3922C4.20088 16.9412 5.01098 16.7255 5.78156 16.5294C6.3348 16.3922 6.92755 16.2549 7.30296 16.4118C7.67838 16.5686 7.97475 17.0588 8.27113 17.549C8.68606 18.2353 9.16026 19 9.99012 19C10.82 19 11.3139 18.2353 11.7289 17.5686C12.0252 17.098 12.3414 16.6078 12.7168 16.451C13.112 16.2941 13.6652 16.4118 14.2184 16.549C14.989 16.7255 15.7991 16.9216 16.3524 16.3726C16.9056 15.8235 16.6092 15 16.3128 14.1961C16.0955 13.6078 15.8782 13.0196 16.0362 12.6471C16.1943 12.2745 16.7673 12 17.3403 11.7255C18.1109 11.3333 19 10.902 19 10.0784C19 10.0392 18.9802 10.0196 18.9802 10ZM17.0637 11.1961C16.4116 11.5294 15.7201 11.8627 15.483 12.4314C15.2261 13.0196 15.5027 13.7255 15.7398 14.4118C15.9769 15.0588 16.2141 15.6863 15.9177 15.9608C15.6015 16.2745 14.989 16.1373 14.337 15.9804C13.685 15.8235 13.0329 15.6863 12.4599 15.9216C11.9067 16.1569 11.551 16.7059 11.2151 17.2549C10.8397 17.8431 10.4841 18.4118 9.97036 18.4118C9.4764 18.4118 9.12075 17.8431 8.74533 17.2353C8.40944 16.6667 8.05379 16.098 7.50055 15.8627C6.92755 15.6274 6.25576 15.7843 5.60373 15.9608C4.9517 16.1176 4.33919 16.2745 4.02305 15.9804C3.72667 15.6863 3.92426 15.0588 4.1416 14.4118C4.35895 13.7255 4.59605 13.0196 4.33919 12.451C4.10209 11.8824 3.45006 11.549 2.81778 11.2353C2.16575 10.902 1.55324 10.5882 1.55324 10.098C1.55324 10.0784 1.55324 10.0392 1.53348 10.0196C1.53348 10 1.55324 9.96078 1.55324 9.94118C1.55324 9.47059 2.16575 9.15686 2.81778 8.80392C3.45006 8.4902 4.10209 8.15686 4.33919 7.58823C4.57629 7 4.35895 6.29412 4.1416 5.62745C3.92426 4.96078 3.72667 4.33333 4.02305 4.05882C4.33919 3.7451 4.9517 3.90196 5.60373 4.07843C6.25576 4.23529 6.92755 4.41176 7.50055 4.17647C8.05379 3.94118 8.40944 3.37255 8.74533 2.80392C9.12075 2.19608 9.45664 1.62745 9.97036 1.62745C10.4841 1.62745 10.8397 2.19608 11.2151 2.78431C11.5708 3.33333 11.9265 3.88235 12.4599 4.11765C13.0329 4.35294 13.685 4.19608 14.337 4.05882C14.989 3.90196 15.6015 3.76471 15.9177 4.07843C16.2141 4.35294 15.9769 4.98039 15.7398 5.62745C15.483 6.31373 15.2261 7.01961 15.483 7.60784C15.7201 8.17647 16.4116 8.5098 17.0637 8.84314C17.7552 9.17647 18.3875 9.5098 18.3875 9.98039C18.3875 10 18.3875 10.0392 18.4072 10.0588C18.4072 10.0784 18.3875 10.1176 18.3875 10.1373C18.4072 10.5294 17.7552 10.8627 17.0637 11.1961Z"
              fill="#333333"
              stroke="#333333"
              strokeWidth="0.2"
            ></path>
          </svg>
          Special offers
        </span>
        <ul className={styles['offerBox']}>
          {filteredOffers.map((offer, index) => (
            <li key={index} className={styles['offerlist']}>
              <b>{offer.title}</b>
              {offer.discount ? (
                <>
                  {' '}
                  - {offer.discount}{' '}
                  <span
                    className={styles.terms}
                    onClick={() => handleModalOpen(offer.description, 't&c')}
                  >
                    T&C
                  </span>
                </>
              ) : (
                <>
                  {' '}
                  - {offer.description}{' '}
                  <span
                    className={styles.terms}
                    onClick={() => handleModalOpen(offer.description, 'emi')}
                  >
                    More
                  </span>
                </>
              )}
            </li>
          ))}
        </ul>
        <span className={`${styles['title-head']} ${styles['sale-head']}`}>
          <Link href="/offline-furniture-store">
            {flatoff !== 0 && (
              <>
                <WsStaticImage
                  src={'/images/product-detail/sale-and-icon.svg'}
                  alt="modal-close-img"
                  width={16}
                  height={16}
                />

                <CountdownHoc text="Sale Ends On" />
              </>
            )}
          </Link>
        </span>
      </div>
      {modal.type == 't&c' ? (
        <WsSidebar
          title="Terms & Conditions"
          isOpen={modal.open}
          onClose={handleModalClose}
          mainSideBarClass={[`filter-mobile-sidebar`, 'emi-payment-modal']}
        >
          {parseHtml(modal.description)}
        </WsSidebar>
      ) : (
        <WsSidebar
          mainSideBarClass={[`filter-mobile-sidebar`, 'emi-payment-modal']}
          title={'Easy EMI Payment Options'}
          isOpen={modal.open}
          onClose={handleModalClose}
        >
          <EmiCalculatorMobile
            price={product.special_price - product.flat_off || 0}
          />
        </WsSidebar>
      )}
    </>
  );
};

export default SpecialOffers;
