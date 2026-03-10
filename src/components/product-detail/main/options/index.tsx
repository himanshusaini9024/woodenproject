import ProductOptionsList from '@/components/product-detail/main/options/ProductOptionsList'
interface OptionsProps {
  product: any;
}
const Options: React.FC<OptionsProps> = ({
  product,
}) => {
  const renderProductOptions = (
    options: any[],
    level: number,
    isIcon: boolean,
    isLevel4?: boolean,
    isMattress?: boolean,
  ) => {
    if (!options || options.length === 0) return null;
    const hasValidOption = options.some(
      (opt) => opt.label && opt.product && opt.product.length > 0
    );
    if (!hasValidOption) return null;
    return (
      <ProductOptionsList
        productOptions={options}
        productList={product.productList}
        level={level}
        isIcon={isIcon}
        productId={product?.product_id}
        productImage={product?.image}
        isLevel4={isLevel4}
        isMattress={isMattress}
      />
    );
  };
  const isLevel4 = Array.isArray(product?.productOption?.level4) &&
    product?.productOption?.level4.some((item: any) => item?.label?.trim());
  const isMattress = product?.primary_category == "Mattress";
  return (
    <div className="md:pt-6 mb-3 bg-white shadow md:shadow-none lg:space-y-5 border-t border-secondary300 md:border-t-0">
      {renderProductOptions(product?.productOption?.level4, 4, true, false, false)}
      {renderProductOptions(product?.productOption?.level1, 1, true, isLevel4, false)}
      {renderProductOptions(product?.productOption?.level2, 2, false, false, false)}
      {renderProductOptions(product?.productOption?.level3, 3, false, false, isMattress)}
    </div>
  );
};
export default Options;