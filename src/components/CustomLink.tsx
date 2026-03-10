import { trackEvent } from '@/utils/webEngage';
import Link, { LinkProps } from 'next/link';
import React, { MouseEvent, ReactNode } from 'react';

// Extend LinkProps to include children
interface CustomLinkProps extends LinkProps {
  children: ReactNode;
  className?: string;
  rel?: string;
  target?: string;
  tabIndex?: any;
  style?: any;

  webengageEvent?: any;
  webengageProps?: Record<string, any>;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

// CustomLink component with prefetch disabled globally
const CustomLink: React.FC<CustomLinkProps> = ({
  children,
  className,
  rel,
  target = '_self',
  tabIndex,
  style,
  webengageEvent,
  webengageProps,
  onClick,
  ...props
}) => {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || '';
  let href = props.href;
  if (
    typeof href === 'string' &&
    (href.startsWith('/') || href.startsWith('product/'))
  ) {
    href = baseUrl + (href.startsWith('/') ? href : '/' + href);
  }

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (
      typeof window.webengage !== 'undefined' &&
      window.webengage &&
      webengageEvent
    ) {
      try {
        trackEvent(webengageEvent, webengageProps);
      } catch (error) {
        console.error('web engage error for link');
      }
    }
    if (typeof onClick === 'function') {
      onClick(e);
    }
  };

  return (
    <Link
      {...props}
      href={href}
      className={`${className} cursor-pointer`}
      prefetch={false}
      target={target}
      rel={rel}
      tabIndex={tabIndex}
      style={style}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
};

export default CustomLink;
