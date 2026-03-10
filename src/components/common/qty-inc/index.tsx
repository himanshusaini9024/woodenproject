import React, { useEffect, useState } from 'react';
import styles from './style.module.scss';

interface QtyIncProps {
  onQuantityChange: (quantity: number) => void;
  defaultValue?: number;
  min?: number;
  max?: number;
}

const QtyInc: React.FC<QtyIncProps> = ({
  onQuantityChange,
  defaultValue = 0,
  min = 0,
  max = 10,
}) => {
  const [quantity, setQuantity] = useState<number>(
    defaultValue > max ? max : defaultValue
  );

  useEffect(() => {
    setQuantity(defaultValue > max ? max : defaultValue);
  }, [defaultValue]);

  const handleIncrement = () => {
    if (quantity < max) {
      const newQty = quantity + 1;
      setQuantity(newQty);
      onQuantityChange(newQty);
    }
  };

  const handleDecrement = () => {
    if (quantity > min) {
      const newQty = quantity - 1;
      setQuantity(newQty);
      onQuantityChange(newQty);
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value, 10);
    if (!isNaN(value)) {
      let clamped = value;
      if (value < min) clamped = min;
      if (value > max) clamped = max;
      setQuantity(clamped);
      onQuantityChange(clamped);
    }
  };

  return (
    <div className={styles['qty-section']}>
      <span>Qty.</span>
      <div className={styles['qty-box']} id="QtyInputCom">
        <button className={styles['qty-btn']} onClick={handleDecrement}>
          -
        </button>
        <input
          className={styles['qty-input']}
          type="text"
          aria-labelledby="QtyInputCom"
          readOnly
          value={quantity}
          onChange={handleChange}
        />
        <button className={styles['qty-btn']} onClick={handleIncrement}>
          +
        </button>
      </div>
    </div>
  );
};


export default QtyInc;
