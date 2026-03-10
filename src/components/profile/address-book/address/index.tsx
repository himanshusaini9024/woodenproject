import React, { useState } from 'react';
import style from '../style.module.scss';
import dynamic from 'next/dynamic';
const WsConfirm = dynamic(() => import('@/components/common/WsConfirm'));

interface Props {
  type: 'default' | 'home' | 'office';
  address: any;
  editAddress: (val: any) => void;
  deleteAddress: (val: any) => void;
}

const AddressCard: React.FC<Props> = ({
  type = 'home',
  address,
  editAddress,
  deleteAddress,
}) => {
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);

  const handleConfirm = () => {
    setIsConfirmationOpen(false);
    deleteAddress(address.address_id);
  };

  const handleConfirmCancel = () => {
    setIsConfirmationOpen(false);
  };

  const className = type == 'office' ? style.office : style.default;
  return (
    <>
      <div className={style.cardaddress}>
        <div className={style.header}>
          <span className={style.name}>
            {address.firstname + ' ' + address.lastname}
          </span>
          {type === 'default' && (
            <span className={className}>
              {type === 'default' ? 'Default' : 'Office'}
            </span>
          )}
        </div>
        <p className={style.address}>
          {address.address_1},{address.address_2} ,{address.address_3} -{' '}
          {address.postcode}
        </p>
        <div className={style.mobile}>
          <span>Mob.</span> - {address.telephone}
        </div>
        <div className={style.actions}>
          <button
            className={style.editButton}
            onClick={() => editAddress(address)}
          >
            <i className={style.backarrow}></i>
          </button>
          <button
            className={style.deleteButton}
            onClick={() => setIsConfirmationOpen(true)}
          >
            <i className={style.delete}></i>
          </button>
        </div>
      </div>
      <WsConfirm
        title={'Are you sure?'}
        isOpen={isConfirmationOpen}
        confirmText={'Remove'}
        message="You are about to delete this address?"
        onConfirm={handleConfirm}
        onCancel={handleConfirmCancel}
        className={'deleteConfirm'}
        onClose={() => setIsConfirmationOpen(false)}
        confirmIcon="/images/account/delete-confirm.svg"
      />
    </>
  );
};

export default AddressCard;
