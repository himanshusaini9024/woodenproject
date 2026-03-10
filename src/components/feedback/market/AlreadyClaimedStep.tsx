import { useRouter } from 'next/router';
import React from 'react';
import { AlertCircle, Wallet, Gift } from 'lucide-react';

export default function AlreadyClaimedStep() {
    const router = useRouter();

    const handleContinueShopping = () => {
        router.push('/');
    };

    const handleViewWallet = () => {
        router.push('/transactions');
    };

    return (
        <div className="bg-gradient-to-br from-gray-50 via-orange-50 to-gray-50 min-h-screen py-8 px-3 flex items-start justify-center relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-20 left-10 opacity-10">
                <Gift className="w-24 h-24 text-gray-400 animate-pulse" />
            </div>
            <div className="absolute bottom-20 right-10 opacity-10">
                <Wallet className="w-28 h-28 text-gray-400 animate-pulse" />
            </div>

            <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl border-2 border-orange-100 p-8 relative z-10">
                {/* Alert Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center shadow-md">
                        <AlertCircle className="w-12 h-12 text-orange-500" />
                    </div>
                </div>

                {/* Main Heading */}
                <h2 className="text-2xl font-redhatMedium text-secondarytext text-center mb-2">
                    Cashback Already Claimed
                </h2>

                <p className="text-sm font-redhatRegular text-secondary600 text-center mb-6">
                    You've already availed this offer
                </p>

                {/* Info Card */}
                <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 mb-6 border border-orange-200">
                    <div className="flex items-start gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-orange-200 flex items-center justify-center flex-shrink-0">
                            <Wallet className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                            <h3 className="text-base font-redhatMedium text-secondarytext mb-1">
                                Previous Cashback: ₹300
                            </h3>
                            <p className="text-xs text-secondary600 font-redhatRegular">
                                This promotional cashback is a one-time offer per customer.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-orange-100">
                        <p className="text-xs text-secondarytext font-redhatRegular leading-relaxed">
                            Thank you for being a valued customer! While this specific cashback offer can only be claimed once, we have many other exciting offers and promotions waiting for you.
                        </p>
                    </div>
                </div>

                {/* What's Next Section */}
                <div className="mb-6">
                    <h3 className="text-sm font-redhatMedium text-secondarytext mb-3">
                        What you can do:
                    </h3>
                    <div className="space-y-3">
                        <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                            onClick={handleViewWallet}>
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                <Wallet className="w-4 h-4 text-green-600" />
                            </div>
                            <div>
                                <p className="text-sm font-redhatMedium text-secondarytext">
                                    Check Your Wallet
                                </p>
                                <p className="text-xs text-secondary600 font-redhatRegular">
                                    View your current wallet balance and transaction history
                                </p>
                            </div>
                        </div>

                        {/* <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                            onClick={handleContinueShopping}>
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                                <ShoppingBag className="w-4 h-4 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm font-redhatMedium text-secondarytext">
                                    Explore New Offers
                                </p>
                                <p className="text-xs text-secondary600 font-redhatRegular">
                                    Discover ongoing promotions and deals
                                </p>
                            </div>
                        </div> */}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                    {/* <ButtonComponent
                        buttonName="VIEW MY WALLET"
                        onClick={handleViewWallet}
                        className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                    /> */}
                    <button
                        onClick={handleContinueShopping}
                        className="w-full py-3 px-4 rounded-lg border-2 border-orange-500 text-orange-600 font-redhatMedium text-sm hover:bg-orange-50 transition-colors"
                    >
                        CONTINUE SHOPPING
                    </button>
                </div>

                {/* Help Text */}
                <div className="mt-6 text-center">
                    <p className="text-xs text-secondary600 font-redhatRegular">
                        Need help?{' '}
                        <button
                            onClick={() => router.push('/support-form')}
                            className="text-primaryBg font-redhatMedium hover:underline"
                        >
                            Contact Support
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}