import dynamic from 'next/dynamic';
import DetailsSidebar from './DetailsSidebar';
import Faqs from "./Faqs";

const MerchantDetail = dynamic(() => import('./MerchantDetail'));
interface MoreDetailsProps {
  product: any;
  completeProductDetails: any;
}

const MoreDetails: React.FC<MoreDetailsProps> = ({ product, completeProductDetails }) => {
  const info = completeProductDetails?.contentInfo;
  if (!info) {
    return null;
  }
  return (
    <>
      {product.description && (
        <DetailsSidebar title="Overview" description={product.description} />
      )}

      <MerchantDetail product={product} data={completeProductDetails?.manufacturerInfo} />


      {info.caring_instructions && (
        <DetailsSidebar
          title="Care & Instructions"
          description={info.caring_instructions}
        />
      )}

      {info.delivery_installation && (
        <DetailsSidebar
          title="Delivery & Installation"
          description={info.delivery_installation}
          diyGuideUrl={product.ean}
          material_code={product.material_code}
        />
      )}

      {info.warranty && (
        <DetailsSidebar title=" Warranty" description={info.warranty} />
      )}

      {info.t_and_c && (
        <DetailsSidebar
          title=" Terms And Conditions"
          description={info.t_and_c}
        />
      )}
      {info.faq && <Faqs data={info} />}

      {info.disclaimer && (
        <DetailsSidebar title="Disclaimer" description={info.disclaimer} />
      )}

    </>
  );
};

export default MoreDetails;
