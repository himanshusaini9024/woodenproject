// LoginScreen.tsx
import WsStaticImage from '@/components/common/WsStaticImage';
import { Input } from '@/components/ui/input';
import {
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import type { FormData } from '@/layout/components/auth/LoginNew';
import { setLoginModalState } from '@/store/modal/loginNewModalSlice';
import { phoneRegex } from '@/utils/commonValidations';
import React, { Dispatch, SetStateAction, useState } from 'react';
import { useDispatch } from 'react-redux';
import { z } from 'zod';
import Social from '../login-modal/social';
import ButtonComponent, { OrSeparator } from './CommonAuthUi';
import { useRouter } from 'next/router';

interface LoginScreenProps {
    showSocials?: boolean;
    formData: FormData;
    setFormData: Dispatch<SetStateAction<FormData>>;
    onContinue: () => void;
    error?: string;
    loading?: boolean;
    selectedBanner?: any;
}

// Zod schema for phone number validation
export const phoneSchema = z.string().refine((val) => phoneRegex.test(val), {
    message: 'Please enter a valid 10-digit mobile number',
});

export default function LoginScreen({
    showSocials,
    formData,
    setFormData,
    onContinue,
    error: parentError,
    loading,
    selectedBanner,
}: LoginScreenProps) {
    const [error, setError] = useState<string>('');
    const dispatch = useDispatch();
    const router = useRouter();
    return (
        <SheetHeader className="-mt-[10px]">
            {selectedBanner && (
                <WsStaticImage
                    src={selectedBanner.mobile_image_url}
                    alt={selectedBanner.title}
                    width={410}
                    height={190}
                    quality={75}
                    className="block md:hidden"
                />
            )}

            <SheetTitle className="px-2 pt-8 pb-2 leading-6 text-left text-secondarytext text-lg font-pangrammedium font-medium">
                Login or Signup
            </SheetTitle>
            <SheetDescription className="px-2">
                <div className="mb-4">
                    <div className="flex border border-gray-300 rounded">
                        {formData.telephone.length != 0 && <span className="px-3 pt-3.5">+91</span>}
                        <Input
                            id='login-mobile'
                            type="tel"
                            name="mobile"
                            placeholder="Enter Mobile No."
                            value={formData.telephone}
                            onChange={(e) => {
                                const onlyDigits = e.target.value.replace(/\D/g, '');
                                if (onlyDigits.length <= 10) {
                                    setFormData((prev) => ({ ...prev, telephone: onlyDigits }));
                                    setError(''); // clear on input
                                }
                            }}
                            onKeyUp={() => {
                                if (formData.telephone.length === 10) {
                                    const validation = phoneSchema.safeParse(formData.telephone);
                                    if (!validation.success) {
                                        setError(validation.error.issues[0].message);
                                    } else {
                                        setError(''); // valid number
                                    }
                                }
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    e.preventDefault();
                                    onContinue();
                                }
                            }}
                            className="border-0 flex-1 text-secondarytext"
                        />
                    </div>
                    {(error || parentError) && (
                        <p className="text-red-500 text-left text-sm mt-1">{error || parentError}</p>
                    )}
                </div>

                <span className="py-2 text-xs text-left text-gray-600 tracking-wide block font-pangramregular">
                    By continuing, I agree to the Wooden Street
                    {" "}
                    <button
                        onClick={() => {
                            dispatch(setLoginModalState(false));
                            router.push('/terms-of-use');
                        }}
                        className="text-primaryBg font-pangrammedium"
                    >
                        Terms of Use
                    </button>
                    {" & "}
                    <button
                        onClick={() => {
                            dispatch(setLoginModalState(false));
                            router.push('/security-and-privacy');
                        }}
                        className="text-primaryBg font-pangrammedium"
                    >
                        Privacy Policy
                    </button>
                </span>

                <ButtonComponent
                    buttonName={loading ? 'Please wait...' : 'CONTINUE'}
                    onClick={onContinue}
                    disabled={loading || !!error || formData.telephone.length !== 10}
                />

                {showSocials && (
                    <>
                        <OrSeparator />
                        <Social newLoginModal={true} />
                    </>
                )}
            </SheetDescription>
        </SheetHeader>
    );
}
