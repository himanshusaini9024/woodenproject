import React from 'react';
import styles from './style.module.scss';
import HocHead from '../HOC/HocHead';

const PrivacyPolicy = () => {
  return (
    <>
      <HocHead />
      <div className={styles.container}>
        <section className={styles.content}>
          <h1>Privacy Policy</h1>
          <p>
            We at woodenstreet.com respect your privacy. Therefore, we set the
            highest standards to protect your personal information. Our privacy
            policy describes the type of information we collect, why we will
            collect it and with whom we will share it. We value the trust you
            have placed in us, please read the document regarding our privacy
            policy.
          </p>
          <p>
            We wrote this policy to help you understand what information we
            collect and how we use and share it. If you have any queries about
            our privacy policy, please contact us at{' '}
            <a href="mailto:care@woodenstreet.com">care@woodenstreet.com</a>
          </p>

          <h3>What type of information do we collect?</h3>
          <ol>
            <li>
              We may collect your contact details, such as your name, email
              address, phone number, postal address and delivery address (if
              different).
            </li>
            <li>
              We may require your banking details such as credit card number,
              cardholder name, expiration date and CVV or other details
              necessary for Internet banking.
            </li>
            <li>
              In order to improve the shopping experience, we may seek order
              details of your previous purchases, including transactions and
              pricing details.
            </li>
            <li>
              We may also collect your demographic information (gender, age,
              income) to conduct optional online surveys to assess our services.
            </li>
            <li>
              We will collect your session and log-in information, which include
              your IP address, operating system, browser type, browser language,
              date and time of request.
            </li>
            <li>
              We will also collect sign-in information for third-party accounts
              shared on our website such as Facebook, Twitter, Pinterest, etc.
            </li>
            <li>
              We shall ask for email communication by any user, for product
              inquiry, order and transaction details, for any complaints and
              disputes, etc.
            </li>
          </ol>

          <h3>How we use or share your information?</h3>
          <p>
            We conduct the business in an ethical manner. Hence, we collect the
            personal information of our users or customers only to cater best
            products and services at woodenstreet.com. We do not sell, trade,
            share or transfer your information to any third parties.
          </p>
          <ol>
            <li>
              Our affiliates and partners that are involved in the buying and
              delivering process shall use your information. In case of a merger
              or acquisitions, other business entities may use your information.
            </li>
            <li>
              An aggregated form of information may be used to understand
              consumer behavior so that we can improve the shopping experience.
              Our business and marketing activities may also use the demographic
              profiles of our users.
            </li>
            <li>
              To tell you about deals, offers, new launches, shipment status,
              informational and promotional content, we will use your contact
              information. There is an opt-out alternative for such services.
            </li>
            <li>
              Our cookie policy is used to customize your experience; we may use
              the information stored in your browser to let you see the recently
              viewed items, your wish list, cart features, etc.
            </li>
            <li>
              To understand consumer behavior, buying preferences and to analyze
              how user interaction is being forwarded, we will use traffic flow
              and session login information.
            </li>
            <li>
              User engagement and time spent by each user on our site accessed
              with the help of your IP address and traffic source information.
              We may use it to measure performance.
            </li>
            <li>
              User information may be required in case of legal disputes,
              regulatory or statutory requirements, fraud, troubleshoot
              problems, collect fees owed, detect or protect against errors,
              prevent abuse of our services, prevent violation of rights of
              third parties, enforce our terms and conditions.
            </li>
          </ol>
          <p>
            We provide an opt-out option to our registered users to unsubscribe
            all the non-essential mails and communication from us and our
            partners.
          </p>
          <p>
            In case you have any question regarding our privacy practices, feel
            free to contact us at{' '}
            <a href="mailto:care@woodenstreet.com">care@woodenstreet.com</a>
          </p>
          <p>
            <strong>Note:</strong> The privacy policy of woodenstreet.com may be
            subject to change at any time to include or exclude clauses. Thus,
            users are requested to visit this page in a timely manner to stay
            aware of the changes. The above privacy policy does not apply to our
            affiliates, partners and any third party associated with us, for
            further interaction kindly review the privacy statement of the
            respective.
          </p>
        </section>
      </div>
    </>
  );
};

export default PrivacyPolicy;
