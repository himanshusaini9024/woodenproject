import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useDispatch } from 'react-redux';

import { AppDispatch } from '@/store';
import styles from './style.module.scss';
import { addFeedback } from '@/store/features/commonSlice';
import WsStaticImage from '@/components/common/WsStaticImage';
const WsSelect = dynamic(() => import('@/components/common/WsSelect'));
const Thankyou = dynamic(() => import('@/components/common/thankyou'));
const WsButton = dynamic(() => import('@/components/common/WsButton'));
const WsTextArea = dynamic(() => import('@/components/common/WsTextarea'));

interface FindYouLookingForProps {
  data: any;
  categoryId?: string;
  slug?: string;
}
const options = [
  { value: '1', label: 'Irrelevant results' },
  { value: '2', label: 'Above my budget' },
  { value: '3', label: 'Cannot be delivered at my pincode' },
  { value: '4', label: 'Not available on Woodenstreet' },
  { value: '5', label: 'Out of stock' },
  { value: '6', label: "Sort/Filter option isn't helpful" },
  { value: '7', label: 'Not enough variety or choice' },
];
const FindYouLookingFor: React.FC<FindYouLookingForProps> = ({}) => {
  // data, categoryId, slug,
  const [text, setText] = useState('');
  const [checked, setChecked] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const [textErr, setTextErr] = useState(false);
  const [isOpenMenu, setOpenMenu] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selected, setSelected] = useState<string | string[]>('0');

  const handleModal = () => {
    setIsModalOpen(!isModalOpen);
    setOpenMenu(false);
    setTextErr(false);
    setChecked('');
    setText('');
    setSelected('0');
  };

  const handleSelect = (selectedValues: string | string[]) => {
    setSelected(selectedValues);
  };
  const handleClick = (val: string) => {
    setChecked(val);
    setOpenMenu(true);
    setTextErr(false);
    setText('');
  };
  const saveReply = async () => {
    let reply = '';
    if (text?.trim() === '') setTextErr(true);
    else if (text?.trim() !== '') {
      reply =
        options.find((x) => {
          return x.value == selected;
        })?.label ?? '';
      handleModal();
      const msg = checked === 'no' ? `Reason = ${reply} <br> ` : '';
      const postData = { message: `${msg}Feedback = ${text}` };
      await dispatch(addFeedback(postData));
    }
  };

  return (
    <div className={styles.findboxsection}>
      <div className="container-fluid">
        <div className={styles.findboxinner}>
          <p>
            <WsStaticImage
              height={20}
              width={20}
              src={'/images/category-new/find.svg'}
              alt="find icon"
              data-was-processed="true"
            />
            Did you find what you were looking for?
          </p>
          <div className={styles.selectBox}>
            <label>
              <input
                checked={checked === 'yes'}
                type="radio"
                defaultValue="yes"
                name="feedbackstatus"
                onChange={() => handleClick('yes')}
              />
              Yes
              <span className={styles.checkmarkbtn}></span>
            </label>
            <label>
              <input
                checked={checked === 'no'}
                type="radio"
                defaultValue="no"
                name="feedbackstatus"
                onChange={() => handleClick('no')}
              />
              No
              <span className={styles.checkmarkbtn}></span>
            </label>
          </div>
          <article id="issueSelect" className={isOpenMenu ? '' : 'hide'}>
            {checked === 'no' && (
              <>
                Choose an option that best describes your problem.
                <div className={styles.selectDiv}>
                  <WsSelect
                    options={options}
                    onSelect={handleSelect}
                    label={'Please select an issue'}
                  />
                </div>
              </>
            )}
            <div className={styles.textDiv}>
              Your feedback is valuable to us. Please share more details about
              your experience, so we can help improve WoodenStreet for everyone.
              <WsTextArea
                className={textErr ? styles.textErr : ''}
                value={text}
                aria-label="feedback"
                style={{ marginBottom: '20px' }}
                onChange={(val) => {
                  setText(val);
                  setTextErr(false);
                }}
              ></WsTextArea>
            </div>
            <WsButton type="button" className={styles.btn} onClick={saveReply}>
              Submit
            </WsButton>
          </article>
        </div>
      </div>
      {isModalOpen && (
        <Thankyou handleModal={handleModal} mainClass="writeReviewmodal" />
      )}
    </div>
  );
};

export default FindYouLookingFor;
