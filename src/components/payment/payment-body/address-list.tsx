import { formatAddress } from '@/utils/common';
import React from 'react';

interface AddressListProps {
  selectedAddress: string;
  open?: boolean;
  addressList: any[];
  handleAddressRadioChange: (address: any) => void;
  handleAddressModalOpen: (id: any) => void;
}

const AddressList: React.FC<AddressListProps> = ({
  selectedAddress,
  addressList,
  handleAddressRadioChange,
  handleAddressModalOpen,
}) => {
  const getAddress = (address: any) => {
    return formatAddress([
      address?.address_1,
      address?.address_2,
      address?.address_3,
      address?.pincodeDetails?.city,
      address?.pincodeDetails?.state,
      `Pin ${address?.postcode}`,
    ]);
  };

  return (
    <div id="change_address_div">

      <div className="bg-gray-200/50 md:bg-white py-1 md:py-0">
        <button
          onClick={() => handleAddressModalOpen('')}
          className="w-full bg-white shadow-md my-2 md:my-0 md:shadow-none p-4 md:text-center md:border-2 block md:border-dashed border-primaryBg md:mb-4 text-primaryBg font-robotomedium text-left text-base capitalize"
        >
          + Add a new address
        </button>
      </div>

      <div className="md:max-h-[60vh] overflow-y-auto px-4 md:px-0 space-y-4">
        {addressList?.length > 0 &&
          addressList?.map((address: any, i: number) => (
            <div
              key={i}
              className="flex flex-row items-start justify-between border-b md:border py-4 md:px-4"
            >
              <div className="flex items-start w-full gap-2">
                <label className="filter-label-radio radio-md">
                  <input
                    type="radio"
                    name="address_id"
                    value={address.address_id}
                    id={`addr${address.address_id}`}
                    checked={selectedAddress == address.address_id}
                    onChange={() => {
                      handleAddressRadioChange(address);
                    }}
                    className="PriceRange"
                  />
                  <span className="checkmarkbtn"></span>
                </label>

                <article
                  id={`addr${address.address_id}`}
                  className="text-sm w-full"
                >
                  <span className="block font-pangrammedium text-secondarytext tracking-wide capitalize mb-1">
                    {address.firstname + ' ' + address.lastname}
                  </span>
                  <p className="text-secondary600 font-pangramregular">
                    {getAddress(address)}
                  </p>
                  <p className="font-pangramregular text-secondary600 mt-1">
                    <span className="text-secondarytext">
                      Mobile:{' '}
                    </span>
                    {address.telephone}
                  </p>
                  {address.alternateTelephone && (
                    <p className="text-secondary600">
                      <span className="font-pangramregular text-secondarytext">
                        Mobile:
                      </span>
                      {address.alternateTelephone}
                    </p>
                  )}
                </article>
              </div>

              <button
                onClick={() => handleAddressModalOpen(address)}
                className="text-primaryBg font-pangrammedium text-sm uppercase"
              >
                Edit
              </button>
            </div>
          ))}
      </div>
    </div>
  );
};

export default AddressList;
