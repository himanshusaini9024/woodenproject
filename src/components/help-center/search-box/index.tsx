import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { getCookie } from 'cookies-next';
import { useDispatch } from 'react-redux';

import { AppDispatch } from '@/store';
import style from './style.module.scss';
import { showLoginModal } from '@/store/features/loginSlice';
const WsButton = dynamic(() => import('@/components/common/WsButton'));

interface Props {
  setSearch: (val: string) => void;
  // Define the props for your component here
}

const SearchBox: React.FC<Props> = ({
  setSearch,
  /* Destructure props here */
}) => {
  const router = useRouter();
  const [faqSearch, setFaqSearch] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const getFaqAuto = (e: any) => {
    const txt = e.target.value;
    setFaqSearch(txt);
    setSearch(txt);
  };
  const goToTicket = () => {
    if (getCookie('woodenstreetUserAuthToken'))
      router.push('help-center/tickets?default=create');
    else dispatch(showLoginModal());
  };
  return (
    <>
      <div className={style.SrcBox}>
        <input
          type="text"
          placeholder="Please Search Your Query"
          id="search-input"
          value={faqSearch}
          onChange={getFaqAuto}
          // onkeypress="getFaqAuto($(this).val())"
          // onkeyup="getFaqAuto($(this).val())"
          // onkeydown="if (event.keyCode == 13 &amp;&amp; this.value.trim() !='') filterSearch()"
        />
        <input type="hidden" id="search-on-enter" />
        <div className={style.searchres}>
          <ul id="searchData"></ul>
        </div>
        <button className={style.srBtn}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 12 12"
          >
            <g transform="translate(0 -0.003)">
              <g transform="translate(0 0.003)">
                <path
                  d="M11.853,11.149,8.441,7.737a4.759,4.759,0,1,0-.707.707l3.412,3.412a.5.5,0,1,0,.707-.707ZM4.75,8.5A3.75,3.75,0,1,1,8.5,4.753,3.754,3.754,0,0,1,4.75,8.5Z"
                  transform="translate(0 -0.003)"
                  fill="#a4a4a4"
                ></path>
              </g>
            </g>
          </svg>
        </button>
      </div>
      <div className={style.find}>
        Want to raise a complaint or give a feedback?
        <WsButton onClick={goToTicket} className={style[`ticket-btn`]}>
          Ticket
        </WsButton>
      </div>
    </>
  );
};

export default SearchBox;
