import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import dynamic from 'next/dynamic';
const WalletMobile = dynamic(
  () => import('@/components/profile/wallet/mobile')
);
const MobileProfileLeft = dynamic(
  () => import('@/components/profile/left/mobile')
);
const WishListMobile = dynamic(
  () => import('@/components/profile/wish-list/mobile')
);
const AccountMainMobile = dynamic(
  () => import('@/components/profile/order/mobile')
);
const AccountEditMobile = dynamic(
  () => import('@/components/profile/account-edit/mobile')
);
const AddressBookMobile = dynamic(
  () => import('@/components/profile/address-book/mobile')
);

interface Props {}

const AccountMobile: React.FC<Props> = () => {
  const router = useRouter();
  const pageType: any = router.query?.type ?? '';
  const [type, setType] = useState<string>('');
  const handleshow = (val: string = '') => {
    setType(val);
    if (pageType && val === '') router.replace('/account');
    else if (val !== '') router.replace(`/account?type=${val}`);
  };

  useEffect(() => {
    setType(pageType);
  }, [pageType]);

  return (
    <div className="row-ws">
      <div
        className="col4 col-ws"
        style={{ display: !type ? 'block' : 'none' }}
      >
        <MobileProfileLeft handleshow={handleshow} />
      </div>
      <div className="col8 col-ws" style={{ display: type ? 'block' : 'none' }}>
        {type === 'account' && (
          <AccountEditMobile handleshow={() => handleshow('')} />
        )}
        {type === 'order' && (
          <AccountMainMobile handleshow={() => handleshow('')} />
        )}
        {type === 'address' && (
          <AddressBookMobile handleshow={() => handleshow('')} />
        )}
        {type === 'wishlist' && (
          <WishListMobile handleshow={() => handleshow('')} />
        )}
        {type === 'wallet' && (
          <WalletMobile handleshow={() => handleshow('')} />
        )}
      </div>
    </div>
  );
};
export default AccountMobile;
