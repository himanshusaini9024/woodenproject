import React, { useState } from 'react';
import Link from 'next/link';
import Style from './style.module.scss';
import {
  Accordion,
  AccordionItem as Item,
  AccordionItemProps,
} from '@szhsin/react-accordion';
import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import WsStaticImage from '@/components/common/WsStaticImage';
interface Props {
  handleSell: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ header, ...rest }) => (
  <Item
    {...rest}
    header={header}
    buttonProps={{
      style: {
        width: '100%',
      },
      className: ({ isEnter }) =>
        `${Style.itemBtn} ${isEnter && Style.itemBtnExpanded}`,
    }}
    headingTag={'p' as any}
  />
);

const Faq: React.FC<Props> = ({ handleSell }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const [selectedTab, setSelectedTab] = useState(0);
  const handleToggle = (index: any) => {
    setActiveIndex(index);
  };
  const handleTabClick = (e: any, index: number) => {
    e.preventDefault();
    setSelectedTab(index);
  };
  const FAQJson: any = {
    'On Boarding Registration': {
      class: 'registration',
      img: 'images/sell-on-wooden/boarding.svg',
      questions: [
        {
          question: 'How do I register myself on WOODENSTREET?',
          answer:
            '<span>We’ve kept the merchant registration process hassle-free. All you have to do is click on the online registration form to register yourself as a merchant on WOODENSTREET.COM. No documents are required for registration.</span><span>There are 3 steps to the registration process: </span><span><strong>Step 1:</strong> You must provide your entity details, i.e., the name of the entity, address (registered office address in case of companies), contact number and GST number.</span><span><strong>Step 2:</strong> Select the category that you are interested in. Also, You’ll need to fill the form to register, providing the contact details of the contact person, like the name and email address and mobile number.</span><span><strong>Step 3:</strong> Read the WOODENSTREET Service Agreement, and if you agree with the terms and conditions of the said agreement, click on SUBMIT to register yourself as a merchant.</span><span>After completing the above steps, you will be a registered marketplace merchant on WOODENSTREET.com. All you have to do now is share the list of your key products, which you want to sell through our portal, along with their images, at merchant@woodenstreet.com. Our category managers will evaluate these items for consideration. Accordingly, they will get in touch with you to move things forward and have your items listed on our website as soon as possible.</span><span><strong>For any further queries or assistance, you can write to us at </strong>merchant@woodenstreet.com</span>',
        },
        {
          question:
            'Which documents do I require for registration and KYC procedure?',
          answer:
            '<span>During the time of registration, you don’t have to submit any documents at all. However, in order to start selling through WoodenStreet.com, you need to have the following:</span><span class="point">PAN Card: Personal PAN for business type as proprietorship and personal & business PAN for business type as company.</span><span class="point">GST Number.</span><span class="point">An active bank account and supporting KYC documents (address proof and a cancelled cheque)</span>',
        },
        {
          question: 'Do I need a GST number to sell on Wooden Street?',
          answer:
            '<span>Yes, you need to provide your GST number during registration. However, if you are only selling GST exempted categories, then this may not be required.</span>',
        },
        {
          question: 'What should I do if I don’t have any landline number?',
          answer:
            '<span>If you don’t have a landline number, then please provide your mobile number, beginning with 0.</span>',
        },
      ],
    },
    'Listing Cataloging': {
      class: 'cataloging',
      img: 'images/sell-on-wooden/stacked-papers.svg',
      questions: [
        {
          question: 'Which products can I sell on WOODENSTREET?',
          answer:
            '<span>You can sell items in the following categories on WOODENSTREET:</span><span class="point">Decor</span><span class="point">Lamps & Lights</span><span class="point">Outdoor Furniture</span><span class="point">Kids Products</span><span class="point">curtains</span><span class="point">cushions</span><span class="point">rugs and carpets</span><span class="point">Wooden Swings/Jhulas</span><span class="point">Dining</span><span class="point">Bar</span><span class="point">Storage</span><span class="point">Mirrors</span><span class="point">Mattresses</span>',
        },
        {
          question: 'How do I upload my items on WOODENSTREET?',
          answer:
            '<span>Once you’re become a registered merchant of WOODENSTREET, you’ll need to send an e-mail with a list of your key products, which you want to sell, along with their images, to merchant@woodenstreet.com. Your list of products will then be reviewed by our category managers, after which they will get in touch with you and list your items on the website.</span>',
        },
        {
          question: 'Will I get charged for listing a product?',
          answer:
            '<span>No, listing of a product on WOODENSTREET.COM is absolutely free. We don’t charge anything for listing your catalogue on our website. You only need to pay for the commission for what you sell.</span>',
        },
        {
          question: 'How can I update the stock of my products?',
          answer:
            '<span>We request you to send us an e-mail to merchant@woodenstreet.com. We will share your stock information with the category team and revert back.</span>',
        },
      ],
    },
    'Order Management Shipping': {
      class: 'shipping',
      img: 'images/sell-on-wooden/delivery.svg',
      questions: [
        {
          question: 'How can I get orders from customers?',
          answer:
            '<span>When a customer places an order for your products, our order management system will send you an e-mail on your registered email address with order details, and it will also reflect on your merchant dashboard.</span>',
        },
        {
          question: 'How do I manage the orders?',
          answer:
            '<span>WOODENSTREET offers you a merchant dashboard on the website to operate and manage your orders, using which, you can see all the information related to the orders placed for your products.</span>',
        },
        {
          question: 'How can I ship my products to the customers?',
          answer:
            '<span>Our robust logistic network, with a broad coverage across the Indian sub-continent, helps you to ship your products to the customers. For this, you only have to ship your products to our nearest hub. However, if you can, and would like to, manage the delivery on your own, you can ship your products by yourself to the end customer.</span>',
        },
      ],
    },
    'Payments Pricing Structure': {
      class: 'payement',
      img: 'images/sell-on-wooden/pricing.svg',
      questions: [
        {
          question: 'How will I be charged?',
          answer:
            '<span>A commission fee will be charged on your sale by us. The commission charges will vary across categories.</span>',
        },
        {
          question: 'What is the structure of calculating commission?',
          answer:
            '<span>Our commission consists of four different components. They are as follows:</span><span class="point"><strong>Platform Fee:</strong> A fixed percentage of sale value will be charged. The fee varies with category.</span><span class="point"><strong>Shipping & Handling Fee:</strong> A fixed percentage of sale value will be charged, which varies with category. If you are shipping on your own, a Gateway Fee of 2% will be charged.</span><span class="point"><strong>Marketing Fee:</strong> A fixed percentage of sale value, which varies with category.</span><span class="point"><strong>Tax: </strong>18%, and it is applicable over the above components.</span><p class="sub-heading">Model 1: if WS Ship, WS Charge</p><div class="info-detail"><table style="width: 100%; border-spacing: 0; border-collapse: 0; border: 1px solid #eeecec;"><thead><tr><th>Components</th><th>Percentage</th><th>Value in INR</th></tr></thead><tbody><tr><td>Sale Price by Vendor</td><td></td><td>100</td></tr><tr><td>Handling & Shipping charge</td><td>8% on sales</td><td>8</td></tr><tr><td>Platform Fee</td><td>8% on sales</td><td>8</td></tr><tr><td>Marketing Fee</td><td>10% on sales</td><td>10</td></tr><tr><td>COMMISSION CHARGED</td><td></td><td><b>26</b></td></tr><tr><td>GST (charged on commission)</td><td>18% over Commission Amt.</td><td>4.68</td></tr><tr><td>Total Deductions</td><td></td><td><b>30.68</b></td></tr><tr><td>You Will Get</td><td></td><td>69.32</td></tr></tbody></table></div><p class="sub-heading">Model 2:&nbsp;If Vendor (You) Ship, WS Charge</p><div class="info-detail"><table style="width: 100%; border-spacing: 0; border-collapse: 0; border: 1px solid #eeecec;"><thead><tr><th>Components</th><th>Percentage</th><th>Value in INR</th></tr></thead><tbody><tr><td>Sale Price by Vendor</td><td></td><td>100</td></tr><tr><td>Gateway Charge</td><td>2% on sales</td><td>02</td></tr><tr><td>Platform Fee</td><td>8% on sales</td><td>8</td></tr><tr><td>Marketing Fee</td><td>10% on sales</td><td>10</td></tr><tr><td>COMMISSION CHARGED</td><td></td><td><b>20</b></td></tr><tr><td>GST (charged on commission)</td><td>18% over commission</td><td>3.6</td></tr><tr><td>Total Deductions</td><td></td><td><b>23.6</b></td></tr><tr><td>You Will Get</td><td></td><td>76.4</td></tr></tbody></table></div>',
        },
        {
          question: 'How can I view the commission charges for my products?',
          answer:
            '<span>Through the merchant dashboard, available to you on our website, you can view the commission charges across all the categories.</span>',
        },
        {
          question: 'How & When will I get paid?',
          answer:
            '<span>All remittances will be processed twice a week (i.e., on Monday and Thursday) as per the applicable laws. The payment will be made directly to your bank account through NEFT/Cheque or any other suitable payment mode.</span>',
        },
      ],
    },
  };

  const replaceClassWithClassName = (htmlString: string) => {
    return htmlString.replace(/ class="([^"]*)"/g, (match, classValue) => {
      const styleKey = classValue.trim();
      return ` className=${Style[styleKey] || styleKey}`;
    });
  };

  return (
    <>
      {/* Desktop */}
      <section className={Style['faq-section']}>
        <div className="container-1100">
          <div className={Style['heading']}>
            <h2 className={Style['common-text']}>
              Frequently
              <strong> Asked Questions</strong>
            </h2>
            <p>
              Before you grab your phone, go through our Frequently Asked
              Questions, made to assist you.
            </p>
            <i className={Style['sellon-icons-heading']}></i>
          </div>

          <div className={Style['faqtab']}>
            <ul className={Style['tab-link']}>
              {Object.keys(FAQJson).map((key: any, i: number) => {
                const val = FAQJson[key];
                return (
                  <li
                    className={selectedTab == i ? Style['active'] : ''}
                    key={key}
                  >
                    <Link href="#" onClick={(e) => handleTabClick(e, i)}>
                      <i className={Style[`sellon-icons-${val.class}`]}>
                        <small
                          className={Style[`sellon-icons-${val.class}-h`]}
                        ></small>
                      </i>
                      {key}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className={`${Style['tab-content']} sell-on-faq`}>
              {Object.keys(FAQJson).map((key: any, i: number) => {
                const data = i == selectedTab && FAQJson[key];
                return (
                  <Accordion
                    transition
                    transitionTimeout={250}
                    className={Style['accrodion']}
                    key={`${key}` + i}
                  >
                    {data?.questions?.map((faq: any, index: number) => {
                      return (
                        <div
                          className={`${Style['accrodion-inner']} ${activeIndex == index ? Style['active'] : ''} `}
                          key={key + 'faq' + index}
                        >
                          <AccordionItem
                            header={
                              <div className={Style['accrodion-head']}>
                                <p>{faq.question}</p>
                                <span className={Style['accr-expand']}></span>
                              </div>
                            }
                            initialEntered={index == 0 ? true : false}
                            itemKey={`Item-${index + 1}`}
                            key={index}
                            onClick={() => handleToggle(index)}
                          >
                            <div className={Style['accrodion-content']}>
                              {parseHtml(
                                decodeHTMLEntities(
                                  replaceClassWithClassName(faq.answer)
                                )
                              )}
                            </div>
                          </AccordionItem>
                        </div>
                      );
                    })}
                  </Accordion>
                );
              })}
              <div className={Style['btn-main']}>
                <Link
                  href="/"
                  onClick={handleSell}
                  className={Style['btn-selling']}
                >
                  Start Selling
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile */}
      <section className={Style['faq-section-mobile']}>
        <div className="container-fluid">
          <div className={Style['heading']}>
            <h2 className={Style['common-text']}>
              Frequently
              <strong> Asked Questions</strong>
            </h2>
            <p>
              Before you grab your phone, go through our Frequently Asked
              Questions, made to assist you.
            </p>
            <i className={Style['sellon-icons-heading']}></i>
          </div>

          <div className={Style['tabs']}>
            <ul className={Style['tabs-links']}>
              {Object.keys(FAQJson).map((key: any, i: number) => {
                const val = FAQJson[key];
                return (
                  <li
                    className={selectedTab == i ? Style['active'] : ''}
                    key={key}
                  >
                    <a onClick={(e) => handleTabClick(e, i)}>
                      <WsStaticImage
                        src={val.img}
                        alt="Serving Millions"
                        width={40}
                        height={40}
                      />
                      {key}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className={Style['tab-content']}>
              {/* registration for active class = active */}
              {Object.keys(FAQJson).map((key: any, i: number) => {
                const data = FAQJson[key];
                return (
                  <div
                    className={`${Style['tab']} ${selectedTab == i ? Style['active'] : ''}`}
                    id="registration"
                    key={'registration' + i}
                  >
                    {data.questions.map((faq: any, index: number) => {
                      return (
                        <section
                          className={`${Style['acc_active']} ${Style['accordion_in']}`}
                          key={index}
                        >
                          <span className={Style['acc_head']}>
                            {faq.question}
                          </span>
                          <div
                            className={`${Style['acc_content']} ${Style['mcustom_scrollbar']}`}
                            data-mcs-theme="dark"
                          >
                            {parseHtml(
                              decodeHTMLEntities(
                                replaceClassWithClassName(faq.answer)
                              )
                            )}
                          </div>
                        </section>
                      );
                    })}
                  </div>
                );
              })}
              <div className={`${Style['tab']}`} id="registration">
                <section
                  className={`${Style['acc_active']} ${Style['accordion_in']}`}
                >
                  <span className={Style['acc_head']}>
                    How do I register myself on WOODENSTREET?
                  </span>
                  <div
                    className={`${Style['acc_content']} ${Style['mcustom_scrollbar']}`}
                    data-mcs-theme="dark"
                  >
                    <span>
                      We’ve kept the merchant registration process hassle-free.
                      All you have to do is click on the online registration
                      form to register yourself as a merchant on
                      WOODENSTREET.COM. No documents are required for
                      registration.
                    </span>
                    <span>There are 3 steps to the registration process: </span>
                    <span>
                      <strong>Step 1:</strong> You must provide your entity
                      details, i.e., the name of the entity, address (registered
                      office address in case of companies), contact number and
                      GST number.
                    </span>
                    <span>
                      <strong>Step 2:</strong> Select the category that you are
                      interested in. Also, You’ll need to fill the form to
                      register, providing the contact details of the contact
                      person, like the name and email address and mobile number.
                    </span>
                    <span>
                      <strong>Step 3:</strong> Read the WOODENSTREET Service
                      Agreement, and if you agree with the terms and conditions
                      of the said agreement, click on SUBMIT to register
                      yourself as a merchant.
                    </span>
                    <span>
                      After completing the above steps, you will be a registered
                      marketplace merchant on WOODENSTREET.com. All you have to
                      do now is share the list of your key products, which you
                      want to sell through our portal, along with their images,
                      at care@woodenstreet.com. Our category managers will
                      evaluate these items for consideration. Accordingly, they
                      will get in touch with you to move things forward and have
                      your items listed on our website as soon as possible.
                    </span>
                    <span>
                      <strong>
                        For any further queries or assistance, you can write to
                        us at{' '}
                      </strong>
                      care@woodenstreet.com
                    </span>
                  </div>
                </section>
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    Which documents do I require for registration and KYC
                    procedure?
                  </span>
                  <div className={Style['acc_content']}>
                    <span>
                      During the time of registration, you don’t have to submit
                      any documents at all. However, in order to start selling
                      through WoodenStreet.com, you need to have the following:
                    </span>
                    <span className={Style['point']}>
                      PAN Card: Personal PAN for business type as proprietorship
                      and personal & business PAN for business type as company.
                    </span>
                    <span className={Style['point']}>GST Number.</span>
                    <span className={Style['point']}>
                      An active bank account and supporting KYC documents
                      (address proof and a cancelled cheque)
                    </span>
                  </div>
                </section>
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    Do I need a GST number to sell on Wooden Street?
                  </span>
                  <div className={Style['acc_content']}>
                    <span>
                      Yes, you need to provide your GST number during
                      registration. However, if you are only selling GST
                      exempted categories, then this may not be required.
                    </span>
                  </div>
                </section>
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    What should I do if I don’t have any landline number?
                  </span>
                  <div className={Style['acc_content']}>
                    <span>
                      If you don’t have a landline number, then please provide
                      your mobile number, beginning with 0.
                    </span>
                  </div>
                </section>
              </div>
              {/* cataloging */}
              <div className={`${Style['tab']}`} id="cataloging">
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    Which products can I sell on WOODENSTREET?
                  </span>
                  <div
                    className={`${Style['acc_content']} ${Style['mcustom_scrollbar']}`}
                    data-mcs-theme="dark"
                  >
                    <span>
                      You can sell items in the following categories on
                      WOODENSTREET:
                    </span>
                    <span className={Style['point']}>Decor</span>
                    <span className={Style['point']}>Lamps & Lights</span>
                    <span className={Style['point']}>Outdoor Furniture</span>
                    <span className={Style['point']}>Kids Products</span>
                    <span className={Style['point']}>Curtains</span>
                    <span className={Style['point']}>Cushions</span>
                    <span className={Style['point']}>Rugs and Carpets</span>
                    <span className={Style['point']}>Wooden Swings/Jhulas</span>
                    <span className={Style['point']}>Dining</span>
                    <span className={Style['point']}>Bar</span>
                    <span className={Style['point']}>Storage</span>
                    <span className={Style['point']}>Mirrors</span>
                    <span className={Style['point']}>Mattresses</span>
                  </div>
                </section>
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    How do I upload my items on WOODENSTREET?
                  </span>
                  <div className={Style['acc_content']}>
                    <span>
                      Once you become a registered merchant of WOODENSTREET,
                      you’ll need to send an e-mail with a list of your key
                      products, which you want to sell, along with their images,
                      to care@woodenstreet.com. Your list of products will then
                      be reviewed by our category managers, after which they
                      will get in touch with you and list your items on the
                      website.
                    </span>
                  </div>
                </section>
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    Will I get charged for listing a product?
                  </span>
                  <div className={Style['acc_content']}>
                    <span>
                      No, listing a product on WOODENSTREET.COM is absolutely
                      free. We don’t charge anything for listing your catalog on
                      our website. You only need to pay for the commission for
                      what you sell.
                    </span>
                  </div>
                </section>
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    How can I update the stock of my products?
                  </span>
                  <div className={Style['acc_content']}>
                    <span>
                      We request you to send us an e-mail to
                      care@woodenstreet.com. We will share your stock
                      information with the category team and revert back.
                    </span>
                  </div>
                </section>
              </div>
              {/* order Management */}
              <div className={`${Style['tab']}`} id="shipping">
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    How can I get orders from customers?
                  </span>
                  <div className={Style['acc_content']}>
                    <span>
                      When a customer places an order for your products, our
                      order management system will send you an e-mail on your
                      registered email address with order details, and it will
                      also reflect on your merchant dashboard.
                    </span>
                  </div>
                </section>
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    How do I manage the orders?
                  </span>
                  <div className={Style['acc_content']}>
                    <span>
                      WOODENSTREET offers you a merchant dashboard on the
                      website to operate and manage your orders, using which,
                      you can see all the information related to the orders
                      placed for your products.
                    </span>
                  </div>
                </section>
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    How can I ship my products to the customers?
                  </span>
                  <div className={Style['acc_content']}>
                    <span>
                      Our robust logistic network, with a broad coverage across
                      the Indian sub-continent, helps you to ship your products
                      to the customers. For this, you only have to ship your
                      products to our nearest hub. However, if you can, and
                      would like to, manage the delivery on your own, you can
                      ship your products by yourself to the end customer.
                    </span>
                  </div>
                </section>
              </div>
              {/* pricing */}
              <div className={`${Style['tab']}`} id="payment">
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    How will I be charged?
                  </span>
                  <div className={Style['acc_content']}>
                    <span>
                      A commission fee will be charged on your sale by us. The
                      commission charges will vary across categories.
                    </span>
                  </div>
                </section>
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    What is the structure of calculating commission?
                  </span>
                  <div
                    className={`${Style['acc_content']} ${Style['mcustom_scrollbar']}`}
                    data-mcs-theme="dark"
                  >
                    <span>
                      Our commission consists of four different components. They
                      are as follows:
                    </span>
                    <span className={Style['point']}>
                      <strong>Platform Fee:</strong> A fixed percentage of sale
                      value will be charged. The fee varies with category.
                    </span>
                    <span className={Style['point']}>
                      <strong>Shipping & Handling Fee:</strong> A fixed
                      percentage of sale value will be charged, which varies
                      with category. If you are shipping on your own, a Gateway
                      Fee of 2% will be charged.
                    </span>
                    <span className={Style['point']}>
                      <strong>Marketing Fee:</strong> A fixed percentage of sale
                      value, which varies with category.
                    </span>
                    <span className={Style['point']}>
                      <strong>Tax:</strong> 18%, and it is applicable over the
                      above components.
                    </span>
                    <p className={Style['sub_heading']}>
                      Model 1: if WS Ship, WS Charge
                    </p>
                    <div className={Style['info_detail']}>
                      <table
                        style={{
                          width: '100%',
                          borderSpacing: 0,
                          borderCollapse: 'collapse',
                          border: '1px solid #eeecec',
                        }}
                      >
                        <thead>
                          <tr>
                            <th>Components</th>
                            <th>Percentage</th>
                            <th>Value in INR</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Sale Price by Vendor</td>
                            <td></td>
                            <td>100</td>
                          </tr>
                          <tr>
                            <td>Handling & Shipping charge</td>
                            <td>8% on sales</td>
                            <td>8</td>
                          </tr>
                          <tr>
                            <td>Platform Fee</td>
                            <td>8% on sales</td>
                            <td>8</td>
                          </tr>
                          <tr>
                            <td>Marketing Fee</td>
                            <td>10% on sales</td>
                            <td>10</td>
                          </tr>
                          <tr>
                            <td>COMMISSION CHARGED</td>
                            <td></td>
                            <td>
                              <b>26</b>
                            </td>
                          </tr>
                          <tr>
                            <td>GST (charged on commission)</td>
                            <td>18% over Commission Amt.</td>
                            <td>4.68</td>
                          </tr>
                          <tr>
                            <td>Total Deductions</td>
                            <td></td>
                            <td>
                              <b>30.68</b>
                            </td>
                          </tr>
                          <tr>
                            <td>You Will Get</td>
                            <td></td>
                            <td>69.32</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className={Style['sub_heading']}>
                      Model 2: If Vendor (You) Ship, WS Charge
                    </p>
                    <div className={Style['info_detail']}>
                      <table
                        style={{
                          width: '100%',
                          borderSpacing: 0,
                          borderCollapse: 'collapse',
                          border: '1px solid #eeecec',
                        }}
                      >
                        <thead>
                          <tr>
                            <th>Components</th>
                            <th>Percentage</th>
                            <th>Value in INR</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Sale Price by Vendor</td>
                            <td></td>
                            <td>100</td>
                          </tr>
                          <tr>
                            <td>Gateway Charge</td>
                            <td>2% on sales</td>
                            <td>2</td>
                          </tr>
                          <tr>
                            <td>Platform Fee</td>
                            <td>8% on sales</td>
                            <td>8</td>
                          </tr>
                          <tr>
                            <td>Marketing Fee</td>
                            <td>10% on sales</td>
                            <td>10</td>
                          </tr>
                          <tr>
                            <td>COMMISSION CHARGED</td>
                            <td></td>
                            <td>
                              <b>20</b>
                            </td>
                          </tr>
                          <tr>
                            <td>GST (charged on commission)</td>
                            <td>18% over commission</td>
                            <td>3.6</td>
                          </tr>
                          <tr>
                            <td>Total Deductions</td>
                            <td></td>
                            <td>
                              <b>23.6</b>
                            </td>
                          </tr>
                          <tr>
                            <td>You Will Get</td>
                            <td></td>
                            <td>76.4</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    How can I view the commission charges for my products?
                  </span>
                  <div className={Style['acc_content']}>
                    <span>
                      Through the merchant dashboard, available to you on our
                      website, you can view the commission charges across all
                      the categories.
                    </span>
                  </div>
                </section>
                <section className={Style['accordion_in']}>
                  <span className={Style['acc_head']}>
                    How & When will I get paid?
                  </span>
                  <div className={Style['acc_content']}>
                    <span>
                      All remittances will be processed twice a week (i.e., on
                      Monday and Thursday) as per the applicable laws. The
                      payment will be made directly to your bank account through
                      NEFT/Cheque or any other suitable payment mode.
                    </span>
                  </div>
                </section>
              </div>
            </div>

            <Link href="/" onClick={handleSell} className={Style['btn']}>
              Start Selling
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Faq;
