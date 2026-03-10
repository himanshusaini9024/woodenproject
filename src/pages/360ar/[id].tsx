// import WsStaticImage from '@/components/common/WsStaticImage';
// import { X } from 'lucide-react';
// import { GetServerSideProps } from 'next';
// import dynamic from 'next/dynamic';
// import Image from 'next/image';
// import { useRouter } from 'next/router';
// import { ParsedUrlQuery } from 'querystring';
// import React, { useEffect, useState } from 'react';
// import styles from './style.module.scss';

// const HocHead = dynamic(() => import('@/components/HOC/HocHead'));
// const ARModelViewer = dynamic(() => import('@/components/common/ModelViewer'), {
//   ssr: false,
// });

// interface Props {
//   id: string;
//   error: any;
//   isMobile: boolean;
// }

// interface Params extends ParsedUrlQuery {
//   id: string;
// }
// export const getServerSideProps: GetServerSideProps = async (ctx) => {
//   const { id } = ctx.params as Params;
//   const userAgent = ctx.req?.headers['user-agent'] || '';
//   const isMobile = /mobile|tablet|iPad|Android/i.test(userAgent);

//   if (process.env.NEXT_PUBLIC_CACHE_PAGES) {
//     ctx.res.setHeader(
//       'Cache-Control',
//       'public, s-maxage=1800, stale-while-revalidate=59'
//     );
//   }

//   return {
//     props: {
//       id,
//       error: null,
//       isMobile,
//     },
//   };
// };

// const ThreeDModelViewer: React.FC<Props> = ({ id, isMobile }) => {

//   const [isModelVisible, setIsModelVisible] = useState(true);
//   const [isInfoVisible, setIsInfoVisible] = useState(true);
//   const router = useRouter();
//   const siteUrl = process.env.NEXT_PUBLIC_BASE_URL;
//   const modelSrc = `https://ws-mycloset.s3.ap-south-1.amazonaws.com/ar/models/${id}.glb`;
//   const iosSrc = `https://ws-mycloset.s3.ap-south-1.amazonaws.com/ar/models/ios/${id}.usdz`;

//   useEffect(() => {
//     const timer = setTimeout(() => setIsInfoVisible(false), 10000);
//     return () => clearTimeout(timer);
//   }, []);

//   const openARViewer = () => {
//     const { os, browser } = detectBrowser();

//     if (os === 'android') {
//       const fallback = `//${window.location.hostname}/ar/`;
//       const sceneViewerUrl = `intent://arvr.google.com/scene-viewer/1.0?file=${modelSrc}&mode=ar_preferred#Intent;scheme=https;package=com.google.ar.core;action=android.intent.action.VIEW;S.browser_fallback_url=${fallback};end;`;
//       window.location.href = encodeURI(sceneViewerUrl);
//     } else if (os === 'ios') {
//       try {
//         if (browser === 'safari') {
//           // Safari on iOS - Use standard AR Quick Look
//           launchIOSQuickLook(iosSrc);
//         } else {
//           // Chrome or other browsers on iOS - Use Universal AR Quick Look
//           launchUniversalARQuickLook(iosSrc);
//         }
//       } catch (error) {
//         console.error('Error launching AR viewer:', error);
//         // Fallback to direct USDZ link if both methods fail
//         window.location.href = iosSrc;
//       }
//     } else {
//       alert('AR viewing is supported only on iOS and Android devices.');
//     }
//   };

//   // Helper function to detect browser and OS
//   const detectBrowser = () => {
//     const ua = navigator.userAgent.toLowerCase();
//     const isIOS = /iphone|ipad|ipod/.test(ua);
//     const isAndroid = /android/.test(ua);
//     const isSafari = /safari/.test(ua) && !/chrome/.test(ua);
//     const isChrome = /chrome/.test(ua);

//     let os = 'other';
//     if (isIOS) os = 'ios';
//     if (isAndroid) os = 'android';

//     let browser = 'other';
//     if (isSafari) browser = 'safari';
//     if (isChrome) browser = 'chrome';

//     return { os, browser };
//   };

