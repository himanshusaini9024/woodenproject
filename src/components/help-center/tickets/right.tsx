import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import styles from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
const RequestModal = dynamic(
  () => import('@/components/common/request-call/requestModal')
);

interface Props {
  // Define the props for your component here
}
const SearchBox: React.FC<Props> = (
  {
    /* Destructure props here */
  }
) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModal = (e?: any) => {
    e?.preventDefault();
    setIsModalOpen(!isModalOpen);
  };

  return (
    <>
      <div className={styles.SrcBoxRight}>
        <div className={styles['tabs']}>
          {/* <ul className={styles['tabs-nav']}>
            <li className={styles['active']}>
              <span>Create Ticket</span>
            </li>
          </ul> */}
          <section id="tabs-content">
            <div className={`styles['empty-order'] text-center`}>
              <figure>
                <WsStaticImage
                  src={'/images/empty-order.svg'}
                  alt="empty"
                  height={100}
                  width={100}
                  className='mx-auto'
                />
              </figure>
              <p className='text-center block tracking-wide mt-3 text-lg font-redhatMedium text-secondarytext mb-5'>Sorry! Can't Create Ticket

                <span className='text-center block font-redhatRegular text-secondary600 text-sm'>As, no order has been placed yet</span>
              </p>

              <WsButton className={`styles['btn-common'] text-center mx-auto block`} onClick={handleModal}>
                Request A Call Back
              </WsButton>
            </div>
            {/* <div className={styles['tab-content']} id="tab2">
              <div style={{ width: '100%', overflowX: 'auto' }}>
                <table
                  className={styles['table']}
                  cellSpacing={0}
                  cellPadding={0}
                >
                  <thead>
                    <tr style={{ width: '100%' }}>
                      <th style={{ width: '5%', textAlign: 'center' }}>
                        Sr.no.
                      </th>
                      <th style={{ width: '20%' }}>Ticket id</th>
                      <th style={{ width: '20%' }}>Create Date</th>
                      <th style={{ width: '20%' }}>Type</th>
                      <th style={{ width: '20%' }}>Status</th>
                      <th style={{ width: '15%' }} />
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ width: '100%' }}>
                      <td colSpan={7} align="center" style={{ width: '100%' }}>
                        You Currently have no tickets!
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <ul className={styles['Tabel-pagination']} />
            </div> */}
          </section>
        </div>
      </div>
      {isModalOpen && <RequestModal onClose={handleModal} />}
    </>
  );
};

export default SearchBox;
