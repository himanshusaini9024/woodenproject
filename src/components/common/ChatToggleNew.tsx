import React, { useEffect, useState } from 'react';
import { Video } from 'lucide-react';
import LottieAlert from '../LottieAlert';


const ChatToggleNew = () => {
    const [menuVisible, setMenuVisible] = useState(false);
    const [freshchatLoaded, setFreshchatLoaded] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);

    const whatsappLink = 'https://api.whatsapp.com/send?phone=919660096011&text=Hi, I would like to discuss about the furniture and other details. Kindly assist!';

    // Load Freshchat script only when needed
    const loadFreshchat = () => {
        if (freshchatLoaded) return;

        const script = document.createElement('script');
        script.src = '//in.fw-cdn.com/32575994/1430364.js';
        script.async = true;
        script.setAttribute('chat', 'true');

        script.onload = () => {
            setTimeout(() => {
                if (typeof window.fcWidget !== 'undefined') {
                    setFreshchatLoaded(true);

                    // Listen for widget events
                    window.fcWidget.on('widget:opened', () => {
                        // Widget is open, ensure frame is visible
                        const frame = document.getElementById('fc_frame');
                        if (frame) {
                            frame.style.display = 'block';
                        }
                    });

                    window.fcWidget.on('widget:closed', () => {
                        // Widget is closed, hide the frame
                        const frame = document.getElementById('fc_frame');
                        if (frame) {
                            frame.style.display = 'none';
                        }
                    });
                }
            }, 500);
        };

        document.body.appendChild(script);
    };

    // Hide Freshchat launcher button using CSS
    useEffect(() => {
        if (freshchatLoaded) {
            // Add styles to hide the Freshchat launcher
            const style = document.createElement('style');
            style.id = 'hide-freshchat-launcher';
            style.innerHTML = `
                #fc_frame { display: none !important; }
                #fc_frame.fc-open { display: block !important; }
            `;
            document.head.appendChild(style);

            return () => {
                // Cleanup on unmount
                const styleElement = document.getElementById('hide-freshchat-launcher');
                if (styleElement) {
                    styleElement.remove();
                }
            };
        }
    }, [freshchatLoaded]);

    const toggleMenu = () => {
        if (isAnimating) return; // Prevent toggling during animation

        if (menuVisible) {
            // Start closing animation
            setIsAnimating(true);
            setTimeout(() => {
                setMenuVisible(false);
                setIsAnimating(false);
            }, 300); // Match animation duration
        } else {
            // Open immediately
            setMenuVisible(true);
        }
    };

    const openFreshchat = (e) => {
        e.preventDefault();

        // Load Freshchat if not loaded
        if (!freshchatLoaded) {
            loadFreshchat();
            // Wait longer for initial load
            setTimeout(() => {
                if (typeof window.fcWidget !== 'undefined') {
                    window.fcWidget.open();
                }
            }, 2000);
        } else {
            // Already loaded, open immediately
            if (typeof window.fcWidget !== 'undefined') {
                window.fcWidget.open();
            }
        }

        // Close menu with animation
        if (!isAnimating) {
            setIsAnimating(true);
            setTimeout(() => {
                setMenuVisible(false);
                setIsAnimating(false);
            }, 300);
        }
    };

    const handleWhatsApp = () => {
        if (!isAnimating) {
            setIsAnimating(true);
            setTimeout(() => {
                setMenuVisible(false);
                setIsAnimating(false);
            }, 300);
        }
    };

    const handleLiveDemo = (e) => {
        e.preventDefault();
        if (window.Popin) {
            window.Popin('open');
        } else {
            console.log('Popin widget not loaded');
        }

        if (!isAnimating) {
            setIsAnimating(true);
            setTimeout(() => {
                setMenuVisible(false);
                setIsAnimating(false);
            }, 300);
        }
    };
    return (
        <div className={`fixed bottom-14 right-4 z-[1000] md:bottom-6 md:right-6`}>
            {/* Menu Items */}
            {(menuVisible || isAnimating) && (
                <div className="absolute bottom-[70px] right-0 flex flex-col gap-3">
                    {/* Live Product Demo - with blinking animation */}
                    <a
                        href="#"
                        onClick={handleLiveDemo}
                        className={`flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full shadow-lg hover:shadow-xl hover:-translate-x-1 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer whitespace-nowrap min-w-[200px] md:min-w-[180px] md:px-4 md:py-2.5 md:text-sm font-medium ${menuVisible && !isAnimating ? 'animate-slideIn' : 'animate-slideOut'}`}
                        style={{
                            animationDelay: menuVisible && !isAnimating ? '0.05s' : '0s',
                            animationFillMode: 'forwards'
                        }}
                    >
                        <div className="relative flex-shrink-0">
                            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                                <Video className="w-5 h-5 text-orange-500 fill-orange-500 animate-pulse" />
                            </div>
                            {/* Blinking green dot */}
                            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-ping"></span>
                            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"></span>
                        </div>
                        <div className="flex flex-col items-start">
                            <span className="text-sm mt-0.5">Shop via Video</span>
                        </div>
                    </a>

                    {/* WhatsApp */}
                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        onClick={handleWhatsApp}
                        className={`flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white rounded-full shadow-lg hover:shadow-xl hover:-translate-x-1 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer whitespace-nowrap min-w-[180px] md:min-w-[160px] md:px-4 md:py-2.5 md:text-sm font-medium ${menuVisible && !isAnimating ? 'animate-slideIn' : 'animate-slideOut'}`}
                        style={{
                            animationDelay: menuVisible && !isAnimating ? '0.1s' : '0s',
                            animationFillMode: 'forwards'
                        }}
                    >
                        <svg className="flex-shrink-0" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0)">
                                <path d="M0.833313 19.1668L2.03698 14.316C1.71376 13.5591 0.841425 11.3801 0.841425 9.9075C0.841425 4.90376 4.95224 0.833496 10.004 0.833496C15.0558 0.833496 19.1666 4.90376 19.1666 9.9075C19.1666 14.9112 15.0564 18.9815 10.004 18.9815C8.62191 18.9815 6.55402 18.2302 5.8277 17.9488L0.833313 19.1668ZM5.64861 16.8132L5.89883 16.9155C6.64013 17.2175 8.82345 18.0006 10.004 18.0006C14.5098 18.0006 18.1758 14.3702 18.1758 9.9075C18.1758 5.44475 14.5105 1.8144 10.004 1.8144C5.49761 1.8144 1.83231 5.44475 1.83231 9.9075C1.83231 11.1617 2.73709 13.4542 3.0859 14.2317L3.20072 14.4882L2.42947 17.5988L5.64924 16.8132H5.64861Z" fill="white" />
                                <path d="M12.7564 11.1643C12.5131 11.0744 12.2385 11.1475 12.075 11.3471C11.8872 11.5774 11.6994 11.8089 11.5072 12.0354C11.335 12.2388 11.0429 12.3012 10.799 12.1914C9.51418 11.6161 8.66431 10.8392 7.83129 9.72102C7.67405 9.50949 7.67218 9.22058 7.8288 9.00843L8.28119 8.39442C8.39725 8.23718 8.42845 8.03501 8.36605 7.85031C8.09149 7.03663 7.75704 5.9172 6.98954 5.58649C6.98829 5.58649 6.98704 5.58524 6.98579 5.58461C6.78175 5.49726 6.54276 5.54593 6.37366 5.6882C5.78649 6.18177 5.36156 6.66598 5.2717 7.49588C5.1207 8.90235 5.9325 10.2296 6.80546 11.2629C8.09461 12.7898 10.0883 14.2674 12.1318 14.4433C12.8569 14.5057 13.5901 14.3485 14.1442 13.8555C14.2796 13.7351 14.3794 13.6546 14.4911 13.5117C14.5741 13.4057 14.6471 13.2328 14.6839 13.0999C14.7975 12.6949 14.7794 12.4297 14.4424 12.0504C14.0905 11.6541 13.3517 11.3821 12.7564 11.1618V11.1643Z" fill="white" />
                            </g>
                            <defs>
                                <clipPath id="clip0">
                                    <rect width="18.3333" height="18.3333" fill="white" transform="translate(0.833313 0.833496)" />
                                </clipPath>
                            </defs>
                        </svg>
                        WhatsApp
                    </a>

                    {/* Chat with us - Freshchat */}
                    <a
                        href="#"
                        onClick={openFreshchat}
                        className={`flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-full shadow-lg hover:shadow-xl hover:-translate-x-1 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer whitespace-nowrap min-w-[180px] md:min-w-[160px] md:px-4 md:py-2.5 md:text-sm font-medium ${menuVisible && !isAnimating ? 'animate-slideIn' : 'animate-slideOut'}`}
                        style={{
                            animationDelay: menuVisible && !isAnimating ? '0.15s' : '0s',
                            animationFillMode: 'forwards'
                        }}
                    >
                        <svg className="flex-shrink-0" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.09261 15.73L3.52724 17.8865C3.43613 17.9631 3.32505 18.0121 3.20706 18.0277C3.08907 18.0433 2.96907 18.0249 2.86118 17.9747C2.75329 17.9244 2.66199 17.8444 2.59802 17.744C2.53405 17.6437 2.50006 17.5271 2.50006 17.4081V5C2.50006 4.83424 2.56591 4.67527 2.68312 4.55806C2.80033 4.44085 2.9593 4.375 3.12506 4.375H16.8751C17.0408 4.375 17.1998 4.44085 17.317 4.55806C17.4342 4.67527 17.5001 4.83424 17.5001 5V15C17.5001 15.1658 17.4342 15.3247 17.317 15.4419C17.1998 15.5592 17.0408 15.625 16.8751 15.625H6.3806L6.09261 15.73Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M7.50006 8.75H12.5001" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M7.50006 11.25H12.5001" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Chat with us
                    </a>
                </div>
            )}

            {/* Toggle Button */}
            <button
                className={`w-14 h-14 md:w-[62px] md:h-[62px] bg-white
                            rounded-full flex items-center justify-center cursor-pointer 
                            shadow-[0_4px_16px_rgba(227,122,52,0.4)] 
                            transition-all duration-300 hover:scale-110 
                            hover:shadow-[0_6px_24px_rgba(227,122,52,0.5)] 
                            active:scale-95`}
                onClick={toggleMenu}
                aria-label={menuVisible ? 'Close menu' : 'Open menu'}
            >
                <LottieAlert
                    src="lottiefiles/toggle.json"
                    className="w-full h-full md:w-18 md:h-18"
                />
            </button>

            <style>{`
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px) scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                @keyframes slideOut {
                    from {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                    to {
                        opacity: 0;
                        transform: translateY(10px) scale(0.95);
                    }
                }

                .animate-slideIn {
                    animation: slideIn 0.3s ease forwards;
                }

                .animate-slideOut {
                    animation: slideOut 0.3s ease forwards;
                }
            `}</style>
        </div>
    );
};

export default ChatToggleNew;