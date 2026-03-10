import { Rating } from '@/components/common/Ratingstar';
import WsStaticImage from '@/components/common/WsStaticImage';
import { apiService } from '@/services/ApiService';
import dynamic from 'next/dynamic';
import React, { useState } from 'react';
import styles from './style.module.scss';
const WsButton = dynamic(() => import('@/components/common/WsButton'));
const FullPageLoader = dynamic(
  () => import('@/components/common/WsLoader/FullPageLoader')
);

interface ReviewImageSliderProps {
  product?: any;
}
const ReviewImageSlider: React.FC<ReviewImageSliderProps> = ({ product }) => {
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState('');
  const [ratingErr, setRatingErr] = useState(false);
  const [messageErr, setMessageErr] = useState(false);
  const [messageTextErr, setMessageTextErr] = useState(false);
  const [count, setCount] = useState(0);
  const [reviewImage, setReviewImage] = useState<File[]>([]);
  const [imageName, setImageName] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [isSubmited, setSubmited] = useState(false);

  const handleRatingChange = (newRating: number) => {
    setRating(newRating);
    setRatingErr(false);

  };

  const handleText = (e: any) => {
    setMessage(e.target.value);
    setMessageTextErr(false);
    setMessageErr(false);
  };

  const handleSubmit = async (e: any) => {
    try {
      e.preventDefault();
      if (rating === 0) setRatingErr(true);

      if (message.trim() === "") {
        setMessageErr(true);
        return;
      }

      setLoading(true);

      const customer = JSON.parse(localStorage.customerDetails);
      const data = new FormData();
      reviewImage.forEach((file: File) => {
        data.append('file', file);
      });
      const post = {
        text: message,
        rating: rating,
        image: '', //reviewImage,
        product_images: product?.image,
        product_id: product?.product_id,
        temp_product_name: product?.url,
        customer_id: customer.customer_id,
        author: customer.firstname + " " + customer.lastname,
      };

      const result = await apiService.post<any>(
        `addProductReview`,
        post,
        true
      );
      if (result.code === 200) {
        setSubmited(true);
      }
    } catch (error) {
      console.error('onSubmit error:', error);
    }
    setLoading(false);
  };
  const readFile = (e: any) => {
    const images = reviewImage;
    const names = imageName;
    const file = e.target.files[0];
    if (file) {
      images.push(file);
      names.push(file.name);
      setMessage(message);
      setImageName(names);
      setReviewImage(images);
    }
    setCount(count + 1);
  };
  const removeImage = (i: number) => {
    const images = reviewImage;
    const names = imageName;
    names.splice(i, 1);
    setImageName(names);
    images.splice(i, 1);
    setReviewImage(images);
    setCount(count - 1);
  };
  return (
    <div className={styles.writeReviewmodal}>
      {loading ? (
        <FullPageLoader />
      ) : (
        <div>
          {!isSubmited ? (
            <>
              <div className={`${styles['title']} font-pangrammedium text-secondarytext text-font17`}>Write a Review</div>
              <form
                className={styles['form']}
                id="reviewform_submit"
                encType="multipart/form-data"
                onSubmit={handleSubmit}
              >

                <section className="flex items-center justify-center">
                  {/* <div className="space-y-4 p-6 border rounded-lg"> */}
                  <Rating rating={rating} onRatingChange={handleRatingChange} />
                  {/* </div> */}
                </section>

                {ratingErr && (
                  <p className={styles['error-block']}>
                    Provide a appearance rating
                  </p>
                )}
                <div className={styles['field']}>
                  <label className={styles['field__label']}>Message</label>
                  <textarea
                    className={styles['field__input']}
                    placeholder="Message *"
                    name="message"
                    id="review_message"
                    value={message}
                    onChange={handleText}
                  />
                </div>
                {messageErr && (
                  <p className={styles['error-block']}>Please enter message</p>
                )}
                {messageTextErr && (
                  <p className={styles['error-block']}>
                    Pessage should be more than or equal to 10 characters
                  </p>
                )}
                <div className={styles['fileBx']}>
                  <input
                    id="fileholder"
                    name="review_images"
                    type="file"
                    accept="image/*"
                    onChange={readFile}
                    multiple
                  />
                  <span className={styles['cancle']}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24.47"
                      height="21.412"
                      viewBox="0 0 24.47 21.412"
                    >
                      <g transform="translate(0 -30.522)">
                        <path
                          d="M188.384,199.329a3.059,3.059,0,1,1-4.326,0,3.059,3.059,0,0,1,4.326,0"
                          transform="translate(-173.986 -159.499)"
                          fill="#707070"
                        />
                        <path
                          d="M21.411,33.581H19.3l-1.53-3.059H6.7l-1.529,3.06-2.11,0A3.064,3.064,0,0,0,.008,36.644L0,48.874a3.063,3.063,0,0,0,3.059,3.06H21.411a3.062,3.062,0,0,0,3.059-3.059V36.64A3.062,3.062,0,0,0,21.411,33.581Zm-9.177,14.53a6.118,6.118,0,1,1,6.118-6.118,6.125,6.125,0,0,1-6.118,6.118Z"
                          fill="#707070"
                        />
                      </g>
                    </svg>
                    Upload Photos
                  </span>
                </div>
                <ul className={styles['table']}>
                  {imageName?.map((name: any, i: number) => (
                    <li key={i}>
                      {name}
                      <i
                        className={styles['close']}
                        onClick={() => removeImage(i)}
                      >
                        x
                      </i>
                    </li>
                  ))}
                </ul>
                <WsButton
                  type="submit"
                  className={`${styles['btn']} ${styles['btn-warning']}`}
                  id="product_faq_submit"
                  // onClick={onSubmit}
                >
                  Submit
                </WsButton>
              </form>
            </>
          ) : (
            <div className={styles.thankyou}>
              <WsStaticImage
                alt="thankypo"
                src={'/images/footer/tick.gif'}
                height={70}
                width={70}
                className='mx-auto block'
              />
              <p className='font-pangrammedium text-secondarytext tracking-wide text-font20 my-2'>Thank you!</p>
              <p className='font-pangramregular text-secondary600 tracking-wide text-font14'>Thank you for taking your time to review our product!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ReviewImageSlider;
