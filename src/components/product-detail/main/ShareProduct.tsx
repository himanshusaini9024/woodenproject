import React from 'react'
import styles from '@/components/product-detail/main/style.module.scss';
import Link from 'next/link';
import { EmailShareButton, FacebookShareButton, TwitterShareButton } from 'react-share';

interface ShareProductProps {
    title: string;
    url: string;
}
export default function ShareProduct({ title, url }: ShareProductProps) {
    return (
        <div className={styles['other-links']}>
            <Link href={url} className={`${styles['share-link']} !flex !items-center`}>
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M4.5 11.25C5.74264 11.25 6.75 10.2426 6.75 9C6.75 7.75736 5.74264 6.75 4.5 6.75C3.25736 6.75 2.25 7.75736 2.25 9C2.25 10.2426 3.25736 11.25 4.5 11.25Z"
                        stroke="#333333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    ></path>
                    <path
                        d="M12.375 16.3125C13.6176 16.3125 14.625 15.3051 14.625 14.0625C14.625 12.8199 13.6176 11.8125 12.375 11.8125C11.1324 11.8125 10.125 12.8199 10.125 14.0625C10.125 15.3051 11.1324 16.3125 12.375 16.3125Z"
                        stroke="#333333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    ></path>
                    <path
                        d="M12.375 6.1875C13.6176 6.1875 14.625 5.18014 14.625 3.9375C14.625 2.69486 13.6176 1.6875 12.375 1.6875C11.1324 1.6875 10.125 2.69486 10.125 3.9375C10.125 5.18014 11.1324 6.1875 12.375 6.1875Z"
                        stroke="#333333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    ></path>
                    <path
                        d="M10.4827 5.15411L6.39258 7.7835"
                        stroke="#333333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    ></path>
                    <path
                        d="M6.39258 10.2165L10.4827 12.8459"
                        stroke="#333333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    ></path>
                </svg>
                <p>Share this product</p>
            </Link>
            <div className={styles['inner-links']}>
                <Link
                    className={styles['addthis_button_facebook']}
                    href={url}
                    title={`Facebook: ${title}`}
                >
                    <FacebookShareButton url={url}>
                        <i className="fa fa-facebook" aria-hidden="true" />
                        <p>Facebook</p>
                    </FacebookShareButton>
                </Link>
                <Link
                    className={styles['addthis_button_gmail']}
                    href={url}
                    title="Mail"
                >
                    <EmailShareButton url={url}>
                        <i className="fa fa-envelope" aria-hidden="true" />
                        <p>Email</p>
                    </EmailShareButton>
                </Link>
                <Link
                    className={styles['addthis_button_twitter']}
                    href={url}
                    title="Twitter"

                >
                    <TwitterShareButton url={url}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                            <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                        </svg>
                        <p>X</p>
                    </TwitterShareButton>
                </Link>
            </div>
        </div>
    )
}
