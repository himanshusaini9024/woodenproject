import styles from './style.module.scss';
import CustomLink from '@/components/CustomLink'
import { AppDispatch } from '@/store';
import { openStoreVisitModal } from '@/store/modal/storeVisitModalContainerSlice';
import { getCookie } from 'cookies-next';
import React from 'react'
import { useDispatch } from 'react-redux';

const Fixdirection = () => {
    const dispatch = useDispatch<AppDispatch>();
    const openOffer = (e: any) => {

        e.preventDefault();
        if (!getCookie('woodenstreetUserAuthToken')) {
            dispatch(openStoreVisitModal());

        }

    };
    return (
        <div>
            <div className={`${styles['fix-direction']} !flex !items-center !gap-2`}>
                <CustomLink
                    href="tel:+91-9314444747"
                    className={`${styles['store-num']} !flex !items-center`}
                >
                    <svg
                        width={22}
                        height={22}
                        viewBox="0 0 17 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M6.09433 8.28853C6.64121 9.41514 7.54749 10.3242 8.66802 10.8701C8.75001 10.9093 8.84069 10.9262 8.93116 10.9193C9.02162 10.9125 9.10874 10.8819 9.18395 10.8308L10.8338 9.7222C10.9068 9.67317 10.9908 9.64325 11.0781 9.63517C11.1654 9.62708 11.2534 9.64108 11.334 9.6759L14.4207 11.0089C14.5255 11.0538 14.6131 11.1318 14.6701 11.2311C14.7271 11.3305 14.7506 11.4459 14.7369 11.5598C14.6393 12.3291 14.2668 13.0361 13.6892 13.5486C13.1115 14.061 12.3683 14.3437 11.5987 14.3438C9.22166 14.3438 6.94197 13.3923 5.26115 11.6986C3.58032 10.0049 2.63605 7.70776 2.63605 5.31252C2.63609 4.53701 2.91665 3.78811 3.42521 3.20603C3.93377 2.62396 4.63544 2.24863 5.39885 2.15032C5.51195 2.13653 5.62643 2.16015 5.72505 2.21762C5.82367 2.27509 5.90108 2.3633 5.94562 2.46895L7.26962 5.58194C7.30387 5.66246 7.31782 5.75026 7.31024 5.83753C7.30266 5.9248 7.27378 6.00883 7.22617 6.08213L6.1298 7.77015C6.0799 7.84609 6.0504 7.93377 6.04419 8.02463C6.03797 8.11549 6.05525 8.20642 6.09433 8.28853Z"
                            fill="none"
                            stroke="#F3601E"
                            strokeWidth="0.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <span>+91-9314444747</span>
                </CustomLink>
                <CustomLink
                    href="/"
                    onClick={openOffer}
                    className={styles['direction-btn']}
                >
                    Book a Visit
                </CustomLink>
            </div>
        </div>
    )
}

export default Fixdirection
