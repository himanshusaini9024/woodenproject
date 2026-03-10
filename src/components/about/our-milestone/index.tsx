import React, { useRef, useState } from 'react';
import aboutStyle from './style.module.scss';
import WsStaticImage from '@/components/common/WsStaticImage';

const Milestones = () => {
  const milestoneJson = {
    title: 'Our Milestones So Far...',
    subtitle: `We started our journey with challenges and today we have turned them into our accomplishments!`,
    mileStones: [
      {
        imageSrc: '/images/about-us/premji_invest_logo.jfif',
        alt: 'Milestone Image 1',
        title: `Premji Invest`,
        points: [
          'Backed with $43 Million Funding from Premji Invest',
          'Team Expansion to 1500+ members',
          'Expanded in-house manufacturing & R&D Facility to 15 Lakh Sq. Ft',
          'Faster Deliveries & Enhanced Customer Experience',
        ],
        year: '2024',
      },
      {
        imageSrc: '/images/about/milestone-img1.svg',
        alt: 'Milestone Image 1',
        title: `Launched In-House Furnishing Brand - Earthy Threads`,
        points: [
          'Expanded to 100 Experience Stores Nationwide',
          'Launched In-House Lamps & Lightings Brand - Light Street',
          'Expanded New Manufacturing and R&D Facility in Jodhpur, Spread Across an Area of 10 Lakh Sq Ft',
          'Expanded Team Size to Over 1200 Employees',
        ],
        year: '2023',
      },
      {
        imageSrc: '/images/about/milestone-img2.svg',
        alt: 'Milestone Image 2',
        title: 'Raised $30 Mn in series-B funding led by WestBridge Capital',
        points: [
          'Achieved 100+ Experience Stores',
          'Team Size of 900+',
          'Implemented SAP-ERP System Across all the Departments',
          'Introduced Modular Kitchen Segment',
        ],
        year: '2022',
      },
      {
        imageSrc: '/images/about/milestone-logo-3.jpg',
        alt: 'Milestone Image 3',
        title: 'Launched 90+ Experience Stores Across India',
        points: [
          'Doorstep deliveries in 350+ cities',
          'Crossed 10 lakh+ satisfied customers',
          'Introduced Modular Furniture Range',
          'Opened more employment opportunities',
          'Team size expands to 450+',
        ],
        year: '2021',
      },
      {
        imageSrc: '/images/about/milestone-logo-4.jpg',
        alt: 'Milestone Image 4',
        title: 'Expanded the current warehouse capacity by fivefold',
        points: [
          'Investment of $4 to $5 million',
          'Launched the largest national warehouse in Jodhpur of around 2.5 lakh sq ft, equivalent to 5 football stadiums',
          '20+ Warehouse and Distribution centers with a total area of 10 lakh sq ft across the country.',
        ],
        year: '2020',
      },
      {
        imageSrc: '/images/about/milestone-logo-5.jpg',
        alt: 'Milestone Image 5',
        title: 'Launched Penguin Mattress Brand',
        points: [
          'Doorstep Deliveries in 200 cities',
          'Crossed 1 Lakh Registered Customers',
          'Franchisee Model Launched',
        ],
        year: '2019',
      },
      {
        imageSrc: '/images/about-us/rvcf.jpg',
        alt: 'Wooden-logo',
        title: 'Series- A funding of $1 Million from RVCF',
        points: [
          '12 Stores Opened across the country',
          'Launched Interior Designing Services',
          'Launched Decor & Furniture Packages',
          'Team size expands to 300+',
        ],
        year: '2018',
      },
      {
        imageSrc: '/images/about-us/mobile-icon.jpg',
        alt: 'Wooden-logo',
        title: 'Launched Android & IOS App',
        points: [
          'Doorstep deliveries expand to 100 Cities of India.',
          'Launched EMI facility.',
          'Team size expands to 100+',
          'Channelised Prompt Delivery Options',
        ],
        year: '2017',
      },
      {
        imageSrc: '/images/about-us/banglore-store-icon.jpg',
        alt: 'Wooden-logo',
        title: '1st Experience Store Inaugurated in Bangalore',
        points: [
          '1st R&D Unit in Jodhpur',
          'Doorstep deliveries in 10 Cities of India',
          'WS Team size marks up to 50',
        ],
        year: '2016',
      },
      {
        imageSrc: '/images/about-us/wooden-logo.png',
        alt: 'Wooden-logo',
        title: '',
        points: [
          'Marked the beginning of woodentstreet.com, the Finest Custom Furniture brand in the month of June 2015.',
        ],
        year: '2015',
      },
    ],
  };

  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const sliderRef = useRef<HTMLUListElement | null>(null);

  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    const slider = sliderRef.current;
    if (!slider) return;

    setIsDown(true);
    slider.classList.add('active');
    const pageX = 'touches' in e ? e.touches[0].pageX : e.pageX;
    setStartX(pageX - slider.offsetLeft);
    setScrollLeft(slider.scrollLeft);
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDown) return;

    e.preventDefault();
    const slider = sliderRef.current;
    if (!slider) return;

    const pageX = 'touches' in e ? e.touches[0].pageX : e.pageX;
    const x = pageX - slider.offsetLeft;
    const dist = x - startX;
    slider.scrollLeft = scrollLeft - dist;
  };

  const handleEnd = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    setIsDown(false);
    slider.classList.remove('active');
  };

  return (
    <div className={aboutStyle['main-wrapper']}>
      <section
        className={`${aboutStyle['our-milestone']} ${aboutStyle['our-milestone-active']}`}
      >
        <div className="container mx-auto">
          <div className={aboutStyle['our-milestone-title']}>
            <h2>{milestoneJson.title}</h2>
            <p>{milestoneJson.subtitle}</p>
          </div>

          <div className={aboutStyle['our-milestone-details']}>
            <ul
              ref={sliderRef}
              onMouseDown={handleStart}
              onTouchStart={handleStart}
              onMouseMove={handleMove}
              onTouchMove={handleMove}
              onMouseLeave={handleEnd}
              onMouseUp={handleEnd}
              onTouchEnd={handleEnd}
              className='pl-5'
            >
              {milestoneJson.mileStones.map((milestone, index) => (
                <li key={index}>
                  <div className={aboutStyle['our-milestone-card']}>
                    <div className={aboutStyle['card-img']}>
                      {milestone.title !== '' && (
                        <WsStaticImage
                          src={milestone.imageSrc}
                          alt={milestone.alt}
                          width={75}
                          height={75}
                          // loading="lazy"
                          quality={75}
                          className='w-auto h-auto'
                        />
                      )}
                      {milestone.title !== '' ? (
                        <p>{milestone.title}</p>
                      ) : (
                        <WsStaticImage
                          src={milestone.imageSrc}
                          alt={milestone.alt}
                          width={75}
                          height={75}
                          // loading="lazy"
                          quality={75}
                        />
                      )}
                    </div>
                    <div className={aboutStyle['card-list']}>
                      <ul>
                        {milestone.points.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>
                    <div className={aboutStyle['card-btm']}>
                      <span>{milestone.year}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Milestones;
