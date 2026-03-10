import { Button } from '@/components/ui/button';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import ButtonComponent from '@/layout/components/auth/CommonAuthUi';
import { userService } from '@/services/userService';
import React, { useEffect, useState } from 'react';

export default function OtpStep({ setCurrentScreen, formData, setFormData }: any) {
    const [otp, setOtp] = useState<string>('');

    const [counter, setCounter] = useState<number>(60);
    const [searchingOtp, setSearchingOtp] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    // Countdown timer
    useEffect(() => {
        if (counter > 0) {
            const timer = setTimeout(() => setCounter((c) => c - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [counter]);

    const handleResend = async () => {
        setError('');
        setOtp('');
        setCounter(60);
        await userService.loginWithOtp({
            telephone: Number(formData.telephone),
            type: 'sendotp',
        });
    };

    const checkCashbackEligibility = async (token: string) => {
        try {
            console.log("token", token);
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/crm/userregisterandcashback`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
            });

            const data = await response.json();

            // Check if response is ok
            if (!response.ok) {
                throw new Error(data?.message || 'Failed to check cashback eligibility');
            }

            return data;
        } catch (error: any) {
            console.error('Cashback eligibility error:', error);
            return null;
        }
    };


    const handleVerify = async () => {
        setError('');
        const trimmedOtp = otp.trim();
        if (trimmedOtp.length !== 4 || /\D/.test(trimmedOtp)) {
            setError('Please enter a valid 4-digit OTP.');
            return;
        }

        setSearchingOtp(true);
        try {
            const data: any = await userService.checkOtp({
                type: 'sendotp',
                identifier: formData.telephone,
                otp: otp,
            });

            if (data.code === 200) {
                setFormData((prev: any) => ({ ...prev, live_id: otp }));

                // Get the auth token from the response
                const authToken = data?.data?.token;

                if (authToken) {
                    // Check cashback eligibility
                    const cashbackResponse = await checkCashbackEligibility(authToken);
                    if (cashbackResponse?.isEligible) {
                        setCurrentScreen('thank');
                    } else {
                        setCurrentScreen('AlreadyClaimed');
                    }
                }
            } else {
                setError(data.message || 'Something went wrong!!');
            }
        } catch (error: any) {
            setError(error.message || 'Something went wrong!!');
        } finally {
            setSearchingOtp(false);
        }
    };
    useEffect(() => {
        if (otp.length === 4 && !searchingOtp && !error) {
            handleVerify();
        }
    }, [otp, searchingOtp]);

    return (
        <div>
            <div className="pb-2 flex items-center gap-2 leading-6 text-left text-secondarytext text-lg font-pangramregular  pt-5">
                <div>
                    <h2 className="text-lg md:text-3xl font-redhatMedium tracking-wide text-secondarytext">
                        Verify with OTP
                    </h2>
                    <p className="w-24 border-b pt-4 border-secondary400" />
                </div>
            </div>


            <div className="px-2 pt-8 pb-3">
                <p className="text-left text-sm text-secondarytext font-pangramregular">
                    Please Enter the verification we've sent you on<br /> +91-{formData.telephone}
                    <button
                        className="pl-2 py-0 text-primaryBg text-sm focus-visible:ring-0"
                        onClick={() => setCurrentScreen('mobile')}
                    >
                        Edit
                    </button>
                </p>

                <section className="my-6">
                    <InputOTP maxLength={4} value={otp}
                        onChange={(value) => {
                            const numericValue = value.replace(/\D/g, '');
                            setError('');
                            setOtp(numericValue);
                        }}
                        name="otp"
                        autoComplete="one-time-code"
                    >
                        <InputOTPGroup className="w-full space-x-4">
                            {[0, 1, 2, 3].map((i) => (
                                <InputOTPSlot index={i} key={i} />
                            ))}
                        </InputOTPGroup>
                    </InputOTP>
                </section>

                <section className="flex items-center justify-between gap-2 mb-2 min-h-[40px]">
                    {/* Error or loader */}
                    <div className="flex items-center gap-2 flex-1">
                        {!error && !otp && counter != 0 && (
                            <div className="flex items-center space-x-2 text-sm">
                                <svg className="animate-spin h-10 w-10" width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M8.9375 0.0107422C13.4286 0.238436 17 3.95231 17 8.5C17 13.1944 13.1944 17 8.5 17C3.95231 17 0.238436 13.4286 0.0107422 8.9375L0 8.5H1.5459C1.5459 12.3409 4.65911 15.4541 8.5 15.4541C12.3409 15.4541 15.4541 12.3409 15.4541 8.5C15.4541 4.77899 12.5322 1.74073 8.85742 1.55469L8.5 1.5459V0L8.9375 0.0107422Z" fill="#E27A34" />
                                    <mask id="mask0_14942_26863" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="17" height="17">
                                        <path d="M8.9375 0.0107422C13.4286 0.238436 17 3.95231 17 8.5C17 13.1944 13.1944 17 8.5 17C3.95231 17 0.238436 13.4286 0.0107422 8.9375L0 8.5H1.5459C1.5459 12.3409 4.65911 15.4541 8.5 15.4541C12.3409 15.4541 15.4541 12.3409 15.4541 8.5C15.4541 4.77899 12.5322 1.74073 8.85742 1.55469L8.5 1.5459V0L8.9375 0.0107422Z" fill="white" />
                                    </mask>
                                    <g mask="url(#mask0_14942_26863)">
                                    </g>
                                </svg>


                                <span className='text-left text-xs px-1 text-secondary700 font-pangramregular'>
                                    Trying to auto capture.
                                    Wooden Street never reads or stores anything else.
                                </span>
                            </div>
                        )}

                        {error && (
                            <p className="text-sm text-dangerColor font-pangramregular text-left">{error}</p>
                        )}
                    </div>

                    {/* Timer or Resend */}
                    {counter === 0 ? (
                        <Button
                            variant="link"
                            className="p-0 text-sm text-secondary700 font-pangramregular"
                            onClick={handleResend}
                        >
                            Resend OTP
                        </Button>
                    ) : (
                        <span id="timer" className="text-sm font-pangramregular text-secondary700">
                            {counter === 60 ? '1:00' : `00:${counter.toString().padStart(2, '0')}`}
                        </span>
                    )
                    }
                </section>

                <ButtonComponent
                    buttonName={searchingOtp ? 'Verifying...' : 'Verify OTP'}
                    onClick={handleVerify}
                    disabled={searchingOtp || otp.length !== 4}
                    className="mt-8"
                />
            </div>
        </div>
    );
}
