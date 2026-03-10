import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/navigation';
import WsImage from '../common/WsImage';
import {
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
  FaTelegram,
  FaLinkedin,
  FaShareAlt,
  FaCopy,
} from 'react-icons/fa';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';

const AUTOPLAY_DELAY = 3000;

function extractYouTubeID(url: string): string {
  const regExp =
    /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/i;
  const match = url.match(regExp);
  return match ? match[1] : '';
}

export default function ReactInstaStories({ data }: any) {
  const story = data?.data;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showShareMenuIndex, setShowShareMenuIndex] = useState<number | null>(
    null
  );
  const [showShareMenu, setShowShareMenu] = useState<number | null>(null);
  const router = useRouter();
  const currentPath = router.asPath;
  const fullUrl = process.env.NEXT_PUBLIC_SITE_URL + currentPath;
  console.log('showShareMenu', showShareMenu);
  const [copied, setCopied] = useState(false);
  const progressRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setProgress(0);
    if (progressRef.current) clearInterval(progressRef.current);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + (50 / AUTOPLAY_DELAY) * 100;
      });
    }, 50);

    progressRef.current = interval;
    return () => clearInterval(interval);
  }, [currentIndex]);

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const handleShare = (platform: string, url: string, title: string) => {
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    let shareUrl = '';

    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;
        break;
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`;
        break;
      case 'telegram':
        shareUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
        break;
      default:
        return;
    }

    window.open(shareUrl, '_blank');
  };
  return (
    <div className="fixed inset-0 bg-gradient-to-t from-pink-950  via-orange-300 to-transparent text-white z-50 rounded-sm">
      {/* === Arrows Positioned Outside the Story Box === */}
      <div className="swiper-prev absolute top-1/2 left-2 md:left-[32%] z-10 p-1.5 text-secondarytext bg-slate-200 rounded-full cursor-pointer">
        <ArrowLeftIcon />
      </div>

      {/* Right Arrow */}
      <div className="swiper-next absolute top-1/2 right-2 md:right-[32%] z-10 p-1.5 text-secondarytext bg-slate-200 rounded-full cursor-pointer">
        <ArrowRightIcon />
      </div>

      {/* === Main Swiper Container === */}
      <div className="w-96 h-full mx-auto relative overflow-hidden">
        {/* === Progress Bars + Share Button === */}
        <div className="absolute top-2 left-2 right-2 z-50">
          <div className="flex space-x-1 mb-1">
            {(story?.webStoryImage || []).map((_: any, i: number) => (
              <div
                key={i}
                className="flex-1 h-1 bg-white bg-opacity-30 overflow-hidden"
              >
                <div
                  className="h-full bg-white transition-[width] duration-50 ease-linear"
                  style={{
                    width:
                      i < currentIndex
                        ? '100%'
                        : i === currentIndex
                          ? `${progress}%`
                          : '0%',
                  }}
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              onClick={() =>
                setShowShareMenuIndex(
                  showShareMenuIndex === currentIndex ? null : currentIndex
                )
              }
              className="p-2 bg-white text-black rounded-full hover:bg-gray-200"
            >
              <FaShareAlt />
            </button>

            {showShareMenuIndex === currentIndex && (
              <div className="absolute right-2 mt-12 w-40 bg-white text-black rounded-md border shadow-md p-2 flex flex-wrap justify-center gap-2 z-50">
                <FaFacebookF
                  className="cursor-pointer text-blue-600 hover:scale-110"
                  onClick={() =>
                    handleShare(
                      'facebook',
                      story?.webStoryImage?.[currentIndex]?.btnlink,
                      story.title
                    )
                  }
                />
                <FaTwitter
                  className="cursor-pointer text-sky-500 hover:scale-110"
                  onClick={() =>
                    handleShare(
                      'twitter',
                      story?.webStoryImage?.[currentIndex]?.btnlink,
                      story.title
                    )
                  }
                />
                <FaWhatsapp
                  className="cursor-pointer text-green-600 hover:scale-110"
                  onClick={() =>
                    handleShare(
                      'whatsapp',
                      story?.webStoryImage?.[currentIndex]?.btnlink,
                      story.title
                    )
                  }
                />
                <FaTelegram
                  className="cursor-pointer text-blue-400 hover:scale-110"
                  onClick={() =>
                    handleShare(
                      'telegram',
                      story?.webStoryImage?.[currentIndex]?.btnlink,
                      story.title
                    )
                  }
                />
                <FaLinkedin
                  className="cursor-pointer text-blue-700 hover:scale-110"
                  onClick={() =>
                    handleShare(
                      'linkedin',
                      story?.webStoryImage?.[currentIndex]?.btnlink,
                      story.title
                    )
                  }
                />
                <div className="relative">
                  <FaCopy
                    className="cursor-pointer text-gray-700 hover:scale-110"
                    onClick={() =>
                      copyToClipboard(
                        fullUrl || story?.webStoryImage?.[currentIndex]?.btnlink
                      )
                    }
                  />
                  {copied && (
                    <span className="absolute -top-6 right-0 text-xs text-green-600 bg-white px-2 py-1 rounded shadow">
                      Copied!
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* === Swiper Slides === */}
        <Swiper
          modules={[Autoplay, Navigation]}
          autoplay={{ delay: AUTOPLAY_DELAY, disableOnInteraction: false }}
          loop={false}
          spaceBetween={0}
          slidesPerView={1}
          onSlideChange={(swiper) => {
            setCurrentIndex(swiper.activeIndex);
            setShowShareMenuIndex(null);
          }}
          navigation={{
            prevEl: '.swiper-prev',
            nextEl: '.swiper-next',
          }}
        >
          {(story?.webStoryImage || []).map((img: any, index: number) => (
            <SwiperSlide key={index}>
              <div className="relative w-full max-w-96 mx-auto">
                {img.youtubeUrl ? (
                  <div className="w-full rounded-xl overflow-hidden">
                    <iframe
                      className="w-full h-full"
                      src={`https://www.youtube.com/embed/${extractYouTubeID(img.youtubeUrl)}?rel=0&modestbranding=1&autoplay=0`}
                      title="YouTube video player"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <WsImage
                    height={100}
                    width={100}
                    src={`${img.image}`}
                    alt="story"
                    className="w-auto h-auto rounded-sm"
                  />
                )}

                {/* {img.btnlink && (
                  <div className="absolute bottom-10 left-4 right-4">
                    <button
                      className="bg-blue-600 text-white px-4 py-2 w-full rounded-md hover:bg-blue-700"
                      onClick={() => window.open(img.btnlink, '_blank')}
                    >
                      {img.btnname || 'Read More'}
                    </button>
                  </div>
                )} */}
                {/* {img.btnlink && (
                  <div className="absolute bottom-6 w-full flex justify-center z-20">
                    <a
                      href={img.btnlink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white text-sm bg-gradient-to-t from-black/80 to-transparent py-4 px-6 rounded-full flex flex-col items-center animate-bounce"
                    >
                      <span className="mb-1">
                        {img.btnname || 'Swipe up to read more'}
                      </span>
                      <svg
                        className="w-4 h-4 animate-bounce"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 4v16m0 0l-6-6m6 6l6-6"
                        />
                      </svg>
                    </a>
                  </div>
                )} */}
                {img.btnlink && (
                  <>
                    {/* Bottom "Learn more + Share" Strip */}

                    <a
                      href={img.btnlink}
                      className="absolute bottom-6 md:bottom-2 left-0 right-0 bg-white text-white max-w-max rounded-full mx-auto gap-2 flex items-center justify-center px-4 py-2 cursor-pointer z-30"
                      onClick={() => setShowShareMenu(index)}
                    >
                      <span className="text-sm text-secondarytext font-pangramregular tracking-wide">
                        {img.btnname || 'Learn More'}
                      </span>
                      {/* <Share2 className="text-secondarytext text-sm font-pangramregular w-5" /> */}
                    </a>

                    {/* Bottom Slide-Up Drawer */}
                  </>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
