import ButtonComponent from '@/layout/components/auth/CommonAuthUi';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { Check, Sparkles, Gift, Wallet } from 'lucide-react';

export default function ThankYouStep() {
    const router = useRouter();
    const [showConfetti, setShowConfetti] = useState(true);

    useEffect(() => {
        // Hide confetti after 3 seconds
        const timer = setTimeout(() => setShowConfetti(false), 3000);
        return () => clearTimeout(timer);
    }, []);

    const handleContinueShopping = () => {
        router.push('/');
    };

    return (
        <div className="bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-50 min-h-screen py-8 px-3 flex items-start justify-center relative overflow-hidden">
            {/* Animated Confetti */}
            {showConfetti && (
                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(50)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute animate-confetti"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `-${Math.random() * 20}%`,
                                animationDelay: `${Math.random() * 2}s`,
                                animationDuration: `${2 + Math.random() * 2}s`,
                            }}
                        >
                            <div
                                className="w-2 h-2 rounded-full"
                                style={{
                                    backgroundColor: ['#FF6B35', '#F7931E', '#FDC830', '#4ECDC4', '#45B7D1'][
                                        Math.floor(Math.random() * 5)
                                    ],
                                }}
                            />
                        </div>
                    ))}
                </div>
            )}

            {/* Decorative Elements */}
            <div className="absolute top-10 left-10 opacity-20">
                <Sparkles className="w-16 h-16 text-orange-400 animate-pulse" />
            </div>
            <div className="absolute bottom-10 right-10 opacity-20">
                <Sparkles className="w-20 h-20 text-yellow-400 animate-pulse" />
            </div>

            <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl border-2 border-orange-100 p-8 relative z-10 transform hover:scale-[1.02] transition-transform duration-300">
                {/* Success Icon with Glow Effect */}
                <div className="flex justify-center mb-6 relative">
                    <div className="absolute inset-0 bg-green-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg relative z-10 animate-bounce">
                        <Check className="w-8 h-8 text-white stroke-[3]" />
                    </div>
                </div>

                {/* Success Text with Animation */}
                <h2 className="text-3xl font-redhatMedium text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-500 text-center mb-2 animate-fade-in">
                    Congratulations!
                </h2>

                <p className="text-sm font-redhatRegular text-secondarytext text-center mb-6">
                    Feedback Submitted Successfully
                </p>

                {/* Cashback Card with Gradient */}
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 mb-6 shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 opacity-10">
                        <Gift className="w-32 h-32 text-white" />
                    </div>
                    <div className="relative z-10">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <Wallet className="w-6 h-6 text-white" />
                            <p className="text-white font-redhatRegular text-sm">
                                Wallet Cashback Credited
                            </p>
                        </div>
                        <div className="text-center">
                            <span className="text-5xl font-redhatBold text-white">₹300</span>
                        </div>
                        <p className="text-white/90 text-xs text-center mt-2 font-redhatRegular">
                            Use it on your next purchase!
                        </p>
                    </div>
                </div>

                {/* Thank You Message */}
                <div className="bg-orange-50 rounded-lg p-4 mb-6 border border-orange-100">
                    <p className="text-sm text-secondarytext text-center font-redhatRegular leading-relaxed">
                        Thank you for sharing your valuable feedback! Your ₹300 cashback has been added to your Wooden Street wallet.
                    </p>
                </div>

                {/* Benefits List */}
                <div className="mb-6 space-y-2">
                    {[
                        'Cashback valid for 60 days',
                        'Can be used on any product',
                    ].map((benefit, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-2 text-xs text-secondary600 font-redhatRegular"
                        >
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                            {benefit}
                        </div>
                    ))}
                </div>


                {/* Continue Shopping Button */}
                <ButtonComponent
                    buttonName="CONTINUE SHOPPING"
                    onClick={handleContinueShopping}
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                />

                {/* Terms & Conditions Link */}
                <div className="mb-6 text-center mt-4">
                    <button
                        onClick={() => router.push('/wallet-and-cashback-policy')}
                        className="text-xs text-primaryBg font-redhatMedium hover:underline"
                    >
                        *Terms & Conditions Apply
                    </button>
                </div>

            </div>

            <style jsx>{`
                @keyframes confetti {
                    0% {
                        transform: translateY(0) rotateZ(0deg);
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(100vh) rotateZ(720deg);
                        opacity: 0;
                    }
                }
                .animate-confetti {
                    animation: confetti linear forwards;
                }
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.6s ease-out;
                }
            `}</style>
        </div>
    );
}