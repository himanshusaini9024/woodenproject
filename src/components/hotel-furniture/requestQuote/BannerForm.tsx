'use client';

import React, { useEffect, useRef, useState } from 'react';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { hotelFurnitureLead } from '@/store/features/crmSlice';
import { closeRequestQuoteModal } from '@/store/modal/requestQuoteModalSlice';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import WsButton from '@/components/common/WsButton';
import { AppDispatch, RootState } from '@/store';
import { getFirstNameAndLastName } from '@/utils/common';
import LottieAlert from '@/components/LottieAlert';

const schema = z.object({
    firstname: z
        .string()
        .min(1, { message: 'Please provide your name' })
        .refine((val) => !val.startsWith(' '), { message: 'Name cannot start with a space' }),
    mobile: z
        .string()
        .regex(/^[6-9][0-9]{9}$/, { message: 'Please enter a valid 10-digit mobile number' }),
    notes: z
        .string()
        .min(1, { message: 'Please enter your message' })
        .refine((val) => !val.startsWith(' '), { message: 'Message cannot start with a space' }),
});

type FormData = z.infer<typeof schema>;

const initialValues: FormData = {
    firstname: '',
    mobile: '',
    notes: '',
};

interface BannerFormProps {
    isModal?: boolean;
}

export default function BannerForm({ isModal = true }: BannerFormProps) {
    const dispatch = useDispatch<AppDispatch>();
    const [formData, setFormData] = useState<FormData>(initialValues);
    const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
    const [loading, setLoading] = useState(false);
    const [isDisabled, setDisabled] = useState(false);
    const [isSubmit, setSubmit] = useState(false);
    const [serverError, setServerError] = useState('');
    const nameInputRef = useRef<HTMLInputElement>(null);
    const { title: reduxTitle, subtitle: reduxSubtitle, cta: reduxCta } = useSelector(
        (state: RootState) => state.requestQuoteModal
    );

    const title = isModal && reduxTitle || "Redefine Hotel Interior";
    const subtitle = isModal && reduxSubtitle || "Luxury That Lasts";
    const cta = isModal && reduxCta || "Get Free Consultation";
    useEffect(() => {
        nameInputRef.current?.focus();
    }, []);


    const validateField = (key: keyof FormData, value: string) => {
        try {
            schema.shape[key].parse(value);
            setErrors((prev) => ({ ...prev, [key]: '' }));
        } catch (e: any) {
            setErrors((prev) => ({ ...prev, [key]: e.errors?.[0]?.message || 'Invalid input' }));
        }
    };

    const handleChange = (key: keyof FormData, value: string) => {
        value = value.replace(/^\s+/, '');
        if (key === 'firstname') {
            value = value.replace(/[^a-zA-Z ]/g, '');
        } else if (key === 'mobile') {
            value = value.replace(/[^0-9]/g, '').slice(0, 10);
        }

        setFormData((prev) => ({ ...prev, [key]: value }));
    };

    const handleKeyUp = (key: keyof FormData, value: string) => {
        validateField(key, value);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setServerError('');
        try {
            const parsed = schema.parse(formData);
            setLoading(true);
            setDisabled(true);

            const { firstname, lastname } = getFirstNameAndLastName(parsed.firstname);

            const response: any = await dispatch(
                hotelFurnitureLead({ ...parsed, sourceId: 40, firstname, lastname })
            );

            if (response?.payload?.code === 200 || response?.code === 200) {
                setSubmit(true);
                setFormData(initialValues);
                setTimeout(() => {
                    setSubmit(false);
                    dispatch(closeRequestQuoteModal());
                }, 4000);
            } else {
                throw new Error('Submission failed');
            }
        } catch (err: any) {
            if (err?.errors) {
                const fieldErrors: Partial<Record<keyof FormData, string>> = {};
                err.errors.forEach((e: any) => {
                    const field = e.path[0] as keyof FormData;
                    if (field in formData) {
                        fieldErrors[field] = e.message;
                    }
                });
                setErrors(fieldErrors);
            } else {
                setServerError('Something went wrong. Please try again later.');
            }
        } finally {
            setLoading(false);
            setTimeout(() => setDisabled(false), 8000);
        }
    };

    return (
        <div className={`${isModal ? 'w-full' : 'hidden md:flex md:absolute top-0 left-14 right-0 bottom-0 justify-start items-center align-middle'}`}>
            <div className={`${isModal ? 'bg-white rounded-2xl w-full' : 'bg-white p-5 md:px-8 md:py-8 rounded-2xl w-full md:w-1/4'}`}>
                {isSubmit ? (
                    <div className="flex flex-col justify-center items-center text-center w-full">
                        <LottieAlert src="/lottiefiles/tick.json" className="w-16 h-16 mb-4" />
                        <p className="text-font20 font-pangrammedium text-secondarytext mb-2">Thank you!</p>
                        <p className="text-font14 text-secondary600 font-pangramregular">
                            Your request has been submitted successfully. Our team will connect shortly.
                        </p>
                    </div>
                ) :
                    (<>
                        <div className="mb-4 md:mb-8">
                            <p className="hidden md:block font-pangrammedium text-font20 md:text-font24 text-secondarytext mb-1">
                                {title}
                            </p>
                            <p className="hidden md:block text-left text-sm md:text-font16 text-secondary600 font-pangramregular mb-3 tracking-wide">
                                {subtitle}
                            </p>
                            <span className="hidden md:block w-20 border border-primaryBg"></span>
                        </div>

                        <form onSubmit={handleSubmit} noValidate>
                            {/* Name */}
                            <div className="mb-4">
                                <Input
                                    ref={nameInputRef}
                                    type="text"
                                    placeholder="Full Name"
                                    value={formData.firstname}
                                    onChange={(e) => handleChange('firstname', e.target.value)}
                                    onKeyUp={(e) => handleKeyUp('firstname', e.currentTarget.value)}
                                />
                                {errors.firstname && (
                                    <p className="text-font11 text-left font-pangramregular tracking-wide text-dangerColor mt-1">
                                        {errors.firstname}
                                    </p>
                                )}
                            </div>

                            {/* Mobile */}
                            <div className="mb-4">
                                <Input
                                    type="tel"
                                    placeholder="Mobile No."
                                    value={formData.mobile}
                                    maxLength={10}
                                    onChange={(e) => handleChange('mobile', e.target.value)}
                                    onKeyUp={(e) => handleKeyUp('mobile', e.currentTarget.value)}
                                />
                                {errors.mobile && (
                                    <p className="text-font11 text-left font-pangramregular tracking-wide text-dangerColor mt-1">
                                        {errors.mobile}
                                    </p>
                                )}
                            </div>

                            {/* Notes */}
                            <div className="mb-4">
                                <Textarea
                                    placeholder="Enter Message Here"
                                    className='resize-none' 
                                    value={formData.notes}
                                    onChange={(e) => handleChange('notes', e.target.value)}
                                    onKeyUp={(e) => handleKeyUp('notes', e.currentTarget.value)}
                                />
                                {errors.notes && (
                                    <p className="text-font11 text-left font-pangramregular tracking-wide text-dangerColor mt-1">
                                        {errors.notes}
                                    </p>
                                )}
                            </div>

                            {/* Server Error */}
                            {serverError && (
                                <p className="text-font12 text-left font-pangramregular tracking-wide text-dangerColor mb-3">
                                    {serverError}
                                </p>
                            )}

                            {/* Button */}
                            <WsButton
                                type="submit"
                                className="btn btn-primary w-full !m-0"
                                isLoading={loading}
                                disabled={isDisabled}
                            >
                                {isSubmit ? 'Success!' : loading ? 'Please wait...' : cta}
                            </WsButton>
                        </form>
                    </>)}
            </div>
        </div>
    );
}
