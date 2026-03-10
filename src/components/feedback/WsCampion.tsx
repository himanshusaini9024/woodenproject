import React, { useEffect, useState } from 'react';
import WsStaticImage from '../common/WsStaticImage';
import { prepareLeadPost } from '@/utils/leadUtils';
import z from 'zod';
import { phoneRegex } from '@/utils/commonValidations';
import { userService } from '@/services/userService';
import { useRouter } from 'next/router';
import ButtonComponent from '@/layout/components/auth/CommonAuthUi';
import TelephoneInput from '../common/TelephoneInput';
import { ArrowLeft } from 'lucide-react';
import ThankYouStep from './market/ThankYouStep';
import { useSearchParams } from 'next/navigation';
import NameInput from '../common/NameInput';
import { whatsappIconSvg } from '../CommonSvg';
import { getFirstNameAndLastName } from '@/utils/common';
import PincodeInput from '../common/PincodeInput';
import { Input } from '../ui/input';
import OtpStep from './WsCampion/OtpStep';
import AlreadyClaimedStep from './market/AlreadyClaimedStep';
import { isUserAlreadyPresent } from '@/store/features/commonSlice';
import { AppDispatch } from '@/store';
import { useDispatch } from 'react-redux';

export type Step = "mobile" | "otp" | "form" | "thank" | "AlreadyClaimed"

export interface FormData {
    firstname: string;
    lastname: string;
    email: string;
    telephone: string;
    pincode: string;
    city: string;
    leadsourceId: number;
    notes: string;
    customer_id: string;
    leadId: string;
}

// ✅ City → Pincode map
const cityPincodeMap: Record<string, string> = {
    'delhi-ncr': '110001',
    'bangalore': '560001',
    'mumbai': '400001',
    'pune': '411001',
    'hyderabad': '500001',
    'chennai': '600001',
    'jaipur': '302001',
};

