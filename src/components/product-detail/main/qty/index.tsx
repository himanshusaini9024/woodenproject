import formatCurrency, { hapticfeedback } from '@/utils/common';
import React, { useEffect, useState } from 'react';

type QuantityPageProps = {
  product: any;
  onQuantityChange: (quantity: number) => void;
  maxQuantity?: number;
};

const Qty: React.FC<QuantityPageProps> = ({
  product,
  onQuantityChange,
  maxQuantity = 10,
}) => {
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    setQuantity(1)
    onQuantityChange(1);
  }, [product.product_id])

  const handleIncrement = () => {
    setQuantity((prevQuantity) => {
      const newQuantity = prevQuantity + 1;
      if (newQuantity <= maxQuantity) {
        onQuantityChange(newQuantity);
        hapticfeedback();
        return newQuantity;
      }
      return prevQuantity;
    });
  };

  const handleDecrement = () => {
    setQuantity((prevQuantity) => {
      const newQuantity = prevQuantity > 1 ? prevQuantity - 1 : 1;
      onQuantityChange(newQuantity);
      if (newQuantity !== prevQuantity) hapticfeedback();
      return newQuantity;
    });
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value, 10);
    if (!isNaN(value) && value > 0 && value <= maxQuantity) {
      setQuantity(value);
      onQuantityChange(value);
    }
  };

  return (
    <div className="p-4 md:px-6 lg:px-0 flex items-center">
      <div className="flex items-center">
        <span className="text-secondarytext text-font14 md:text-font15 font-pangramregular mr-4">
          Qty:
        </span>
        <div className="mr-1 flex items-center overflow-hidden border text-base text-secondary600 border-secondary400" id="QtyInput">
          <span
            className="!border-r !border-secondary400 px-4 py-2 text-center cursor-pointer select-none disabled:bg-[#ddd] disabled:cursor-not-allowed"
            onClick={handleDecrement}
          >
            -
          </span>
          <input
            className=" text-center max-w-12 cursor-text !bg-white !border-none"
            type="text"
            value={quantity}
            onChange={handleChange}
            readOnly
            aria-labelledby="QtyInput"
          />
          <span
            className="!border-l !border-secondary400 px-4 py-2 text-center cursor-pointer select-none disabled:bg-[#ddd] disabled:cursor-not-allowed"
            onClick={handleIncrement}
            disabled={quantity >= maxQuantity}
          >
            +
          </span>
        </div>
      </div>
      <span
        id="totPrice"
        className="text-secondarytext ml-4 text-font13 md:text-font14 leading-4 font-pangramregular"
      >
        {formatCurrency(
          Number(product.special_price - (product.flat_off || 0)) * quantity
        )}{' '}
        (incl. of all taxes)
      </span>
    </div>
  );
};

export default Qty;
