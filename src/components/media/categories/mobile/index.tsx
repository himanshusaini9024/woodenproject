import React, { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import mediaStyle from './style.module.scss';
import { years, data } from '../constant';
import WsStaticImage from '@/components/common/WsStaticImage';

const WsSelect = dynamic(() => import('@/components/common/WsSelect'));

const options = years.map((a: any) => {
  return { value: a, label: a };
});

const Categories = () => {
  const ollist = data.filter((item) => item.type === 'online').slice(0, 9);

  const [year, setYear] = useState('');
  const [count, setCount] = useState(2);
  // const [filteredData, setFilteredData] = useState(data);
  const [onlineList, setOnlineList] = useState(ollist);
  const [offlineList, setOffline] = useState<any[]>([]);

  const handleYear = (year: any) => {
    setYear(year);
    setOffline([]);
    setOnlineList([]);

    if (year === 'All Online Coverage') {
      setOnlineList(data.filter((item) => item.type === 'online'));
      setOffline(data.filter((item) => item.type === 'offline'));
    } else {
      const filtered = data
        .filter((item) => item.type === 'online')
        .filter((item: any) => {
          if (item.date?.includes(year)) return item;
        });
      setTimeout(() => {
        setOnlineList(filtered);
      }, 0);
    }
    setCount(2);
  };
  const showPrint = (e: any) => {
    e.preventDefault();
    setYear('1');
    const offist = data.filter((item) => item.type === 'offline').slice(0, 9);
    setOffline([]);
    setOnlineList([]);
    setTimeout(() => {
      setOffline(offist);
    }, 0);
    setCount(2);
  };
  const showMore = (e: any) => {
    e.preventDefault();
    const ollist = data
      .filter((item) => item.type === 'online')
      .slice(0, count * 9);
    setOnlineList([]);
    setTimeout(() => {
      setOnlineList(ollist);
    }, 0);
    setCount(count + 1);
  };
  const showOffMore = (e: any) => {
    e.preventDefault();
    const offlist: any[] = data
      .filter((item) => item.type === 'offline')
      .slice(0, count * 9);
    setOffline([]);
    setTimeout(() => {
      setOffline(offlist);
    }, 0);
    setCount(count + 1);
  };

  return (
    <>
      <section className={mediaStyle['categories-section']}>
        <div className="container-1200">
          <div className={mediaStyle['category-tab-main']}>
            <ul className={mediaStyle['category-tab']}>
              <li className={year !== '1' ? mediaStyle['active'] : ''}>
                {/* <aclassName={year !== '1' ? mediaStyle['active'] : ''}onClick={showSelect}>All Online Coverage</Link> */}
                <WsSelect
                  options={options}
                  onSelect={handleYear}
                  label="All Online Coverage"
                />
              </li>
              <li>
                <a
                  className={year === '1' ? mediaStyle['active'] : ''}
                  onClick={showPrint}
                >
                  Print Media
                </a>
              </li>
              {/* <li><a>Video Coverage</Link></li> */}
            </ul>
            <ul className={mediaStyle['filter-tab']}>
              <li>
                <a>
                  <span>Filter by Topics</span>
                  <WsStaticImage
                    src={'/images/media/cart-down.svg'}
                    alt="Filter by Topics"
                    width={24}
                    height={24}
                  />
                </a>
              </li>
              <li>
                <a>
                  <span>Year</span>
                  <WsStaticImage
                    src={'/images/media/cart-down.svg'}
                    alt="Year"
                    width={24}
                    height={24}
                  />
                </a>
              </li>
            </ul>
          </div>

          <div className={mediaStyle['categroy-tab-content']}>
            {/* Online Coverage */}
            {onlineList?.length > 0 && (
              <div className={mediaStyle['online-coverage']}>
                <div className="wdRow wdg-3">
                  {onlineList.map((item: any, i: number) => (
                    <Link
                      target="_blank"
                      rel="nofollow"
                      key={'news' + i}
                      href={item.href ?? '#'}
                    >
                      <div
                        className={`wdCol-lg-4 wdCol-md-12 wdCol-sm-12 wdCol-12 ${mediaStyle.slideanim} ${mediaStyle.slide}`}
                        key={'online' + i}
                      >
                        <div className={mediaStyle['category-list-card']}>
                          <div className={mediaStyle['category-img']}>
                            <WsStaticImage
                              src={item.src}
                              alt={item.alt}
                              width={217}
                              height={57}
                            />
                          </div>
                          <div className={mediaStyle['category-content']}>
                            <h5>{item.title}</h5>
                          </div>
                          <div className={mediaStyle['category-bottom']}>
                            <p>
                              <WsStaticImage
                                src={'/images/media/calendar.svg'}
                                alt="Date"
                                width={20}
                                height={20}
                              />
                              {item.date}
                            </p>
                            {/* <Link href={item.href}>View Website</Link> */}
                          </div>
                        </div>
                      </div>
                      {(i + 1) % 7 === 0 && (
                        <div className="wdCol-lg-8 wdCol-md-12 wdCol-sm-12 wdCol-12">
                          <div className={`${mediaStyle['category-list-card-img']} pt-5`}>
                            <WsStaticImage
                              src={'/images/media/category/cat-img-1.png'}
                              alt="Category Image 1"
                              width={749}
                              height={287}
                            />
                          </div>
                        </div>
                      )}
                      {(i + 1) % 11 === 0 && (
                        <div className="wdCol-lg-8 wdCol-md-12 wdCol-sm-12 wdCol-12">
                          <div className={mediaStyle['category-list-card-img']}>
                            <WsStaticImage
                              src={'/images/media/category/cat-img-2.png'}
                              alt="Category Image 2"
                              width={781}
                              height={287}
                            />
                          </div>
                        </div>
                      )}
                    </Link>
                  ))}
                  {/* <div className="wdCol-lg-4 wdCol-md-6 wdCol-sm-6 wdCol-12">
                  <div className={mediaStyle['category-list-card']}>
                    <div className={mediaStyle['category-img']}>
                       <WsStaticImage
                              src={"/images/media/category/2.png"
                        alt="Wooden Street Expands Manufacturing Facility"
                        width={217}
                        height={57}
                      />
                    </div>
                    <div className={mediaStyle['category-content']}>
                      <h5>
                        Wooden Street Expands Manufacturing Facility in Jodhpur
                      </h5>
                    </div>
                    <div className={mediaStyle['category-bottom']}>
                      <p>
                       <WsStaticImage
                          src="/images/media/calendar.svg"
                          alt="Date"
                          width={20}
                          height={20}
                        />
                        27 May 2024
                      </p>
                      <a>View Website</Link>
                    </div>
                  </div>
                </div>

                <div className="wdCol-lg-4 wdCol-md-6 wdCol-sm-6 wdCol-12">
                  <div className={mediaStyle['category-list-card']}>
                    <div className={mediaStyle['category-img']}>
                      <WsStaticImage
                              src={"/images/media/category/5.png"
                        alt="Wooden Street Expands Manufacturing Facility"
                        width={217}
                        height={57}
                      />
                    </div>
                    <div className={mediaStyle['category-content']}>
                      <h5>
                        Wooden Street Expands Manufacturing Facility in Jodhpur
                      </h5>
                    </div>
                    <div className={mediaStyle['category-bottom']}>
                      <p>
                        <WsStaticImage
                          src="/images/media/calendar.svg"
                          alt="Date"
                          width={20}
                          height={20}
                        />
                        27 May 2024
                      </p>
                      <a>View Website</Link>
                    </div>
                  </div>
                </div> */}
                </div>
                {(count - 1) * 9 <
                  data.filter((item) => item.type === 'online').length && (
                  <div className={mediaStyle['load-more-main']}>
                    <a
                      className={mediaStyle['load-more-btn']}
                      onClick={showMore}
                    >
                      Load More
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* Print Media */}

            {offlineList.length > 0 && (
              <>
                <div className={mediaStyle['print-media']}>
                  <div className="wdRow wdg-3">
                    {offlineList?.map((item: any, i: number) => (
                      <div
                        key={'online' + i}
                        className={`wdCol-lg-4 wdCol-md-6 wdCol-sm-6 wdCol-12 ${mediaStyle.slideanim} ${mediaStyle.slide}`}
                      >
                        <div className={mediaStyle['category-list-card']}>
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
                          {/* <div className={mediaStyle['category-bottom']}><p> <WsStaticImage src="/images/media/calendar.svg"alt="Date"width={20}height={20}/>{item.date}</p></div> */}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {(count - 1) * 9 <
                  data.filter((item) => item.type === 'online').length && (
                  <div className={mediaStyle['load-more-main']}>
                    <a
                      className={mediaStyle['load-more-btn']}
                      onClick={showOffMore}
                    >
                      Load More
                    </a>
                  </div>
                )}
              </>
            )}

            {/* Video Coverage */}
            {/* <div className={mediaStyle['video-coverage']}>
              <div className="wdRow wdg-3">
                <div className="wdCol-lg-4 wdCol-md-6 wdCol-sm-6 wdCol-12">
                  <div className={mediaStyle['category-list-card']}>
                    <div className={mediaStyle['category-img']}>
                      <video
                        poster={imageBaseS3Url+"/images/media/video/poster-1.png"
                        controls
                        preload="none"
                      >
                        <source
                          src={imageBaseS3Url+"/images/media/video/video-1.mp4"
                          type="video/mp4"
                        />
                        <track
                          src={imageBaseS3Url+"/images/media/video/video-1.mp4"
                          kind="subtitles"
                          srcLang="en"
                          label="English"
                        />
                      </video>
                    </div>
                    <div className={mediaStyle['category-content']}>
                      <h5>
                        Woodenstreet in the fast lane on wheels of
                        sustainability & scale
                      </h5>
                    </div>
                  </div>
                </div>
                <div className="wdCol-lg-4 wdCol-md-6 wdCol-sm-6 wdCol-12">
                  <div className={mediaStyle['category-list-card']}>
                    <div className={mediaStyle['category-img']}>
                      <video
                        poster={imageBaseS3Url+"/images/media/video/poster-2.png"
                        controls
                        preload="none"
                      >
                        <source
                          src={imageBaseS3Url+"/images/media/video/video-1.mp4"
                          type="video/mp4"
                        />
                        <track
                          src={imageBaseS3Url+"/images/media/video/video-1.mp4"
                          kind="subtitles"
                          srcLang="en"
                          label="English"
                        />
                      </video>
                    </div>
                    <div className={mediaStyle['category-content']}>
                      <h5>
                        Woodenstreet in the fast lane on wheels of
                        sustainability & scale
                      </h5>
                    </div>
                  </div>
                </div>
                <div className="wdCol-lg-4 wdCol-md-6 wdCol-sm-6 wdCol-12">
                  <div className={mediaStyle['category-list-card']}>
                    <div className={mediaStyle['category-img']}>
                      <video
                        poster={imageBaseS3Url+"/images/media/video/poster-3.png"
                        controls
                        preload="none"
                      >
                        <source
                          src={imageBaseS3Url+"/images/media/video/video-1.mp4"
                          type="video/mp4"
                        />
                        <track
                          src={imageBaseS3Url+"/images/media/video/video-1.mp4"
                          kind="subtitles"
                          srcLang="en"
                          label="English"
                        />
                      </video>
                    </div>
                    <div className={mediaStyle['category-content']}>
                      <h5>
                        Woodenstreet in the fast lane on wheels of
                        sustainability & scale
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={mediaStyle['load-more-main']}>
              <a className={mediaStyle['load-more-btn']}>
                Load More
              </Link>
            </div> */}
          </div>
        </div>
      </section>

      {/* Modals */}
      {/* <div className={mediaStyle['media-inquiry-modal']}>
        <a className={mediaStyle['close-icon']}>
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
              . Don’t forget to include your contact information and deadline
              date. We’d love to connect with you!
            </p>
            <p className={mediaStyle['for-call']}>Call: +91-9314444747</p>
          </div>
          <div className={mediaStyle['media-inquiry-form']}>
            <p className={mediaStyle['form-dec']}>
              Our team is happy to answer your media-related enquiry. Fill out
              the form and we’ll be in touch shortly.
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
                  <a>
                   <WsStaticImage
                      src="/images/media/enquiry/google.svg"
                      alt="Google"
                      width={24}
                      height={24}
                    />
                  </Link>
                  <a>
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
    </>
  );
};

export default Categories;
