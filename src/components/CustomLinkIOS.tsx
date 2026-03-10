import { trackEvent } from '@/utils/webEngage';
import Link, { LinkProps } from 'next/link';
import { useRouter } from 'next/router';
import React, { MouseEvent, ReactNode, TouchEvent, useRef } from 'react';

interface CustomLinkIOSProps extends LinkProps {
  children: ReactNode;
  className?: string;
  rel?: string;
  target?: string;
  tabIndex?: any;
  prefetch?: boolean;
  style?: any;
  webengageEvent?: any;
  webengageProps?: Record<string, any>;
  onClick?: (e: MouseEvent<HTMLAnchorElement> | TouchEvent<HTMLAnchorElement>) => void;
}

const CustomLinkIOS: React.FC<CustomLinkIOSProps> = ({
  children,
  className,
  rel,
  target,
  tabIndex,
  style,
  webengageEvent,
  webengageProps,
  onClick,
  ...props
}) => {
  const router = useRouter();
  const startY = useRef(0);
  const startX = useRef(0);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
  let href = props.href as string;

  if (href.startsWith('/') || href.startsWith('product/')) {
    href = baseUrl + (href.startsWith('/') ? href : '/' + href);
  }

  const handleTouchStart = (e: TouchEvent<HTMLAnchorElement>) => {
    const touch = e.touches[0];
    startX.current = touch.clientX;
    startY.current = touch.clientY;
  };

  const handleActivate = (e: MouseEvent<HTMLAnchorElement> | TouchEvent<HTMLAnchorElement>) => {

    // Detect scroll movement
    if ("changedTouches" in e) {
      const touch = e.changedTouches[0];
      const diffX = Math.abs(touch.clientX - startX.current);
      const diffY = Math.abs(touch.clientY - startY.current);

      // if moved more than 10px → it was a scroll, not a tap
      if (diffX > 10 || diffY > 10) {
        return;
      }
    }
    if (typeof window !== 'undefined' && (window as any).webengage && webengageEvent) {
      try {
        trackEvent(webengageEvent, webengageProps);
      } catch (err) {
        console.error('WebEngage error', err);
      }
    }
    document.body.className = document.body.className.replace(
      'overflow-hidden',
      ''
    );
    onClick?.(e);

    e.preventDefault();

    if (target === '_blank') {
      window.open(href, '_blank');
    } else {
      router.push(href);
    }
  };

  return (
    <Link
      {...props}
      href={href}
      prefetch={false}
      className={`${className} cursor-pointer`}
      target={target}
      rel={rel}
      tabIndex={tabIndex}
      style={style}
      onClick={handleActivate}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleActivate}
    >
      {children}
    </Link>
  );
};

export default CustomLinkIOS;