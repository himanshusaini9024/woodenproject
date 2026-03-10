import React from 'react'
import SaleAndBankOffers from "./sale-bank-offers"
import WhyChooseWs from "./why-choose-ws"

export default function Usps({ items }: any) {
  return (

    <div className="container-fluid flex flex-col md:flex-row justify-between items-stretch gap-3 md:gap-2 md:rounded-md bg-gray-100 !px-[10px] !py-3.5 md:!px-7 md:!py-5">
      <SaleAndBankOffers offers={items.banks} />
      <WhyChooseWs usps={items.usps} />
    </div>

  )
}


