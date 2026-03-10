import dynamic from 'next/dynamic';
import MerchantDetail from '@/components/product-detail/main/more-details/MerchantDetail';
const CareInstruction = dynamic(() => import('./CareInstruction'));
const DeliveryInstallation = dynamic(() => import('./DeliveryInstallation'));
const Disclaimer = dynamic(() => import('./Disclaimer'));
const Faqs = dynamic(() => import('./Faqs'));
// const Overview = dynamic(() => import('./Overview'));
const Terms = dynamic(() => import('./Terms'));
const Warrenty = dynamic(() => import('./Warrenty'));
import Overview from './Overview';
interface MoreDetailsProps {
  product: any;
  completeProductDetails: any;
}

const MoreDetails: React.FC<MoreDetailsProps> = ({
  product,
  completeProductDetails,
}) => {
  const info = completeProductDetails?.contentInfo;
  if (!info) {
    return null;
  }

  console.log('product.description', product);
  return (
    <>
       <Overview description={product.description} />

      <MerchantDetail
        product={product}
        data={completeProductDetails?.manufacturerInfo}
      />

      {info?.caring_instructions && <CareInstruction data={info} />}

      {info?.delivery_installation && (
        <DeliveryInstallation
          data={info}
          diyGuideUrl={product?.ean}
          material_code={product?.material_code}
        />
      )}

      {info?.warranty && <Warrenty data={info} />}

      {info?.t_and_c && <Terms data={info} />}

      {info?.faq && <Faqs data={info} />}

      {info?.disclaimer && <Disclaimer data={info} />}
    </>
  );
};

export default MoreDetails;
