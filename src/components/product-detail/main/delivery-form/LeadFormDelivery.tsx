'use client';
import React, { useEffect, useState } from 'react';
import styles from '@/components/product-detail/main/delivery-form/style.module.scss';
import { z } from 'zod';
import { getCookie, setCookie } from 'cookies-next';
import { addPincodeLead } from '@/store/features/crmSlice';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';

const leadSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    mobile: z.string().regex(/^\d{10}$/, 'Mobile number must be 10 digits'),
    productId: z.number(),
    categoryId: z.number(),
});

interface Props {
    productId: string;
    categoryId: string;
    pincode: string;
}

interface FormDataProps {
    name: string;
    mobile: string;
    productId: string;
    categoryId: string;
}

export default function LeadFormDelivery({ productId, categoryId, pincode }: Props) {
    const dispatch = useDispatch<AppDispatch>();

    const [formData, setFormData] = useState<FormDataProps>({
        name: '',
        mobile: '',
        productId,
        categoryId,
    });

    const [errors, setErrors] = useState<Partial<Record<keyof FormDataProps, string>>>({});
    const [leadFormDeliveryShow, setLeadFormDeliveryShow] = useState(true);
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        const mobile = getCookie('leadIdjourMob')?.toString() || '';
        setFormData((prev) => ({
            ...prev,
            mobile,
            productId,
            categoryId,
        }));
    }, [productId, categoryId]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        if (name === 'mobile' && !/^\d{0,10}$/.test(value)) return;

        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async () => {
        const validation = leadSchema.safeParse(formData);
        if (validation.success) {
            const leadIdApi: any = await dispatch(addPincodeLead({ ...formData, pincode }));
            const leadId = leadIdApi?.payload?.data?.data?.leadId;
            setIsSubmitted(true);
            if (leadId) {
                setCookie('leadIdjour', leadId, {
                    maxAge: 86400, // 1 day
                    path: '/',
                });

                setCookie('leadIdjourMob', formData.mobile, {
                    maxAge: 86400,
                    path: '/',
                });
            }
        } else {
            const fieldErrors: typeof errors = {};
            validation.error.errors.forEach((err) => {
                const field = err.path[0] as keyof FormDataProps;
                fieldErrors[field] = err.message;
            });
            setErrors(fieldErrors);
        }
    };

    if (!leadFormDeliveryShow) return null;

    if (isSubmitted) {
        return (
            <div className={styles['deliver-tooltip']}>
                <div className={styles.available}>
                    <span>Thank you for submitting your details!</span>
                </div>
            </div>
        );
    }

    return (
        <div className={styles['deliver-tooltip']}>
            <p className={`${styles.pinError} md:px-0 px-3`}>Delivery option not available on requested area.</p>
            <div className={`${styles.available} px-3 pt-4 md:px-0`}>
                <div className={styles.flexBox}>
                    <div
                        className={`${styles.field} ${formData.name.length > 0 ? styles['field--not-empty'] : ''
                            }`}
                    >
                        <label className={styles.field__label}>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            className={`${errors.name ? styles['text-error'] : ''} ${styles.field__input}`}
                            onChange={handleChange}
                        />
                        {errors.name && <div className={`text-red-400`}>{errors.name}</div>}
                    </div>

                    <div
                        className={`${styles.field} ${formData.mobile.length > 0 ? styles['field--not-empty'] : ''
                            }`}
                    >
                        <label className={styles.field__label}>Mobile No.</label>
                        <input
                            type="text"
                            name="mobile"
                            placeholder="Mobile No."
                            value={formData.mobile}
                            maxLength={10}
                            className={`${errors.mobile ? styles['text-error'] : ''} ${styles.field__input}`}
                            onChange={handleChange}
                        />
                        {errors.mobile && <div className={`text-red-400`}>{errors.mobile}</div>}
                    </div>
                </div>

                <button
                    onClick={handleSubmit}
                    className={`${styles.btnsubmit} ${styles.Buybtn} ${styles.pincheckform}`}
                >
                    Submit
                </button>
                <button
                    onClick={() => setLeadFormDeliveryShow(false)}
                    className={`${styles.cancel} ${styles['close-btn']} ${styles.close}`}
                >
                    Cancel
                </button>
            </div>
        </div>
    );
}
