'use client';

import React, { useEffect, useRef, useState } from 'react';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { Input } from '@/components/ui/input';
import { AppDispatch, RootState } from '@/store';
import { getCookie } from '@/utils/common';
import LottieAlert from '@/components/LottieAlert';
import { setCookie } from 'cookies-next';
import { setStorePincode } from '@/store/features/storeLocationSlice';
import { fetchStateAndCity } from '@/store/features/commonSlice';
import { closeStoreVisitModal } from '@/store/modal/storeVisitModalContainerSlice';
import { storeVisit } from '@/store/features/crmSlice';
import ButtonComponent from '@/layout/components/auth/CommonAuthUi';

const schema = z.object({
    mobile: z.string().regex(/^[6-9][0-9]{9}$/, { message: 'Please enter a valid 10-digit mobile number' }),
    pincode: z.string().regex(/^[1-9][0-9]{5}$/, { message: 'Please enter a valid 6-digit pincode' }),
});

type FormData = z.infer<typeof schema>;

const initialValues: FormData = {
    mobile: '',
    pincode: getCookie('pincode') || '',
};


export default function VisitStoreModal() {
    const dispatch = useDispatch<AppDispatch>();
    const [formData, setFormData] = useState<FormData>(initialValues);
    const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
    const [loading, setLoading] = useState(false);
    const [isDisabled, setDisabled] = useState(false);
    const [isSubmit, setSubmit] = useState(false);
    const [serverError, setServerError] = useState('');
    const [city, setCity] = useState("");
    const [pincodeValidated, setPincodeValidated] = useState(false);
    const [pincodeValidating, setPincodeValidating] = useState(false);
    const { leadsourceId, notes } = useSelector(
        (state: RootState) => state.storeVisitModal
    );
    const debounce = (func: any, wait: number) => {
        let timeout: NodeJS.Timeout;
        return function (...args: any[]) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func(...args), wait);
        };
    };

    useEffect(() => {
        if (formData.pincode && formData.pincode.length === 6 && /^\d{6}$/.test(formData.pincode)) {
            checkPincode(formData.pincode)
        }
    }, [])
    const checkPincode = async (pin: string) => {
        setErrors(prev => ({ ...prev, pincode: "" }));
        setCity("");
        setPincodeValidated(false);

        if (pin.length !== 6 || !/^\d{6}$/.test(pin)) {
            setErrors(prev => ({ ...prev, pincode: "Please enter a valid 6-digit pincode" }));
            return false;
        }

        setPincodeValidating(true);
        try {
            const response: any = await dispatch(fetchStateAndCity(pin));
            const data = response?.payload?.data?.result;
            if (response?.payload?.code === 200 && data?.city && data?.state) {
                setCity(`${data.city}, ${data.state}`);
                setCookie("city", data.city);
                setCookie("pincode", data.postcode);
                dispatch(setStorePincode(data.postcode));
                setPincodeValidated(true);
                return true;
            } else {
                setErrors(prev => ({ ...prev, pincode: "Invalid pincode. Please check and try again." }));
                return false;
            }
        } catch (err: any) {
            setErrors(prev => ({ ...prev, pincode: err.message }));
            return false;
        } finally {
            setPincodeValidating(false);
        }
    };

    const debouncedPincodeCheck = useRef(debounce(checkPincode, 500)).current;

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

        if (key === 'mobile') {
            value = value.replace(/[^0-9]/g, '').slice(0, 10);
        } else if (key === 'pincode') {
            value = value.replace(/[^0-9]/g, '').slice(0, 6);
            setFormData((prev) => ({ ...prev, [key]: value }));
            setPincodeValidated(false);
            setCity("");
            if (value.length === 6) {
                debouncedPincodeCheck(value);
            }
            return;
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
            const currentDate = new Date().toISOString().split('T')[0];

            const parseData = {
                ...parsed,
                leadsourceId: leadsourceId ?? null,
                notes: notes ?? null,
                date: currentDate,
                city: getCookie('city'),
            }
            const response: any = await dispatch(
                storeVisit(parseData)
            );

            if (response?.payload?.code === 200 || response?.code === 200) {
                setSubmit(true);
                setFormData(initialValues);
                setTimeout(() => {
                    setSubmit(false);
                    dispatch(closeStoreVisitModal());
                }, 6000);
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
        <div className={`w-full`}>
            <div className={`bg-white rounded-2xl w-full`}>
                {isSubmit ? (
                    <div className="flex flex-col justify-center items-center text-center py-5 md:py-0 w-full">
                        <LottieAlert src="/lottiefiles/tick.json" className="w-16 h-16 mb-4" />
                        <p className="text-font20 font-pangrammedium text-secondarytext mb-2">Thank you!</p>
                        <p className="text-font14 text-secondary600 font-pangramregular">
                            Thank you! We've received your request. Our store team will connect with you shortly.
                        </p>
                    </div>
                ) :
                    (<>
                        <div className="mb-5 md:mb-8">
                            <p className="hidden md:block font-pangrammedium text-font20 md:text-font24 text-secondarytext mb-1">
                                Schedule Your Store Visit
                            </p>
                            <p className="hidden md:block text-left text-font13 md:text-font14 text-secondary600 font-pangramregular mb-4 tracking-wide">
                                Plan Your Visit for Personalized Shopping and Shopping Special Deals !
                            </p>
                            <span className="hidden md:block w-20 border border-primaryBg"></span>
                        </div>

                        <form onSubmit={handleSubmit} noValidate>
                            {/* Mobile */}
                            <div className="mb-5">
                                <Input
                                    type="tel"
                                    placeholder="Mobile No."
                                    value={formData.mobile}
                                    maxLength={10}
                                    onChange={(e) => handleChange('mobile', e.target.value)}
                                    onKeyUp={(e) => handleKeyUp('mobile', e.currentTarget.value)}
                                    className='h-12'
                                />
                                {errors.mobile && (
                                    <p className="text-font11 text-left font-pangramregular tracking-wide text-dangerColor mt-1">
                                        {errors.mobile}
                                    </p>
                                )}
                            </div>
                            {/* Pincode */}
                            <div className="mb-5">
                                <Input
                                    type="text"
                                    placeholder="Pincode"
                                    value={formData.pincode}
                                    onChange={(e) => handleChange('pincode', e.target.value)}
                                    onKeyUp={(e) => handleKeyUp('pincode', e.currentTarget.value)}
                                    className='h-12'
                                />
                                {errors.pincode && (
                                    <p className="text-font11 text-left font-pangramregular tracking-wide text-dangerColor mt-1">
                                        {errors.pincode}
                                    </p>
                                )}

                                {pincodeValidating && (
                                    <p className="text-xs text-left text-secondary700 mt-1">Validating pincode...</p>
                                )}
                                {city && pincodeValidated && (
                                    <p className="text-xs text-left mt-2 text-primaryBg">{city}</p>
                                )}
                            </div>

                            {/* Server Error */}
                            {serverError && (
                                <p className="text-font12 text-left font-pangramregular tracking-wide text-dangerColor mb-3">
                                    {serverError}
                                </p>
                            )}

                            {/* Button */}
                            <ButtonComponent
                                type="submit"
                                className="w-full !m-0 !py-6"
                                buttonName={isSubmit ? 'Success!' : loading ? 'Please wait...' : 'Schedule Now'}
                                disabled={isDisabled || !pincodeValidated || Object.values(errors).some(Boolean)}
                            />
                        </form>
                    </>)}
            </div>
        </div>
    );
}