export default function WsCampion() {
    const [currentScreen, setCurrentScreen] = useState<Step>('mobile');
    const router = useRouter();
    const searchParams = useSearchParams();

    const [formData, setFormData] = useState<FormData>({
        firstname: '',
        lastname: '',
        email: '',
        telephone: '',
        pincode: '',
        city: '',
        leadsourceId: 108,
        notes: '',
        customer_id: '',
        leadId: '',
    });

    const [error, setError] = useState<string>('');
    const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormData, string>>>({});
    const [notifications, setNotifications] = useState(false);
    const [loading, setLoading] = useState(false);
    const [isPincodeValid, setIsPincodeValid] = useState(false);
    const [shake, setShake] = useState(false);
    const [isCheckingEligibility, setIsCheckingEligibility] = useState(false);
    const [showRestOfForm, setShowRestOfForm] = useState(false);
    const dispatch = useDispatch<AppDispatch>();

    const formSchema = z.object({
        telephone: z.string().refine((val) => phoneRegex.test(val), {
            message: 'Please enter a valid 10-digit mobile number',
        }),
        firstname: z
            .string()
            .min(2, "Name must be at least 2 characters")
            .regex(/^[a-zA-Z\s]+$/, "Name must contain only letters"),
        email: z
            .string()
            .min(1, "Email is required")
            .email("Please enter a valid email address"),
        // pincode: z.string().regex(/^\d{6}$/, "Please enter a valid 6-digit pincode"),
    });

    // Check if pincode and city are pre-filled from URL params
    useEffect(() => {
        if (formData.pincode && formData.city && formData.pincode.length === 6) {
            setIsPincodeValid(true);
        }
    }, [formData.pincode, formData.city]);

    // ✅ Auto-populate city & pincode from URL param
    useEffect(() => {
        const cityParam = searchParams.get('city');
        if (cityParam && cityPincodeMap[cityParam]) {
            setFormData(prev => ({
                ...prev,
                city: cityParam,
                pincode: cityPincodeMap[cityParam],
            }));
        }
    }, [searchParams]);

    const checkCashbackEligibilityLead = async (telephone: string) => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/crm/checkCashbackEligibilityLead`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ telephone }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data?.message || 'Failed to check eligibility');
            }

            return data;
        } catch (error: any) {
            return error?.message;
        }
    };

    const handlePhoneChange = async (value: string) => {
        setFormData((prev) => ({ ...prev, telephone: value }));
        setFieldErrors((prev) => ({ ...prev, telephone: "" }));
        setError("");

        // Check eligibility when phone number is complete (10 digits)
        if (value.length === 10 && phoneRegex.test(value)) {
            setIsCheckingEligibility(true);
            setShowRestOfForm(false);

            try {
                const eligibilityResponse = await checkCashbackEligibilityLead(value);

                setTimeout(async () => {
                    if (eligibilityResponse?.isEligible === false) {
                        // User already claimed cashback
                        setCurrentScreen("AlreadyClaimed");
                    } else if (eligibilityResponse?.isEligible === true) {
                        // Check if user already exists
                        const existingUser = await checkPhone(value);
                        if (existingUser && existingUser.email) {
                            setFormData((prev) => ({
                                ...prev,
                                email: existingUser.email,
                                firstname: existingUser.firstname,
                                isGuest: 1,
                                customer_id: existingUser.customer_id,
                            }));
                        }
                        setShowRestOfForm(true);
                    } else {
                        setError("Unable to verify eligibility. Please try again.");
                    }
                    setIsCheckingEligibility(false);
                }, 800);
            } catch (error: any) {
                setTimeout(() => {
                    setError('Unable to verify eligibility. Please try again.');
                    setIsCheckingEligibility(false);
                }, 800);
            } finally {
                setIsCheckingEligibility(false);
            }
        } else {
            setShowRestOfForm(false);
        }
    };

    const checkPhone = async (phone: string): Promise<any> => {
        try {
            const response: any = await dispatch(isUserAlreadyPresent(phone));
            const user = response?.payload?.data?.user;

            if (response?.payload?.code === 200 && user && Object.keys(user).length > 0) {
                return user;
            }
            return null;
        } catch (error) {
            console.error("Error in checkPhone:", error);
            return null;
        }
    };
    const newRegister = async (post: any): Promise<any> => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/newRegister`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(post),
            });

            if (!response.ok) {
                const errorData = await response.json()
                return {
                    code: errorData?.code || response.status,
                    message: errorData?.error || response.statusText,
                };
            }

            const data = await response.json();
            return data;
        } catch (error: any) {
            return {
                code: 500,
                message: error?.message || 'Something went wrong',
            };
        }
    };

    const handleContinue = async () => {
        // Clear previous errors
        setError("");
        setFieldErrors({});

        const validation = formSchema.safeParse(formData);
        if (!validation.success) {
            setShake(true);
            setTimeout(() => setShake(false), 400);

            const firstError = validation.error.issues[0];
            const key = firstError.path[0] as keyof FormData;

            setFieldErrors((prev) => ({ ...prev, [key]: firstError.message }));
            setError(firstError.message);
            return;
        }

        // Additional pincode validation
        if (!isPincodeValid || !formData.city) {
            setShake(true);
            setTimeout(() => setShake(false), 400);
            setFieldErrors((prev) => ({ ...prev, pincode: "Please enter a valid pincode" }));
            setError("Please enter a valid pincode");
            return;
        }

        setLoading(true);

        try {
            const { firstname, lastname } = getFirstNameAndLastName(formData.firstname);
            const whatsappPreference = notifications ? "Yes" : "No";
            const createNotes = `WhatsApp Updates: ${whatsappPreference}`;
            const { post } = await prepareLeadPost({
                ...formData,
                notes: createNotes,
                firstname,
                lastname
            });

            const newUser = await newRegister(post);
            if (newUser?.code !== 200) {
                setError(newUser?.message || 'Registration failed. Please try again.');
                return;
            }
            const customerId = newUser?.data?.user?.customer_id;
            const leadId = newUser?.data?.lead;
            setFormData((prev) => ({ ...prev, customer_id: customerId || '', leadId: leadId || '' }));

            const resp = await userService.loginWithOtp({
                telephone: Number(formData.telephone),
                type: 'sendotp',
            });

            if (resp.code === 200) {
                setCurrentScreen('otp');
            } else {
                setError(resp?.message || 'Error sending OTP. Please try again later.');
            }
        } catch (e: any) {
            setError(e.message || "Something went wrong!!");
        } finally {
            setLoading(false);
        }
    };

    const handleBack = async () => {
        if (currentScreen === 'otp') {
            setCurrentScreen('mobile');
        } else if (currentScreen === 'form') {
            setCurrentScreen('mobile');
        } else {
            router.push(process.env.NEXT_PUBLIC_BASE_URL || '/');
        }
    };

    const handleInputChange = (key: keyof FormData, value: string) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
        setFieldErrors((prev) => ({ ...prev, [key]: "" }));
        setError("");
    };

    const handlePincodeChange = (value: string, isValid: boolean, cityStateStr?: string) => {
        const [city] = cityStateStr?.split(",").map((s) => s.trim()) ?? [""];

        // Update pincode validity state
        setIsPincodeValid(isValid && value.length === 6);

        setFormData((prev) => ({
            ...prev,
            pincode: value,
            city: isValid ? city : "",
        }));

        // Clear error when user starts typing
        setError("");

        // Show error only if pincode is complete (6 digits) but invalid
        if (value.length === 6) {
            if (!isValid) {
                setFieldErrors((prev) => ({ ...prev, pincode: "Invalid pincode. Please check and try again." }));
            } else {
                setFieldErrors((prev) => ({ ...prev, pincode: "" }));
            }
        } else if (value.length === 0) {
            // Clear error if field is empty
            setFieldErrors((prev) => ({ ...prev, pincode: "" }));
        }
    };

    return (
        <div className='md:bg-lightgrayColor md:py-10'>
            <div className='bg-white max-w-96 mx-auto'>
                <div className='flex justify-start gap-2 pb-4 px-3 items-center shadow-lg w-full mx-0 py-4'>
                    <ArrowLeft className='w-6 h-6 text-secondary700 md:-mb-2' />
                    <div onClick={() => handleBack()} className="flex items-center gap-2 cursor-pointer">
                        <WsStaticImage
                            src="/images/footer/logo.svg"
                            width={180}
                            height={90}
                            className="md:w-30 w-32 md:h-auto"
                            alt="Logo Wooden Street Hotel Furniture"
                        />
                    </div>
                </div>
                {currentScreen === 'mobile' && (
                    <WsStaticImage
                        className='p-2'
                                  alt="login offer image"
                                  src={'/images/feedback/cashback.png'}
                        quality={100}
                        width={410}
                        height={190}
                        key="login_offer_image"
                        
                    />)
                }
                <div className={`rounded-t-xl ${(currentScreen === 'thank' || currentScreen === 'AlreadyClaimed') ? '' : 'p-3'} `}>
                    {currentScreen === 'mobile' && (
                        <div className="">
                            <div>
                                <h2 className="text-lg md:text-2xl font-redhatMedium tracking-wide text-secondarytext">
                                    Complete your Registration
                                </h2>
                                <p className="w-24 border-b pt-4 border-secondary400" />
                            </div>
                            <div className="flex px-2 pt-8 pb-2 leading-6 text-left text-secondarytext text-lg font-redhatMedium">
                                Mobile Number
                                <p className="text-xs text-left text-red-500">*</p>
                            </div>
                            <div className="px-2">
                                <div className="mb-4">
                                    <TelephoneInput
                                        placeholder="Enter Mobile No."
                                        value={formData.telephone}
                                        onChange={handlePhoneChange}
                                        disabled={isCheckingEligibility}
                                    />
                                    {fieldErrors.telephone && (
                                        <p className="text-xs text-red-500 mt-1">{fieldErrors.telephone}</p>
                                    )}
                                </div>

                                {/* Verifying Loader */}
                                {isCheckingEligibility && (
                                    <div className="flex items-center justify-center gap-2 py-8">
                                        <svg className="animate-spin h-6 w-6" width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M8.9375 0.0107422C13.4286 0.238436 17 3.95231 17 8.5C17 13.1944 13.1944 17 8.5 17C3.95231 17 0.238436 13.4286 0.0107422 8.9375L0 8.5H1.5459C1.5459 12.3409 4.65911 15.4541 8.5 15.4541C12.3409 15.4541 15.4541 12.3409 15.4541 8.5C15.4541 4.77899 12.5322 1.74073 8.85742 1.55469L8.5 1.5459V0L8.9375 0.0107422Z" fill="#E27A34" />
                                        </svg>
                                        <span className="text-sm text-secondary700 font-redhatRegular">Verifying eligibility...</span>
                                    </div>
                                )}

                                {/* Rest of the form - only show if eligible */}
                                {showRestOfForm && (
                                    <>
                                        <div className='mb-5'>
                                            <p className='font-redhatRegular text-secondarytext tracking-wide text-sm'>
                                                Enter your Full Name <span className="text-red-500">*</span>
                                            </p>
                                            <NameInput
                                                className={`rounded-md border ${fieldErrors.firstname ? 'border-red-500' : 'border-secondary400'}`}
                                                value={formData.firstname}
                                                onChange={(value) => {
                                                    handleInputChange('firstname', value);
                                                }}
                                                placeholder="Your full name"
                                            />
                                            {fieldErrors.firstname && (
                                                <p className="text-xs text-red-500 mt-1">{fieldErrors.firstname}</p>
                                            )}
                                        </div>

                                        <div className='mb-5'>
                                            <p className='font-redhatRegular text-secondarytext tracking-wide text-sm mb-1'>
                                                Enter your Email ID <span className="text-red-500">*</span>
                                            </p>
                                            <Input
                                                type="email"
                                                placeholder="Enter your Email ID"
                                                value={formData.email}
                                                onChange={(e) => handleInputChange('email', e.target.value)}
                                                className={`w-full px-3 py-2 rounded-md border ${fieldErrors.email ? 'border-red-500' : 'border-secondary400'} focus:outline-none focus:ring-2 focus:ring-secondary200`}
                                            />
                                            {fieldErrors.email && (
                                                <p className="text-xs text-red-500 mt-1">{fieldErrors.email}</p>
                                            )}
                                        </div>

                                        <div className='mb-5 hidden'>
                                            <p className='font-redhatRegular text-secondarytext tracking-wide text-sm mb-1'>
                                                Enter your Pincode <span className="text-red-500">*</span>
                                            </p>
                                            <PincodeInput
                                                value={formData.pincode}
                                                onChange={handlePincodeChange}
                                                placeholder="Enter 6-digit pincode"
                                                className={` rounded-md border ${fieldErrors.pincode ? 'border-red-500' : 'border-secondary400'}`}
                                                name="Pin code"
                                            />
                                            {fieldErrors.pincode && (
                                                <p className="text-xs text-red-500 mt-1">{fieldErrors.pincode}</p>
                                            )}
                                        </div>

                                        <p className='font-redhatMedium text-sm text-secondarytext tracking-wide mt-8 mb-4'>
                                            Would you like to receive future offers and updates?
                                        </p>
                                        <label className="flex items-center gap-1 text-sm text-secondary600 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={notifications}
                                                onChange={(e) => setNotifications(e.target.checked)}
                                                className="accent-secondary200 mr-1 w-4 h-4"
                                            />
                                            {whatsappIconSvg}
                                            <span className="font-redhatRegular text-secondary600 tracking-wide">
                                                Yes, I would like to receive notifications
                                            </span>
                                        </label>
                                        <span className="py-2 text-xs text-left text-gray-600 tracking-wide block font-pangramregular">
                                            By continuing, I agree to the Wooden Street
                                            {" "}
                                            <button
                                                onClick={() => {
                                                    router.push('/terms-of-use');
                                                }}
                                                className="text-primaryBg font-pangrammedium"
                                            >
                                                Terms of Use
                                            </button>
                                            {" & "}
                                            <button
                                                onClick={() => {
                                                    router.push('/security-and-privacy');
                                                }}
                                                className="text-primaryBg font-pangrammedium"
                                            >
                                                Privacy Policy
                                            </button>
                                        </span>

                                        {error && (
                                            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                                                <p className="text-xs text-red-600 font-redhatRegular">{error}</p>
                                            </div>
                                        )}

                                        <ButtonComponent
                                            buttonName={loading ? 'Please wait...' : 'Claim Now'}
                                            onClick={handleContinue}
                                            className={`mt-6 w-full ${shake ? 'animate-shake' : ''}`}
                                            disabled={loading}
                                        />
                                    </>
                                )}

                                {!showRestOfForm && (
                                    <>
                                        {error && (
                                            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                                                <p className="text-xs text-red-600 font-redhatRegular">{error}</p>
                                            </div>
                                        )}
                                        <ButtonComponent
                                            buttonName="Claim Now"
                                            className={`mt-6 w-full ${shake ? 'animate-shake' : ''}`}
                                            onClick={() => setShake(prev => !prev)}
                                        />
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                    {currentScreen === 'otp' && <OtpStep setCurrentScreen={setCurrentScreen} formData={formData} setFormData={setFormData} />}
                    {currentScreen === 'thank' && <ThankYouStep />}
                    {currentScreen === 'AlreadyClaimed' && <AlreadyClaimedStep />}
                </div>
            </div>
        </div>
    );
}