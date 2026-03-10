import React from 'react';
import styles from './style.module.scss';
import Image from 'next/image';
import Link from 'next/link';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

// import required modules
import { Navigation } from 'swiper/modules';
// import { useDispatch } from 'react-redux';
// import { AppDispatch } from '@/store';
// import { getCustomerStories } from '@/store/features/customerStories';
import dynamic from 'next/dynamic';
const Rating = dynamic(() => import('react-simple-star-rating').then(mod => mod.Rating), {
  ssr: false,
});
interface HappyWordsProps {
  data?: any;
  title?: string;
  lead?: string;
  slides?: any;
}

interface CustomerReviewProps {
  review: any;
}

const Story: React.FC<CustomerReviewProps> = ({ review }) => {
  return (
    <div className={styles['happyword-card']}>
      <div className={styles['happyword-img']}>
        <Image
          width={292}
          height={203}
          quality={75}
          // loading="lazy"
          src={review.imageUrl}
          alt={review.productName}
        />
        <Link
          href="javascript:void(0)"
          className={styles['btn-view-product']}
          target="_blank"
        >
          View Product Detail
        </Link>
      </div>
      <div className={styles['happyword-text']}>
        {/* <h3>{review.productName}</h3> */}
        <p> {review.reviewText}</p>
        <div className={styles.rating}>
          <Rating
            initialValue={Math.round(review.rating)}
            allowFraction={true}
            readonly
            size={23}
            fillColor={'#E27A34'}
            SVGstorkeWidth={1}
            SVGstrokeColor={'currentColor'}
            iconsCount={Math.round(review.rating)}
            emptyColor={'#D1D1D1'}
          />
        </div>
        <p className={styles.reviewerName}>
          {review.reviewerName} <span>{review.reviewerLocation}</span>
        </p>
      </div>
    </div>
  );
};

const HappyWords: React.FC<HappyWordsProps> = ({ title, lead }) => {
  // const dispatch = useDispatch<AppDispatch>();
  // const [stories, setStories] = useState([]);
  // useEffect(() => {
  //   fetchStory();
  // }, []);
  // const fetchStory = async () => {
  //   const post: any = { url: `?limit=6&page=1&sort=DESC` };
  //   const response: any = await dispatch(getCustomerStories(post));
  //   if (response?.payload?.code === 200) {
  //     setStories(response?.payload?.data?.customerStories);
  //   }
  // };

  const reviews = [
    {
      imageUrl: '/images/custome-furniture/review-img1.png',
      productName: 'Winster Wooden Sofa Set',
      productUrl: '/winster-wooden-sofa-set-honey-teal-aqua-marine',
      reviewText:
        'Pretty decent design and very unique crafting. For such a price it is hard to find such unique designs but they have a great range of console table with fine traditional detailing.',
      rating: 5,
      reviewerName: 'Sonali Chaplot',
      reviewerLocation: ' Hyderabad ',
    },
    {
      imageUrl: '/images/custome-furniture/review-img2.png',
      productName: 'McBeth Compact 4 Seater Dining Set with Bench',
      productUrl: '/mcbeth-compact-4-seater-dining-set-with-bench',
      reviewText:
        'Perfect addition to my hallway as it displays such a stylish use of wood and metal. I highly recommend woodenstreet to buy latest console table designs. I also liked how many finish options are there to choose.',
      rating: 4,
      reviewerName: 'Shushma Trivedi',
      reviewerLocation: '  New Delhi ',
    },
    {
      imageUrl: '/images/custome-furniture/review-img3.png',
      productName: 'Adolph Bed (Honey Finish)',
      productUrl: '/adolph-bed-honey-finish',
      reviewText:
        'These dining chairs are superb. The walnut finish is elegant, and the Irish Cream color complements our dining table.',
      rating: 4,
      reviewerName: 'Ashwini Sohaney',
      reviewerLocation: ' Gurgaon',
    },
    {
      imageUrl: '/images/custome-furniture/review-img1.png',
      productName: 'Aldean 3 Seater Fabric Sofa (Indigo Ink)',
      productUrl: '/aldean-3-seater-fabric-sofa-indigo-ink',
      reviewText:
        'This dining table was exactly the one that I was looking for. I loved the design of this dining set. The seats of the chairs are plush and comfortable.',
      rating: 5,
      reviewerName: ' Vamsi Prapul Pushpagiri',
      reviewerLocation: 'Hyderabad',
    }
  ];

  return (
    <>
      <section className={styles['happyword-section']}>
        <div className={styles['happyword-inner']}>
          <div className="container-1240">
            <div className="wdRow ">
              <div className="wdCol-lg-12">
                <div className={styles['happyword-heading']}>
                  <h2>{title ? title : 'The Reviews are In'}</h2>
                  <p>{lead ? lead : 'Happy Words of our Happy Customers'}</p>
                </div>
              </div>
            </div>
            <div className={styles['happyword-content']}>
              <div className="happywordslider">
                <Swiper
                  slidesPerView={1}
                  spaceBetween={12}
                  navigation={true}
                  breakpoints={{
                    640: {
                      slidesPerView: 2,
                      spaceBetween: 10,
                    },
                    768: {
                      slidesPerView: 3,
                      spaceBetween: 12,
                    },
                    1300: {
                      slidesPerView: 4,
                      spaceBetween: 12,
                    },
                  }}
                  modules={[Navigation]}
                  className="mySwiper"
                >
                  {reviews.map((review, index) => (
                    <SwiperSlide key={index}>
                      <Story review={review} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
            <div className={styles.viewallbtn}>
              <Link
                href="/customer-stories"
                className="viewall-link"
                target="_blank"
              >
                View all
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 17 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.10059 3.8772L11.1006 8.87454L6.10059 13.8719"
                    stroke="#515151"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HappyWords;
