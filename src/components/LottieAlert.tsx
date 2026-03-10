'use client';

import dynamic from 'next/dynamic';
import React from 'react';
const Player = dynamic(
    () => import('@lottiefiles/react-lottie-player').then(mod => mod.Player),
    { ssr: false }
);

interface LottieAlertProps {
    src: string; // Lottie JSON file path
    loop?: boolean;
    autoplay?: boolean;
    className?: string; // Tailwind classes
}

const LottieAlert: React.FC<LottieAlertProps> = ({
    src,
    loop = true,
    autoplay = true,
    className = 'w-24 h-24',
}) => {
    return (
        <div className={className}>
            <Player
                autoplay={autoplay}
                loop={loop}
                src={`${process.env.NEXT_PUBLIC_BASE_URL}/${src}`}
                key={src}
                className="w-full h-full"
            />
        </div>
    );
};

export default LottieAlert;