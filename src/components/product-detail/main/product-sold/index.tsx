import { useEffect, useState } from "react";

interface ProductCountProps {
  count?: number;
}
export default function ProductSold({ count = 0 }: ProductCountProps) {
  const [displayedCount, setDisplayedCount] = useState(0);

  useEffect(() => {
    if (count === 0) return;

    let current = 0;
    const totalDuration = 1000; // ms
    const frameRate = 16; // 60fps
    const step = Math.ceil(count / (totalDuration / frameRate));

    const interval = setInterval(() => {
      current += step;
      if (current >= count) {
        setDisplayedCount(count);
        clearInterval(interval);
      } else {
        setDisplayedCount(current);
      }
    }, frameRate);

    return () => clearInterval(interval);
  }, [count]);

  if (!count) return null;
  return (
    <div className="flex justify-center gap-1 items-center font-robotoregular bg-lightgrayColor select-none md:bg-white px-4 py-1.5 my-1 rounded-md text-sm xl:text-font14 leading-5 tracking-wide text-[#333] md:p-0 md:text-primaryBg line-clamp-1">
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 23"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M16.7439 15.7167H7.12078C6.9748 15.7167 6.83345 15.6654 6.72138 15.5719C6.6093 15.4784 6.53361 15.3485 6.5075 15.2048L4.42695 3.76183C4.40084 3.61821 4.32515 3.4883 4.21307 3.39477C4.101 3.30123 3.95965 3.25 3.81367 3.25H2.40723"
          stroke="#E27A34"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.39427 18.8335C8.25491 18.8335 8.9526 18.1358 8.9526 17.2751C8.9526 16.4145 8.25491 15.7168 7.39427 15.7168C6.53363 15.7168 5.83594 16.4145 5.83594 17.2751C5.83594 18.1358 6.53363 18.8335 7.39427 18.8335Z"
          stroke="#E27A34"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.7439 18.8335C17.6045 18.8335 18.3022 18.1358 18.3022 17.2751C18.3022 16.4145 17.6045 15.7168 16.7439 15.7168C15.8832 15.7168 15.1855 16.4145 15.1855 17.2751C15.1855 18.1358 15.8832 18.8335 16.7439 18.8335Z"
          stroke="#E27A34"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4.90039 6.3667H18.4902C18.5815 6.3667 18.6717 6.38676 18.7544 6.42545C18.8371 6.46415 18.9102 6.52054 18.9687 6.59063C19.0272 6.66073 19.0696 6.74282 19.0929 6.83111C19.1162 6.91939 19.1198 7.01171 19.1035 7.10154L18.0835 12.7115C18.0573 12.8552 17.9816 12.9851 17.8696 13.0786C17.7575 13.1721 17.6161 13.2234 17.4702 13.2234H6.14706"
          stroke="#E27A34"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span>{displayedCount} people ordered this in the last 20 days</span>
    </div>
  );
}
