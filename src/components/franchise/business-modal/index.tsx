import React from 'react';
import Style from './style.module.scss';

const BusinessModal = () => {
  return (
    <>
      <section className={Style['business-modal-section']}>
        <div className="container-1200">
          <div className={Style['heading']}>
            <h2>Business Model</h2>
          </div>

          <div
            className={`${Style['business-modal-row']} ${Style['business-modal-common']}`}
          >
            <div className="wdRow ">
              <div className="wdCol-lg-7 wdCol-md-6 col-sm-12 col-12">
                <div className={Style['retail-space-req']}>
                  <h3>Retail Space Requirements</h3>
                  <ol>
                    <li>Carpet area of around 1200 Sq. Ft.</li>
                    <li>
                      Preferably located at a High Street or Premium Residential
                      Area
                    </li>
                    <li>Owned property preferred. </li>
                    <li>
                      Rented Property within ₹ 50-80/ Sq. Ft or 75,000 per month
                    </li>
                    <li>
                      Location shortlisted by the partner & approved by Wooden
                      Street
                    </li>
                    <li>Layout designed & executed by Wooden Street</li>
                  </ol>
                </div>
                <div className={Style['initial-investment']}>
                  <h3>Initial Investments</h3>
                  <ol>
                    <li>Franchisee Owned Franchisee Operated Model</li>
                    <li>
                      Total Initial investment between INR 20-25 Lakhs including
                      CAPEX and Fees
                    </li>
                    <li>No Inventory Investment, only Display Stock</li>
                  </ol>
                </div>
              </div>
              <div className="wdCol-lg-5 wdCol-md-6 col-sm-12 col-12">
                <div className={Style['opreting-cost']}>
                  <h3>Operating Cost and Revenues</h3>
                  <ol>
                    <li>Annual Sales Potential of INR 2 Crs</li>
                    <li>Average Yearly Net Earning Potential of ₹ 10 Lakhs</li>
                    <li>Payback period less than 24 months,</li>
                    <li>Financial Breakeven in Year 1</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BusinessModal;