//   // Launch AR Quick Look for Safari
//   const launchIOSQuickLook = (usdzUrl: string) => {
//     const anchor = document.createElement('a');
//     anchor.setAttribute('rel', 'ar');
//     anchor.setAttribute('href', usdzUrl);

//     // Add AR Quick Look specific attributes
//     anchor.setAttribute('data-usdzscale', '1');
//     anchor.setAttribute('data-title', 'View in AR');

//     // Required for iOS 12
//     const img = document.createElement('img');
//     img.style.display = 'none';
//     anchor.appendChild(img);

//     document.body.appendChild(anchor);
//     anchor.click();

//     setTimeout(() => {
//       document.body.removeChild(anchor);
//     }, 100);
//   };

//   // Launch Universal AR Quick Look for Chrome and other browsers
//   const launchUniversalARQuickLook = (usdzUrl: string) => {
//     // Create hidden iframe for AR experience
//     const iframe = document.createElement('iframe');
//     iframe.setAttribute('src', usdzUrl);
//     iframe.style.display = 'none';
//     document.body.appendChild(iframe);

//     // Alternative method using meta tag
//     const meta = document.createElement('meta');
//     meta.setAttribute('name', 'apple-mobile-web-app-capable');
//     meta.setAttribute('content', 'yes');
//     document.head.appendChild(meta);

//     const universalUrl = `https://apple.com/quicklook/ar?url=${encodeURIComponent(usdzUrl)}`;
//     window.location.href = universalUrl;
//   };

//   const getMobileOS = (): string => {
//     const userAgent = navigator.userAgent || '';
//     if (/android/i.test(userAgent)) return 'android';
//     if (/iPad|iPhone|iPod/.test(userAgent)) return 'ios';
//     return '';
//   };

//   const hocHeadData = {
//     meta: {
//       title: 'Woodenstreet | AR View',
//       description:
//         'Experience your furniture in 360° with AR view. See every angle and visualize it in your space—only at Wooden Street.',
//     },
//   };
//   return (
//     <>
//       <HocHead seo={hocHeadData} />
//       <div id={styles.modelPopup} style={{ margin: '10px' }}>
//         <div className={styles.togglebtn}>
//           <X
//             className="sm:hidden absolute top-3 h-8 w-8"
//             onClick={() => router.back()}
//           />
//           <button
//             className={`${styles.qrCode360} ${isModelVisible ? styles.btnToggle : ''}`}
//             onClick={() => setIsModelVisible(true)}
//           >
//             View In 3D
//           </button>

//           <button
//             className={`${styles.inPlace} ${!isModelVisible ? styles.btnToggle : ''}`}
//             onClick={() => {
//               if (getMobileOS() !== '') {
//                 openARViewer(); // Trigger AR viewer
//               } else {
//                 setIsModelVisible(false);
//               }
//             }}
//           >
//             In Your Place
//           </button>
//         </div>

//         {isModelVisible && (
//           <div
//             style={{
//               width: '98vw',
//               height: '80vh',
//               position: 'relative',
//               overflow: 'hidden',
//               marginTop: '10px',
//             }}
//           >
//             <ARModelViewer
//               modelPath={modelSrc}
//               iosModelPath={iosSrc}
//               isMobile={isMobile}
//             />
//           </div>
//         )}

//         {!isModelVisible && (
//           <div id={styles.qrCode} className={styles.qrCode}>
//             <Image
//               src={`https://api.qrserver.com/v1/create-qr-code/?data=${siteUrl}/360ar/${id}&size=200x200`}
//               alt="QR Code"
//               title="Scan QR code to view"
//               width={200}
//               height={200}
//               quality={75}
//             />
//             <p>
//               Scan this QR code with your phone to view the object in your space
//             </p>
//           </div>
//         )}

//         {isInfoVisible && (
//           <div className={styles.Infomouseicons}>
//             <WsStaticImage
//               src={'/images/desktop-info.png'}
//               alt="Info"
//               width={287}
//               height={87}
//               quality={75}
//             />
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default ThreeDModelViewer;
import React from 'react'

export default function ThreeDModelViewer() {
  return (
    <div>ThreeDModelViewer</div>
  )
}
