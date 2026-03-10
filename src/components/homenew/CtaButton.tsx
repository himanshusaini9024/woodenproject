'use client';

import CustomLink from '@/components/CustomLink';
import { ArrowRight } from 'lucide-react';

interface CtaButtonProps {
    href: string;
    label: string;
    target?: string;
    className?: string;
    showArrow?: boolean; // default true
    webengageEvent?: string;
    onClick?: () => void; // Added onClick prop
}

export default function CtaButton({
    href,
    label,
    target = '_self',
    className = '',
    showArrow = true,
    webengageEvent,
    onClick // Destructured onClick prop
}: CtaButtonProps) {
    return (
        <CustomLink
            target={target}
            className={`rounded-3xl bg-white border border-secondary400 px-4 py-1.5 flex md:pt-2 gap-1 text-xs md:text-sm font-redhatMedium tracking-wider capitalize text-secondarytext items-start ${className}`}
            href={href}
            webengageEvent={webengageEvent}
            webengageProps={{
                'Banner Category': webengageEvent,
                "section": webengageEvent + 'section',
                Source: 'Home',
                "Banner Url": href,
            }}
            onClick={onClick} // Pass the onClick handler down to CustomLink
        >
            {label}
            {showArrow && (
                <ArrowRight className="hidden md:block w-5 h-5 text-secondary600" />
            )}
        </CustomLink>
    );
}
