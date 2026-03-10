import { getRequestedSettings } from '@/store/features/commonSlice';
import { getSettingByKeyValue, parseHtml } from '@/utils/common';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import styles from './style.module.scss';
const WsModal = dynamic(() => import('@/components/common/WsModal'));

interface SpecialOffersProps {
  handleViewMore?: any;
  productPrice: number;
}

const SpecialOffers: React.FC<SpecialOffersProps> = ({
  handleViewMore,
  productPrice,
}) => {
  const [modal, setModal] = useState({ open: false, description: '' });

  const requestedSettings = useSelector(getRequestedSettings);
  const coupon_code = getSettingByKeyValue(
    requestedSettings,
    'config_applycoupon'
  );
  console.log('coupon_code', coupon_code);

  const offers = [
    {
      title: 'Summer Sale',
      discount: `Apply Coupon SUMMER25 & Get Upto 20% Off (price inclusive of discount)`,
      termsAndConditions: 'T&C',
      description:
        '<div class="terms-slide"><p class="head">Terms &amp; Conditions</p><style>.terms-slide{max-height: 500px;overflow-y: scroll;}</style><ol><li>This offer is valid until the stocks last.</li><li>The final price mentioned is inclusive of the offer.</li><li>Offer is applicable on the selected products. In the event the user returns any/all products in the order placed during the offer period, and not maintaining the minimum purchase value, as required to avail the Offer, he/she shall not be eligible for the Offer. And, the amount availed as a discount under the offer shall stand deducted from any refund(s) processed for the returned product(s).</li></ol></div>',
    },
    {
      title: 'Store Discount',
      discount:
        'Upto ₹25,000* Instant discount on orders placed at your nearest experience stores',
      termsAndConditions: 'store',
      description: `<div class="terms-slide"><p class="head">Terms &amp; Conditions</p><style>.terms-slide{max-height: 500px;overflow-y: scroll;}.paytable{margin-top: 10px;}.paytable td,.paytable th{padding: 5px;}</style><ol><li>This offer is valid until the stocks last.</li><li>Get instant discounts on orders placed at the experience stores. <table border="1" class="paytable" style="border-collapse: collapse;"><thead><tr><th>Order Value</th><th>Instant Discount</th></tr></thead><tbody>
    <tr>
      <td>₹ 10K - ₹ 75K</td>
      <td>2%</td>
    </tr>
    <tr>
      <td>₹ 75K - ₹ 1 Lac</td>
      <td>3%</td>
    </tr>
    <tr>
      <td>₹ 1 Lac - ₹ 2 Lac</td>
      <td>4%</td>
    </tr>
    <tr>
      <td>₹ 2 Lac - ₹ 4 Lac</td>
      <td>5%</td>
    </tr>
    <tr>
      <td>₹ 4 Lac - ₹ 6 Lac</td>
      <td>6%</td>
    </tr>
    <tr>
      <td>₹ 6 Lac - ₹ 8 Lac</td>
      <td>7%</td>
    </tr>
    <tr>
      <td>₹ 8 Lac - ₹ 10 Lac</td>
      <td>8%</td>
    </tr>
    <tr>
      <td>₹ 10 Lac and above</td>
      <td>10%</td>
    </tr>
  </tbody></table></li><li>Offer is applicable on the selected products. In the event the user returns any/all products in the order placed during the offer period, and not maintaining the minimum purchase value, as required to avail the Offer, he/she shall not be eligible for the Offer. And, the amount availed as a discount under the offer shall stand deducted from any refund(s) processed for the returned product(s).</li><li>Store discounts cannot be clubbed with any other discounts.</li></ol></div>`,
    },

    {
      title: 'No Cost EMI',
      description: '3-Month No-Cost EMI on ₹25,000+ Cart Value!',
    },
  ];
  const filteredOffers = offers.filter((offer) => {
    if (offer.description && offer.description.includes('No-Cost EMI')) {
      return productPrice >= 15000;
    }
    return true;
  });

  const handleModalOpen = (description: any) => {
    setModal({ open: true, description: description });
  };
  const handleModalClose = () => {
    setModal({ open: false, description: '' });
  };
  return (
    <>
      <div className={styles['offer-section']}>
        <span className={styles['title-head']}>Special offers</span>
        <ul>
          {filteredOffers.map((offer, index) => (
            <li key={index} className={styles['offerlist']}>
              <b>{offer.title}</b>
              {offer.discount ? (
                <>
                  {' '}
                  - {offer.discount}{' '}
                  <span
                    className={styles.terms}
                    onClick={() => handleModalOpen(offer.description)}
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
                    onClick={() => handleViewMore()}
                  >
                    More
                  </span>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
      <WsModal
        isOpen={modal.open}
        onClose={handleModalClose}
        size="x-large"
        mainClass={'tc-modal'}
      >
        {parseHtml(modal.description)}
      </WsModal>
    </>
  );
};

export default SpecialOffers;
