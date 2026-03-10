import React, { useState } from 'react';
import Style from './style.module.scss';
const Marketplace = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const handleTabClick = (e: any, index: number) => {
    e.preventDefault();
    setSelectedTab(index);
  };
  return (
    <>
      {/* Desktop */}
      <section className={Style['marketplace-section']}>
        <div className="container-1100">
          <div className={Style['heading']}>
            <h2 className={Style['common-text']}>
              Marketplace
              <strong> Policy</strong>
            </h2>
            <p>
              Review our Marketplace Policy to better understand the operations.
            </p>
            <i className={Style['sellon-icons-heading']}></i>
          </div>

          <div className={Style['tabs']}>
            <ul className={Style['tabs-links']}>
              {['DIRECT SHIPMENT', 'NON-DIRECT SHIPMENT'].map((val, index) => (
                <li
                  className={index == selectedTab ? Style['active'] : ''}
                  key={index}
                >
                  <a onClick={(e) => handleTabClick(e, index)}>{val}</a>
                </li>
              ))}
              {/* <li className={Style['active']}>
                <a>DIRECT SHIPMENT</Link>
              </li>
              <li className={Style['']}>
                <a>NON-DIRECT SHIPMENT</Link>
              </li> */}
            </ul>
            <div className={Style['tab-content']} data-mcs-theme="dark">
              {selectedTab == 0 ? (
                <article className={`${Style['tab']} ${Style['active']}`}>
                  <p>
                    For the purpose of this Marketplace Policy (hereinafter
                    referred to as this "Policy"), wherever the context so
                    requires, "you" and "your" shall relate to any natural or
                    legal person who has agreed to become a merchant / seller on
                    the woodenstreet.com (the "Website"). The word "Customer"
                    shall mean a buyer who places an order on the Website, and
                    the terms
                    <small className="text-red">
                      "WOODENSTREET" "we", "us"
                    </small>{' '}
                    and "<small className="text-red">our</small>" shall mean
                    <small className="text-red">
                      THE WOODENSTREET FURNITURES PVT. LTD,
                    </small>
                    a company incorporated under Companies Act, 1956 with
                    registered office at 102, Luhadia Tower, Ashok Marg, C
                    Scheme, Jaipur - 302001.
                  </p>
                  <p>
                    We, at WOODENSTREET, give customer satisfaction the highest
                    priority, and expect our merchants to support us in
                    delighting our users and customers. As a merchant, whilst
                    selling on the Website, you are expected to deliver prompt
                    and efficient service to ensure that the customer's
                    experience of shopping on the Website is a delightful one.
                    In addition to the terms and conditions detailed in
                    our&nbsp;
                    <small className="text-blue">
                      E-Commerce Services Agreement,
                    </small>
                    we have the following expectations from you:
                  </p>
                  <span className="heading">
                    1.Order Fulfilment and Timely Shipments
                  </span>
                  <ol>
                    <li>
                      You are expected to process orders received from the
                      customers through the Website in a timely manner and
                      provide the same to the customers within the stipulated
                      timelines (as agreed at the time of your registration as a
                      merchant on the Website, and as displayed on your login
                      page ("
                      <small>Merchant Dashboard</small>"), failing which the
                      order shall be cancelled for non-fulfillment.
                    </li>
                    <li>
                      Providing a hassle-free shopping experience to the
                      Customer is of utmost priority, and we would like to
                      reiterate that adherence to pre-agreed timelines for
                      shipping of products is of essence to our relationship
                      with you. If the products are not delivered to the
                      customer within the stipulated timelines, the order may be
                      cancelled and we may be required to process a refund of
                      the amount paid by the Customer for the same.
                    </li>
                    <li>
                      In spite of cancellation of an order due to
                      non-fulfillment of the same, or delay in shipment of the
                      product on your part, we shall be entitled to charge our
                      fee to you in respect of such cancelled order, in
                      consideration for the services provided by us to
                      facilitate such order, and such fee may, at our sole
                      discretion, be adjusted against subsequent remittances, or
                      independently claimed from you.
                    </li>
                    <li>
                      Any failure to adhere to the timelines for fulfillment of
                      an order or timely shipment of the product ordered by the
                      customer will be considered to be non-performance of your
                      obligations, and repeated non-performance may lead to
                      temporary or permanent suspension of your selling
                      privileges on the Website.
                    </li>
                    <li>
                      In addition to the above, you shall be liable to indemnify
                      us and the other Indemnified Parties (as defined in the
                      E-Commerce Services Agreement) in accordance with
                      the&nbsp;
                      <small className="text-blue">
                        E-Commerce Services Agreement,
                      </small>
                      for any cancellation due to non-fulfillment, or
                      non-fulfillment of an order.
                    </li>
                  </ol>
                  <span className="heading">2.Merchant Remittances</span>
                  <ol>
                    <li>
                      Payments for orders that have been fulfilled shall be
                      remitted to your account, post receipt of funds through
                      the payment gateways, as per applicable laws and within
                      the T+3 timeline prescribed by the Reserve Bank of India
                      (wherein “T” shall mean the date on which the product is
                      successfully delivered to the Customer).
                    </li>
                    <li>
                      Remittances are usually processed twice a week, i.e., on
                      Monday and Thursday of every week. In the event a Monday
                      or Thursday is a bank holiday or any public holiday, the
                      remittances shall be processed on the next working day.
                    </li>
                    <li>
                      All remittances shall be processed after applying /
                      off-setting all adjustments due from your account. If you
                      have any queries with respect to the amounts being
                      remitted to your account, please contact our Payments
                      Team.
                    </li>
                  </ol>
                  <span className="heading">
                    3.Know Your Customer ("KYC") mandate
                  </span>
                  <ol>
                    <li>
                      You will be required to complete the KYC procedure for
                      verification of your identity and of the bank account you
                      provided to us for receiving remittances as outlined
                      above, as required by the bank and as per our internal
                      requirements. Failure to comply with this requirement will
                      result in remittances being frozen, until the required
                      documents are submitted and validated by us.
                    </li>
                    <li className="red">
                      You may provide any of the following documents for the KYC
                      procedure:
                    </li>
                    <li>
                      <span className="title">KYC</span>
                      <div className="customer-detail">
                        <ul>
                          <li>GST number</li>
                          <li>PAN Card;</li>
                          <li>
                            Cancelled cheque with the name of the Company
                            printed on it;
                          </li>
                          <li>Declaration (in case of sole proprietorship).</li>
                        </ul>
                      </div>
                    </li>
                    <li>
                      <span>3.</span>The documents submitted by you should
                      correspond to, and should validate the details provided by
                      you on the Merchant Dashboard.
                    </li>
                  </ol>
                  <span className="heading">
                    4.Item Quality, Customer Complaints, and Refunds
                  </span>
                  <ol>
                    <li>
                      In addition to the covenants and warranties provided by
                      you under the E-Commerce Services Agreement, you should
                      ensure that the items being sold to customers are of high
                      quality and in good working condition, and are not
                      Unsuitable Products. For the purpose of this policy, the
                      term “Unsuitable Product” means a product (a) that is
                      defective, damaged, or lacking required label(s), (b) that
                      does not conform to the standards and the quality control
                      checklist shared by us, or (c) that we determine to be
                      unsuitable and unfit to be sold on the Website.
                    </li>
                    <li>
                      As per applicable laws, post sales, delivery of goods to
                      the customers and customers satisfaction will be your
                      (seller) responsibility. In the event a customer reaches
                      out to our Customer’s Support Team and informs us that an
                      item has not been received, then our Customer Support Team
                      may require you to furnish the proof of delivery ("PoD")
                      within 5 (five) days of such intimation. As agreed at the
                      time of your registration on the Website, and as per
                      applicable laws, our customers Support Team may assist you
                      with ensuring customer satisfaction and resolving
                      complaints received from Customers, with respect to
                      products sold by you on the Website.
                    </li>
                    <li>
                      On failing to receive the POD from you within a reasonable
                      time, we will be compelled to record the order as not
                      having been fulfilled, and you will receive a notification
                      on the Merchant Dashboard intimating you of such record.
                      In such an event, the customers will be entitled to a
                      refund of the amount paid by him/her for the relevant
                      product. You hereby agree to cooperate with us in order to
                      resolve, to the customer's satisfaction, all cases of
                      items that may have been shipped but not received.
                    </li>
                    <li>
                      You agree to accept all products that are sold by you on
                      the Website and shipped, that may not have been delivered
                      successfully to the customer, and are returned to you by
                      your delivery partners. In such an event, the Customer
                      will be entitled to a refund of the amount paid by him/her
                      for the relevant product.
                    </li>
                    <li>
                      Repeated complaints from customers with regard to the same
                      product or type of product may result in discontinuation
                      of the listing of that particular product or type of
                      product from the Website, and disciplinary action against
                      you, including temporary or permanent suspension of your
                      selling privileges on the Website.
                    </li>
                    <li className="text-red">
                      If the customer initiates a refund, you will be expected
                      to arrange to have the relevant product picked up from the
                      customer’s premises. We do not guarantee the return of
                      such products, and further disclaim all responsibilities
                      and liabilities for any product that has not been returned
                      by the customer. However, this shall not prevent you from
                      independently pursuing a return claim against the
                      customer.
                    </li>
                    <li>
                      In the event the customers are provided with refunds for
                      products purchased from you, we shall, at our sole
                      discretion, be entitled to set off the amounts payable to
                      us (including our commission/remittance charge) against
                      subsequent remittances to you, or independently claim the
                      same from you.
                    </li>
                    <li>
                      As per applicable laws, you will be solely responsible for
                      any warranties or guarantees for the products being sold
                      by you on the Website.
                    </li>
                  </ol>
                  <span className="heading">Merchant Returns and Debit</span>
                  <ol>
                    <li>
                      In the event of cancellations by the Customer prior to the
                      product being delivered to customer:
                    </li>
                    <li>
                      <div className="info-detail">
                        <table
                          style={{
                            width: '100%',
                            borderCollapse: 'collapse',
                            border: '1px solid #ddd',
                          }}
                        >
                          <thead>
                            <tr>
                              <th
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              ></th>
                              <th
                                colSpan={2}
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                RECOVERY OF PRODUCT CANCELLED
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                REASON OF REFUND
                              </td>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                WOODENSTREET
                              </td>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                REMITTANCE FEES
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                OUT OF STOCK
                              </td>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                YES
                              </td>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                NO
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                MISSED TIMELINE
                              </td>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                YES
                              </td>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                NO
                              </td>
                            </tr>
                          </tbody>
                        </table>{' '}
                      </div>
                    </li>
                    <li>
                      In the event of cancellations by the Customer post the
                      product having been delivered:
                    </li>
                    <li>
                      <div className="info-detail">
                        <table
                          style={{
                            width: '100%',
                            borderCollapse: 'collapse',
                            border: '1px solid #ddd',
                          }}
                        >
                          <tbody>
                            <tr>
                              <th
                                rowSpan={2}
                                style={{
                                  textAlign: 'left',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                REASON OF REFUND
                              </th>
                              <td
                                colSpan={2}
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                RECOVERY OF PRODUCT CANCELLED
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                WOODENSTREET
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                REMITTANCE FEES
                              </td>
                            </tr>
                            <tr>
                              <th
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                DEFECTIVE PRODUCTS
                              </th>
                              <td
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                yes
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                {/* Empty cell, so no need for &nbsp; */}
                              </td>
                            </tr>
                            <tr>
                              <th
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                INCORRECT PRODUCTS
                              </th>
                              <td
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                YES
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                YES
                              </td>
                            </tr>
                            <tr>
                              <th
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                INCOMPLETE PRODUCTS
                              </th>
                              <td
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                YES
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                YES
                              </td>
                            </tr>
                            <tr>
                              <th
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                DAMAGED PRODUCTS
                              </th>
                              <td
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                YES
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                YES
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </li>
                    <li className="text-red">
                      All cancelled products will be required to be picked up
                      from the customer’s premises within 7 (seven) days of
                      notification of the cancellation on the Merchant
                      Dashboard.
                    </li>
                  </ol>
                  <span className="heading">Terms of Packaging</span>
                  <ol>
                    <li className="text-red">
                      We may provide packaging materials containing logos,
                      words, trademarks, and other intellectual property owned
                      by us, to you, so that the order items can be packaged and
                      shipped to the customer in a consistent manner.
                    </li>
                    <li>
                      Nothing contained in this policy or in any other agreement
                      entered by you with us shall deem to grant any rights to
                      you, in any intellectual property owned by us. You hereby
                      agree to use the packaging material that may be provided
                      by us (if any), in order to pack and ship the items
                      ordered by a customer through our Website. It is hereby
                      clarified that you shall not use the WOODENSTREET
                      packaging material on any products that are not being sold
                      on the Website.
                    </li>
                    <li>
                      All terms relating to intellectual property, as detailed
                      in our E-Commerce Services Agreement, shall apply to you
                      as if reproduced herein.
                    </li>
                    <li>
                      In the event your Direct Shipment privilege is revoked, or
                      terminated, you shall return all remaining, unused
                      packaging material to us, or destroy all remaining stock
                      of packaging material, to the satisfaction of
                      WOODENSTREET.
                    </li>
                  </ol>
                </article>
              ) : (
                <article className={`${Style['tab']} ${Style['']}`}>
                  <p>
                    In this Marketplace Policy (the "Policy"), "you" and "your"
                    refer to any individual or entity that has agreed to become
                    a merchant/seller on woodenstreet.com (the "Website").
                    "Customer" denotes a buyer placing an order on the Website,
                    while "WOODENSTREET", "we", "us", and "our" refer to THE
                    WOODENSTREET FURNITURES PVT. LTD, a company incorporated
                    under the Companies Act, 1956, with a registered office at
                    102, Luhadia Tower, Ashok Marg, C Scheme, Jaipur - 302001.
                  </p>
                  <p>
                    At WOODENSTREET, we prioritize customer satisfaction and
                    expect our merchants to contribute to a pleasant user
                    experience. As a merchant on woodenstreet.com, you are
                    required to provide prompt and efficient service. Alongside
                    the terms in our E-Commerce Services Agreement, we expect
                    the following:
                  </p>

                  <span className="heading">
                    1. Order Fulfilment and Timely Shipments
                  </span>
                  <ol>
                    <li>
                      Process orders from Customers promptly and within the
                      agreed timelines as shown on your Merchant Dashboard.
                      Failure to do so may result in order cancellation.
                    </li>
                    <li>
                      You are responsible for product delivery and customer
                      satisfaction. Our Customer Support Team can assist with
                      complaints, and you are categorized as a “Non-Direct
                      Shipment” merchant, which means we can help with
                      logistics, warehousing, and fulfilment.
                    </li>
                    <li>
                      Ensure adherence to shipping timelines. Failure to deliver
                      products on time may lead to order cancellation and
                      potential refunds.
                    </li>
                    <li>
                      You bear all costs related to shipping to our hubs,
                      including freight, transit insurance, duties, and taxes.
                    </li>
                    <li>
                      Even if an order is canceled due to non-fulfillment, we
                      may charge a fee for our services, which could be adjusted
                      against future payments or claimed separately.
                    </li>
                    <li>
                      Repeated failures to meet shipping deadlines may result in
                      temporary or permanent suspension of your selling
                      privileges.
                    </li>
                    <li>
                      You must indemnify us and other Indemnified Parties as
                      defined in the E-Commerce Services Agreement for any
                      cancellations or non-fulfillment issues.
                    </li>
                  </ol>

                  <span className="heading">2. Merchant Remittance</span>
                  <ol>
                    <li className="text-red">
                      Payments for fulfilled orders will be remitted to your
                      account after receiving funds through payment gateways, in
                      accordance with applicable laws and within the T+3
                      timeline prescribed by the Reserve Bank of India ("T" is
                      the date of successful delivery).
                    </li>
                    <li>
                      Remittances are processed twice a week (Monday and
                      Thursday). If these days are holidays, processing will
                      occur on the next working day.
                    </li>
                    <li>
                      Remittances will be processed after all account
                      adjustments. For queries regarding remittance amounts,
                      contact our Payments Team.
                    </li>
                    <li>
                      If our logistics team reports a product was not received
                      by the Customer, we will ensure it is returned to you and
                      coordinate with your team.
                    </li>
                  </ol>

                  <span className="heading">
                    3. Know Your Customer ("KYC") Mandate
                  </span>
                  <ol>
                    <li>
                      Complete the KYC procedure to verify your identity and
                      bank account details. Failure to comply will freeze
                      remittances until required documents are submitted and
                      validated.
                    </li>
                    <li className="red-text">
                      Acceptable KYC documents include:
                    </li>
                    <li>
                      <ul>
                        <li>GST</li>
                        <li>PAN Card</li>
                        <li>Cancelled cheque with the company name printed</li>
                        <li>Declaration (for sole proprietorships)</li>
                      </ul>
                    </li>
                    <li>
                      Submitted documents must match the details on the Merchant
                      Dashboard.
                    </li>
                  </ol>

                  <span className="heading">
                    4. Item Quality, Customer Complaints, and Refunds
                  </span>
                  <ol>
                    <li>
                      Ensure that products are of high quality and meet our
                      standards. "Unsuitable Products" include defective,
                      damaged, or improperly labeled items.
                    </li>
                    <li>
                      Repeated customer complaints may result in product listing
                      removal or disciplinary actions, including suspension of
                      selling privileges.
                    </li>
                    <li>
                      Accept returns of products not delivered or canceled
                      before shipment.
                    </li>
                    <li className="text-red">
                      If a customer initiates a refund, we may arrange for the
                      product's return, but we do not guarantee return of the
                      product. You may pursue a return claim independently.
                    </li>
                    <li>
                      Refunds to customers may lead to adjustments or claims
                      against future remittances or direct claims from you.
                    </li>
                    <li>
                      You are responsible for any warranties or guarantees
                      related to the products sold.
                    </li>
                  </ol>

                  <span className="heading">5. Merchant Returns and Debit</span>
                  <ol>
                    <li>
                      For products not accepted by our hubs, you will be
                      responsible for:
                      <div className="info-detail">
                        <table
                          style={{
                            width: '100%',
                            borderCollapse: 'collapse',
                            border: '1px solid #ddd',
                          }}
                        >
                          <tbody>
                            <tr>
                              <td
                                rowSpan={2}
                                style={{
                                  textAlign: 'left',
                                  verticalAlign: 'middle',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Reason for Refund
                              </td>
                              <td
                                colSpan={4}
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Recovery of Product Cancellation
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Shipping Fees
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Marketing Fees
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Platform Fees
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Service Tax
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Quality Check Fail
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                No
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes*
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Damaged Product Received
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                No
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes*
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Incorrect Product Received
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                No
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes*
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Out of Stock
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                No
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes*
                              </td>
                            </tr>
                            <tr>
                              <td
                                style={{
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Other Reasons
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes
                              </td>
                              <td
                                style={{
                                  textAlign: 'center',
                                  border: '1px solid #ddd',
                                  padding: '8px',
                                }}
                              >
                                Yes*
                              </td>
                            </tr>
                          </tbody>
                        </table>
                        <p>
                          * Service Tax is applicable only on platform fees, as
                          per the GST regulations in force.
                        </p>
                      </div>
                    </li>
                  </ol>

                  <span className="heading">6. Miscellaneous</span>
                  <ol>
                    <li>
                      Adhere to all legal requirements regarding the sale of
                      products on our platform.
                    </li>
                    <li>
                      Comply with all applicable laws, regulations, and
                      guidelines related to consumer protection, including the
                      Consumer Protection Act, 2019.
                    </li>
                    <li>
                      Abide by any additional guidelines or updates provided by
                      us.
                    </li>
                    <li>
                      We reserve the right to amend this Policy at any time. The
                      updated Policy will be effective upon posting on the
                      Website.
                    </li>
                    <li>
                      If any provision of this Policy is found to be invalid or
                      unenforceable, the remaining provisions will continue to
                      apply.
                    </li>
                  </ol>

                  <p>
                    For any questions or clarifications regarding this Policy,
                    please contact us at support@woodenstreet.com.
                  </p>
                </article>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile */}

      <section className={Style['marketplace-section-mobile']}>
        <div className="container-fluid">
          <div className={Style['heading']}>
            <h2 className={Style['common-text']}>Marketplace Policy</h2>
            <p>
              Review our Marketplace Policy to better understand the operations.
            </p>
            <i className={Style['sellon-icons-heading']}></i>
          </div>

          <div className={Style['tabs']}>
            <ul className={Style['tab-links']}>
              {['DIRECT SHIPMENT', 'NON-DIRECT SHIPMENT'].map((val, index) => (
                <li
                  className={index == selectedTab ? Style['active'] : ''}
                  key={index}
                >
                  <a onClick={(e) => handleTabClick(e, index)}>{val}</a>
                </li>
              ))}
            </ul>
            <div className={Style['tab-content']}>
              <article
                className={`${Style['tab']} ${selectedTab == 0 ? Style['active'] : Style['']}`}
                id="direcship"
              >
                <p>
                  For the purpose of this Marketplace Policy (hereinafter
                  referred to as this "Policy"), wherever the context so
                  requires, "you" and "your" shall relate to any natural or
                  legal person who has agreed to become a merchant / seller on
                  the woodenstreet.com (the "Website"). The word "Customer"
                  shall mean a buyer who places an order on the Website, and the
                  terms
                  <small className={Style['text-red']}>
                    "WOODENSTREET" "we", "us"
                  </small>{' '}
                  and
                  <small className={Style['text-red']}>"our"</small> shall mean
                  <small className={Style['text-red']}>
                    THE WOODENSTREET FURNITURES PVT. LTD,
                  </small>
                  a company incorporated under Companies Act, 1956 with
                  registered office at 102, Luhadia Tower, Ashok Marg, C Scheme,
                  Jaipur - 302001.
                </p>
                <p>
                  We, at WOODENSTREET, give customer satisfaction the highest
                  priority, and expect our merchants to support us in delighting
                  our users and customers. As a merchant, whilst selling on the
                  Website, you are expected to deliver prompt and efficient
                  service to ensure that the customer's experience of shopping
                  on the Website is a delightful one. In addition to the terms
                  and conditions detailed in our&nbsp;
                  <small className={Style['text-blue']}>
                    E-Commerce Services Agreement,
                  </small>
                  we have the following expectations from you:
                </p>
                <span className={Style['heading']}>
                  1. Order Fulfilment and Timely Shipments
                </span>
                <ol>
                  <li>
                    You are expected to process orders received from the
                    customers through the Website in a timely manner and provide
                    the same to the customers within the stipulated timelines
                    (as agreed at the time of your registration as a merchant on
                    the Website, and as displayed on your login page ("
                    <small>Merchant Dashboard</small>"), failing which the order
                    shall be cancelled for non-fulfillment.
                  </li>
                  <li>
                    Providing a hassle-free shopping experience to the Customer
                    is of utmost priority, and we would like to reiterate that
                    adherence to pre-agreed timelines for shipping of products
                    is of essence to our relationship with you. If the products
                    are not delivered to the customer within the stipulated
                    timelines, the order may be cancelled and we may be required
                    to process a refund of the amount paid by the Customer for
                    the same.
                  </li>
                  <li>
                    In spite of cancellation of an order due to non-fulfillment
                    of the same, or delay in shipment of the product on your
                    part, we shall be entitled to charge our fee to you in
                    respect of such cancelled order, in consideration for the
                    services provided by us to facilitate such order, and such
                    fee may, at our sole discretion, be adjusted against
                    subsequent remittances, or independently claimed from you.
                  </li>
                  <li>
                    Any failure to adhere to the timelines for fulfillment of an
                    order or timely shipment of the product ordered by the
                    customer will be considered to be non-performance of your
                    obligations, and repeated non-performance may lead to
                    temporary or permanent suspension of your selling privileges
                    on the Website.
                  </li>
                  <li>
                    In addition to the above, you shall be liable to indemnify
                    us and the other Indemnified Parties (as defined in the
                    E-Commerce Services Agreement) in accordance with the&nbsp;
                    <small className={Style['text-blue']}>
                      E-Commerce Services Agreement,
                    </small>
                    for any cancellation due to non-fulfillment, or
                    non-fulfillment of an order.
                  </li>
                </ol>
                <span className={Style['heading']}>
                  2. Merchant Remittances
                </span>
                <ol>
                  <li>
                    Payments for orders that have been fulfilled shall be
                    remitted to your account, post receipt of funds through the
                    payment gateways, as per applicable laws and within the T+3
                    timeline prescribed by the Reserve Bank of India (wherein
                    “T” shall mean the date on which the product is successfully
                    delivered to the Customer).
                  </li>
                  <li>
                    Remittances are usually processed twice a week, i.e., on
                    Monday and Thursday of every week. In the event a Monday or
                    Thursday is a bank holiday or any public holiday, the
                    remittances shall be processed on the next working day.
                  </li>
                  <li>
                    All remittances shall be processed after applying /
                    off-setting all adjustments due from your account. If you
                    have any queries with respect to the amounts being remitted
                    to your account, please contact our Payments Team.
                  </li>
                </ol>
                <span className={Style['heading']}>
                  3. Know Your Customer ("KYC") mandate
                </span>
                <ol>
                  <li>
                    You will be required to complete the KYC procedure for
                    verification of your identity and of the bank account you
                    provided to us for receiving remittances as outlined above,
                    as required by the bank and as per our internal
                    requirements. Failure to comply with this requirement will
                    result in remittances being frozen, until the required
                    documents are submitted and validated by us.
                  </li>
                  <li className={Style['red']}>
                    You may provide any of the following documents for the KYC
                    procedure:
                  </li>
                  <li>
                    <span className={Style['title']}>KYC</span>
                    <div className={Style['customer_detail']}>
                      <ul>
                        <li>GST number</li>
                        <li>PAN Card;</li>
                        <li>
                          Cancelled cheque with the name of the Company printed
                          on it;
                        </li>
                        <li>Declaration (in case of sole proprietorship).</li>
                      </ul>
                    </div>
                  </li>
                  <li>
                    The documents submitted by you should correspond to, and
                    should validate the details provided by you on the Merchant
                    Dashboard.
                  </li>
                </ol>
                <span className={Style['heading']}>
                  4. Item Quality, Customer Complaints, and Refunds
                </span>
                <ol>
                  <li>
                    In addition to the covenants and warranties provided by you
                    under the E-Commerce Services Agreement, you should ensure
                    that the items being sold to customers are of high quality
                    and in good working condition, and are not Unsuitable
                    Products. For the purpose of this policy, the term
                    “Unsuitable Product” means a product (a) that is defective,
                    damaged, or lacking required label(s), (b) that does not
                    conform to the standards and the quality control checklist
                    shared by us, or (c) that we determine to be unsuitable and
                    unfit to be sold on the Website.
                  </li>
                  <li>
                    As per applicable laws, post sales, delivery of goods to the
                    customers and customers satisfaction will be your (seller)
                    responsibility. In the event a customer reaches out to our
                    Customer’s Support Team and informs us that an item has not
                    been received, then our Customer Support Team may require
                    you to furnish the proof of delivery ("PoD") within 5 (five)
                    days of such intimation. As agreed at the time of your
                    registration on the Website, and as per applicable laws, our
                    customers Support Team may assist you with ensuring customer
                    satisfaction and resolving complaints received from
                    Customers, with respect to products sold by you on the
                    Website.
                  </li>
                  <li>
                    On failing to receive the POD from you within a reasonable
                    time, we will be compelled to record the order as not having
                    been fulfilled, and you will receive a notification on the
                    Merchant Dashboard intimating you of such record. In such an
                    event, the customers will be entitled to a refund of the
                    amount paid by him/her for the relevant product. You hereby
                    agree to cooperate with us in order to resolve, to the
                    customer's satisfaction, all cases of items that may have
                    been shipped but not received.
                  </li>
                  <li>
                    You agree to accept all products that are sold by you on the
                    Website and shipped, that may not have been delivered
                    successfully to the customer, and are returned to you by
                    your delivery partners. In such an event, the Customer will
                    be entitled to a refund of the amount paid by him/her for
                    the relevant product.
                  </li>
                  <li>
                    Repeated complaints from customers with regard to the same
                    product or type of product may result in discontinuation of
                    the listing of that particular product or type of product
                    from the Website, and disciplinary action against you,
                    including temporary or permanent suspension of your selling
                    privileges on the Website.
                  </li>
                  <li className={Style['text-red']}>
                    If the customer initiates a refund, you will be expected to
                    arrange to have the relevant product picked up from the
                    customer’s premises. We do not guarantee the return of such
                    products, and further disclaim all responsibilities and
                    liabilities for any product that has not been returned by
                    the customer. However, this shall not prevent you from
                    independently pursuing a return claim against the customer.
                  </li>
                  <li>
                    In the event the customers are provided with refunds for
                    products purchased from you, we shall, at our sole
                    discretion, be entitled to set off the amounts payable to us
                    (including our commission/remittance charge) against
                    subsequent remittances to you, or independently claim the
                    same from you.
                  </li>
                  <li>
                    As per applicable laws, you will be solely responsible for
                    any warranties or guarantees for the products being sold by
                    you on the Website.
                  </li>
                </ol>
                <span className={Style['heading']}>
                  Merchant Returns and Debit
                </span>
                <ol>
                  <li>
                    In the event of cancellations by the Customer prior to the
                    product being delivered to customer:
                  </li>
                  <li>
                    <div className={Style['info_detail']}>
                      <table>
                        <thead>
                          <tr>
                            <th></th>
                            <th colSpan={2}>RECOVERY OF PRODUCT CANCELLED</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>REASON OF REFUND</td>
                            <td>WOODENSTREET</td>
                            <td>REMITTANCE FEES</td>
                          </tr>
                          <tr>
                            <td>OUT OF STOCK</td>
                            <td>YES</td>
                            <td>NO</td>
                          </tr>
                          <tr>
                            <td>MISSED TIMELINE</td>
                            <td>YES</td>
                            <td>NO</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </li>
                  <li>
                    In the event of cancellations by the Customer post the
                    product having been delivered:
                  </li>
                  <li>
                    <div className={Style['info_detail']}>
                      <table>
                        <tbody>
                          <tr>
                            <th rowSpan={2} align="left">
                              REASON OF REFUND
                            </th>
                            <td colSpan={2} align="center">
                              RECOVERY OF PRODUCT CANCELLED
                            </td>
                          </tr>
                          <tr>
                            <td align="center" valign="middle">
                              WOODENSTREET
                            </td>
                            <td align="center" valign="middle">
                              REMITTANCE FEES
                            </td>
                          </tr>
                          <tr>
                            <th align="center">DEFECTIVE PRODUCTS</th>
                            <td align="center" valign="middle">
                              YES
                            </td>
                            <td align="center" valign="middle">
                              &nbsp;
                            </td>
                          </tr>
                          <tr>
                            <th align="center">INCORRECT PRODUCTS</th>
                            <td align="center" valign="middle">
                              YES
                            </td>
                            <td align="center" valign="middle">
                              YES
                            </td>
                          </tr>
                          <tr>
                            <th align="center">INCOMPLETE PRODUCTS</th>
                            <td align="center" valign="middle">
                              YES
                            </td>
                            <td align="center" valign="middle">
                              YES
                            </td>
                          </tr>
                          <tr>
                            <th align="center">DAMAGED PRODUCTS</th>
                            <td align="center" valign="middle">
                              YES
                            </td>
                            <td align="center" valign="middle">
                              YES
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </li>
                  <li className={Style['text-red']}>
                    All cancelled products will be required to be picked up from
                    the customer’s premises within 7 (seven) days of
                    notification of the cancellation on the Merchant Dashboard.
                  </li>
                </ol>
                <span className={Style['heading']}>Terms of Packaging</span>
                <ol>
                  <li className={Style['text-red']}>
                    We may provide packaging materials containing logos, words,
                    trademarks, and other intellectual property owned by us, to
                    you, so that the order items can be packaged and shipped to
                    the customer in a consistent manner.
                  </li>
                  <li>
                    Nothing contained in this policy or in any other agreement
                    entered by you with us shall deem to grant any rights to
                    you, in any intellectual property owned by us. You hereby
                    agree to use the packaging material that may be provided by
                    us (if any), in order to pack and ship the items ordered by
                    a customer through our Website. It is hereby clarified that
                    you shall not use the WOODENSTREET packaging material on any
                    products that are not being sold on the Website.
                  </li>
                  <li>
                    All terms relating to intellectual property, as detailed in
                    our E-Commerce Services Agreement, shall apply to you as if
                    reproduced herein.
                  </li>
                  <li>
                    In the event your Direct Shipment privilege is revoked, or
                    terminated, you shall return all remaining, unused packaging
                    material to us, or destroy all remaining stock of packaging
                    material, to the satisfaction of WOODENSTREET.
                  </li>
                </ol>
              </article>

              <article
                className={`${Style['tab']} ${selectedTab == 1 ? Style['active'] : Style['']}`}
                id="non-direcship"
              >
                <p>
                  In this Marketplace Policy (the "Policy"), "you" and "your"
                  refer to any individual or entity that has agreed to become a
                  merchant/seller on woodenstreet.com (the "Website").
                  "Customer" denotes a buyer placing an order on the Website,
                  while "WOODENSTREET", "we", "us", and "our" refer to THE
                  WOODENSTREET FURNITURES PVT. LTD, a company incorporated under
                  the Companies Act, 1956, with a registered office at 102,
                  Luhadia Tower, Ashok Marg, C Scheme, Jaipur - 302001.
                </p>
                <p>
                  At WOODENSTREET, we prioritize customer satisfaction and
                  expect our merchants to contribute to a pleasant user
                  experience. As a merchant on woodenstreet.com, you are
                  required to provide prompt and efficient service. Alongside
                  the terms in our E-Commerce Services Agreement, we expect the
                  following:
                </p>

                <span className="heading">
                  1. Order Fulfilment and Timely Shipments
                </span>
                <ol>
                  <li>
                    Process orders from Customers promptly and within the agreed
                    timelines as shown on your Merchant Dashboard. Failure to do
                    so may result in order cancellation.
                  </li>
                  <li>
                    You are responsible for product delivery and customer
                    satisfaction. Our Customer Support Team can assist with
                    complaints, and you are categorized as a “Non-Direct
                    Shipment” merchant, which means we can help with logistics,
                    warehousing, and fulfilment.
                  </li>
                  <li>
                    Ensure adherence to shipping timelines. Failure to deliver
                    products on time may lead to order cancellation and
                    potential refunds.
                  </li>
                  <li>
                    You bear all costs related to shipping to our hubs,
                    including freight, transit insurance, duties, and taxes.
                  </li>
                  <li>
                    Even if an order is canceled due to non-fulfillment, we may
                    charge a fee for our services, which could be adjusted
                    against future payments or claimed separately.
                  </li>
                  <li>
                    Repeated failures to meet shipping deadlines may result in
                    temporary or permanent suspension of your selling
                    privileges.
                  </li>
                  <li>
                    You must indemnify us and other Indemnified Parties as
                    defined in the E-Commerce Services Agreement for any
                    cancellations or non-fulfillment issues.
                  </li>
                </ol>

                <span className="heading">2. Merchant Remittance</span>
                <ol>
                  <li className="text-red">
                    Payments for fulfilled orders will be remitted to your
                    account after receiving funds through payment gateways, in
                    accordance with applicable laws and within the T+3 timeline
                    prescribed by the Reserve Bank of India ("T" is the date of
                    successful delivery).
                  </li>
                  <li>
                    Remittances are processed twice a week (Monday and
                    Thursday). If these days are holidays, processing will occur
                    on the next working day.
                  </li>
                  <li>
                    Remittances will be processed after all account adjustments.
                    For queries regarding remittance amounts, contact our
                    Payments Team.
                  </li>
                  <li>
                    If our logistics team reports a product was not received by
                    the Customer, we will ensure it is returned to you and
                    coordinate with your team.
                  </li>
                </ol>

                <span className="heading">
                  3. Know Your Customer ("KYC") Mandate
                </span>
                <ol>
                  <li>
                    Complete the KYC procedure to verify your identity and bank
                    account details. Failure to comply will freeze remittances
                    until required documents are submitted and validated.
                  </li>
                  <li className="red-text">
                    Acceptable KYC documents include:
                  </li>
                  <li>
                    <ul>
                      <li>GST</li>
                      <li>PAN Card</li>
                      <li>Cancelled cheque with the company name printed</li>
                      <li>Declaration (for sole proprietorships)</li>
                    </ul>
                  </li>
                  <li>
                    Submitted documents must match the details on the Merchant
                    Dashboard.
                  </li>
                </ol>

                <span className="heading">
                  4. Item Quality, Customer Complaints, and Refunds
                </span>
                <ol>
                  <li>
                    Ensure that products are of high quality and meet our
                    standards. "Unsuitable Products" include defective, damaged,
                    or improperly labeled items.
                  </li>
                  <li>
                    Repeated customer complaints may result in product listing
                    removal or disciplinary actions, including suspension of
                    selling privileges.
                  </li>
                  <li>
                    Accept returns of products not delivered or canceled before
                    shipment.
                  </li>
                  <li className="text-red">
                    If a customer initiates a refund, we may arrange for the
                    product's return, but we do not guarantee return of the
                    product. You may pursue a return claim independently.
                  </li>
                  <li>
                    Refunds to customers may lead to adjustments or claims
                    against future remittances or direct claims from you.
                  </li>
                  <li>
                    You are responsible for any warranties or guarantees related
                    to the products sold.
                  </li>
                </ol>

                <span className="heading">5. Merchant Returns and Debit</span>
                <ol>
                  <li>
                    For products not accepted by our hubs, you will be
                    responsible for:
                    <div className="info-detail">
                      <table
                        style={{
                          width: '100%',
                          borderCollapse: 'collapse',
                          border: '1px solid #ddd',
                        }}
                      >
                        <tbody>
                          <tr>
                            <td
                              rowSpan={2}
                              style={{
                                textAlign: 'left',
                                verticalAlign: 'middle',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Reason for Refund
                            </td>
                            <td
                              colSpan={4}
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Recovery of Product Cancellation
                            </td>
                          </tr>
                          <tr>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Shipping Fees
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Marketing Fees
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Platform Fees
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Service Tax
                            </td>
                          </tr>
                          <tr>
                            <td
                              style={{
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Quality Check Fail
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              No
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes*
                            </td>
                          </tr>
                          <tr>
                            <td
                              style={{
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Damaged Product Received
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              No
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes*
                            </td>
                          </tr>
                          <tr>
                            <td
                              style={{
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Incorrect Product Received
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              No
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes*
                            </td>
                          </tr>
                          <tr>
                            <td
                              style={{
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Out of Stock
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              No
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes*
                            </td>
                          </tr>
                          <tr>
                            <td
                              style={{
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Other Reasons
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes
                            </td>
                            <td
                              style={{
                                textAlign: 'center',
                                border: '1px solid #ddd',
                                padding: '8px',
                              }}
                            >
                              Yes*
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <p>
                        * Service Tax is applicable only on platform fees, as
                        per the GST regulations in force.
                      </p>
                    </div>
                  </li>
                </ol>

                <span className="heading">6. Miscellaneous</span>
                <ol>
                  <li>
                    Adhere to all legal requirements regarding the sale of
                    products on our platform.
                  </li>
                  <li>
                    Comply with all applicable laws, regulations, and guidelines
                    related to consumer protection, including the Consumer
                    Protection Act, 2019.
                  </li>
                  <li>
                    Abide by any additional guidelines or updates provided by
                    us.
                  </li>
                  <li>
                    We reserve the right to amend this Policy at any time. The
                    updated Policy will be effective upon posting on the
                    Website.
                  </li>
                  <li>
                    If any provision of this Policy is found to be invalid or
                    unenforceable, the remaining provisions will continue to
                    apply.
                  </li>
                </ol>

                <p>
                  For any questions or clarifications regarding this Policy,
                  please contact us at support@woodenstreet.com.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Marketplace;
