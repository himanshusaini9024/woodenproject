import Link from 'next/link';
import React, { useState } from 'react';

import { years, data } from './constant';
import mediaStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

const Categories = () => {
  const [onlineList, setOnlineList] = useState(
    data.filter((item) => item.type === 'online')
  );
  const [offlineList, setOfflineList] = useState(
    data.filter((item) => item.type === 'offline')
  );
  const [year, setYear] = useState('All Online Coverage');

  const handleYear = (e: any, year: string) => {
    e.preventDefault();
    setYear(year);

    if (year === 'All Online Coverage') {
      setOnlineList(data.filter((item) => item.type === 'online'));
      setOfflineList(data.filter((item) => item.type === 'offline'));
    } else {
      const filteredOnline = data.filter(
        (item) => item.type === 'online' && item.date.includes(year)
      );
      const filteredOffline = data.filter(
        (item) => item.type === 'offline' && item.date.includes(year)
      );

      setOnlineList(filteredOnline);
      setOfflineList(filteredOffline);
    }
  };

  const showPrint = (e: any) => {
    e.preventDefault();
    setYear('1');
    setOnlineList([]);
    setOfflineList(data.filter((item) => item.type === 'offline')); // Show only offline content
  };

  return (
    <>
      <section className={mediaStyle['categories-sectioon']}>
        <div className="container-1200">
          <div className={mediaStyle['media-list-row']}>
            <div className={mediaStyle['media-tab-left']}>
              <ul className={mediaStyle['media-tab']}>
                {years.map((yr: string, i: number) => (
                  <li
                    key={'year' + i}
                    className={`${mediaStyle.slideanim} ${mediaStyle.slide}`}
                  >
                    <a
                      onClick={(e: any) => handleYear(e, yr)}
                      className={year === yr ? mediaStyle['active'] : ''}
                    >
                      {yr}
                    </a>
                  </li>
                ))}
                <li className={mediaStyle['print-tab']}>
                  <a
                    onClick={showPrint}
                    className={year === '1' ? mediaStyle['active'] : ''}
                  >
                    Print Media
                  </a>
                </li>
              </ul>
            </div>

            <div className={mediaStyle['media-tab-content']}>
              <ul className={mediaStyle['media-list']}>
                {onlineList?.map((item: any, i: number) => (
                  <li
                    key={'online' + i}
                    className={`${mediaStyle.slideanim} ${mediaStyle.slide}`}
                  >
                    <Link
                      target="_blank"
                      key={'news' + i}
                      href={item.href ?? '#'}
                      rel="nofollow"
                    >
                      <div className={mediaStyle['category-list-card']}>
                        <div className={mediaStyle['category-img']}>
                          <WsStaticImage
                            src={item.src}
                            alt={item.alt}
                            width={217}
                            height={57}
                            key={item.src}

                          />
                        </div>
                        <div className={mediaStyle['category-content']}>
                          {/* <h5>{item.title}</h5> */}
                          <span className={mediaStyle.title}>{item.title}</span>
                        </div>
                        <div className={mediaStyle['category-bottom']}>
                          <p>{item.date}</p>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              {/* <div className={mediaStyle['print-media']}>
                <ul>
                  {onlineList?.map((item: any, i: number) => (
                    <li>
                      <Link
                        href="#"
                        className={mediaStyle['category-list-card']}
                      >
                        <div className={mediaStyle['category-img']}>
                          <WsStaticImage
                            src={item.src}
                            alt={item.alt}
                            width={340}
                            height={295}
                          />
                        </div>
                        <div className={mediaStyle['category-content']}>
                          <h5>{item.title}</h5>
                        </div>
                        <div className={mediaStyle['category-bottom']}>
                          <p>
                            <WsStaticImage
                              src="/images/media/calendar.svg"
                              alt="Date"
                              width={20}
                              height={20}
                            />
                            {item.date}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div> */}
              {/* Print Media */}
              <div className={mediaStyle['print-media']}>
                <ul>
                  {offlineList?.map((item: any, i: number) => (
                    <li
                      key={'offline' + i}
                      className={`${mediaStyle.slideanim} ${mediaStyle.slide}`}
                    >
                      <div className={mediaStyle['category-list-card']}>
                        <div className={mediaStyle['category-img']}>
                          <WsStaticImage
                            src={item.src}
                            alt={item.alt}
                            width={340}
                            height={295}
                            key={item.src}
                          />
                        </div>
                        <div className={mediaStyle['category-content']}>
                          {/* <h5>{item.title}</h5> */}
                          <span className={mediaStyle.title}>{item.title}</span>
                        </div>
                        {/* <div className={mediaStyle['category-bottom']}>
                          <p>
                           <WsStaticImage
                              src="/images/media/calendar.svg"
                              alt="Date"
                              width={20}
                              height={20}
                            />
                            27 May 2024
                          </p>
                        </div> */}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Modals  */}
          {/* <div className={mediaStyle['media-inquiry-modal']}>
              <Link href="#" className={mediaStyle['close-icon']}>
               <WsStaticImage
                  src="/images/media/enquiry/close.svg"
                  alt="Close"
                  width={24}
                  height={24}
                />
              </Link>
              <div className={mediaStyle['media-inquiry-main']}>
                <div className={mediaStyle['media-inquiry-content']}>
                  <h2>Media Enquiries</h2>
                  <p className={mediaStyle['text-content']}>
                    Are you a journalist and want to reach WoodenStreet media
                    relations team? Write to us at&nbsp;
                    <Link href="mailto:media@woodenstreet.com">
                      media@woodenstreet.com
                    </Link>
                    . Don’t forget to include your contact information and
                    deadline date. We’d love to connect with you!
                  </p>
                  <p className={mediaStyle['for-call']}>Call: +91-9314444747</p>
                </div>
                <div className={mediaStyle['media-inquiry-form']}>
                  <p className={mediaStyle['form-dec']}>
                    Our team is happy to answer your media-related enquiry. Fill
                    out the form and we’ll be in touch shortly.
                  </p>
                  <form action="" className={mediaStyle['media-form']}>
                    <div className={mediaStyle['input-group']}>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Name"
                      />
                    </div>
                    <div className={mediaStyle['input-group']}>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Email ID"
                      />
                    </div>
                    <div className={mediaStyle['input-group']}>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Mobile Number"
                      />
                    </div>
                    <div className={mediaStyle['input-group']}>
                      <textarea
                        className="form-control"
                        placeholder="Message"
                      ></textarea>
                    </div>
                    <button type="submit" className={mediaStyle['send-btn']}>
                      Send Message
                    </button>
                  </form>
                  <div className={mediaStyle['other-login']}>
                    <div className={mediaStyle['sub-div']}>
                      <p>OR Continue With</p>
                      <div className={mediaStyle['other-logi-img']}>
                        <Link href="#">
                          <WsStaticImage
                            src="/images/media/enquiry/google.svg"
                            alt="Google"
                            width={24}
                            height={24}
                          />
                        </Link>
                        <Link href="#">
                          <WsStaticImage
                            src="/images/media/enquiry/facebook.svg"
                            alt="Facebook"
                            width={24}
                            height={24}
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div> */}

          {/* Mobile filter */}
          {/* <div className={mediaStyle['mobile-filter']}>
            <div className={mediaStyle['mobile-filter-group']}>
              <WsStaticImage
                src="/images/media/filter.svg"
                alt="Sort/Filter"
                width={24}
                height={24}
              />
              <p>Sort/Filter</p>
            </div>
          </div> */}
        </div>
      </section>
    </>
  );
};

export default Categories;
