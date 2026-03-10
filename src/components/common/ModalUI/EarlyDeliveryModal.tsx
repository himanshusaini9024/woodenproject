import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Sheet, SheetContent, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTrigger } from '@/components/ui/dialog';
import { useMediaQuery } from '@react-hook/media-query';
import NameInput from '../NameInput';
import TelephoneInput from '../TelephoneInput';
import z from 'zod';
import ButtonComponent from '@/layout/components/auth/CommonAuthUi';
import { addPriseDropLeads } from '@/store/features/crmSlice';
import { AppDispatch } from '@/store';
import LottieAlert from '@/components/LottieAlert';
export default function EarlyDeliveryModal({ productId }: any) {
    const dispatch = useDispatch<AppDispatch>();
    const [isOpen, setIsOpen] = useState(false);
    const isMobile = useMediaQuery('(max-width: 768px)');

    const [formData, setFormData] = useState({
        firstname: '',
        telephone: '',
        price: '',
    });

    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [shake, setShake] = useState(false);
    const [showThank, setShowThank] = useState(false);

    // ✅ Validation schema
    const formSchema = z.object({
        firstname: z
            .string()
            .min(2, 'Name must be at least 2 characters')
            .regex(/^[a-zA-Z\s]+$/, 'Name is required'),
        telephone: z
            .string()
            .regex(/^[6-9]\d{9}$/, 'Enter valid 10 digit mobile number starting with 6-9'),
    });

    const handleOpenChange = (open: boolean) => setIsOpen(open);

    const handleInputChange = (key: string, value: string) => {
        setFormData((prev) => ({ ...prev, [key]: value }));
    };


    const resetForm = () => {
        setFormData({
            firstname: '',
            telephone: '',
            price: '',
        });
        setError('');
    };

    const handleSubmit = async () => {
        const validation = formSchema.safeParse(formData);
        if (!validation.success) {
            setShake(true);
            setTimeout(() => setShake(false), 400);
            const firstError = validation.error.issues[0];
            setError(firstError.message);
            return;
        }

        setError('');
        setLoading(true);

        const post = {
            ...formData,
            productId,
            categoryId: 0,
            leadbaseprice: 0,
            type: 109,
        };

        await dispatch(addPriseDropLeads(post))
            .then((res: any) => {
                if (res?.payload?.code === 200) {
                    resetForm();
                    setShowThank(true);  // ✅ show immediately

                    // ⏳ after 2.5s close the modal & hide thankyou
                    setTimeout(() => {
                        setShowThank(false);
                        setIsOpen(false);
                    }, 2500);
                } else {
                    setError(res?.error?.message || 'Something went wrong!!');
                }
            })
            .catch((error: any) => {
                setError(error.message || 'Something went wrong!!');
            })
            .finally(() => {
                setLoading(false);
            });
    };


    const FormContent = (
        <>
            <div>
                <p className="flex gap-2 font-pangrammedium text-font20 md:text-font24 text-secondarytext mb-1">
                    {/* <Truck className="w-6 h-6 text-primaryBg animate-bounce" /> */}
                    <svg className='text-primaryBg animate-bounce' width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <mask id="mask0_29212_5270" maskUnits="userSpaceOnUse" x="0" y="6" width="23" height="17">
                            <path d="M4.45787 8.65114L3.54811 8.11787L3.04672 6.92597C2.5553 6.91551 1.54108 6.90087 1.41561 6.92597C1.25877 6.95733 0.317745 8.87075 0.223642 9.05896C0.129539 9.24716 0.00390625 12.5408 0.00390625 12.7917V17.4968C0.00390625 17.8419 1.07023 21.5746 1.22706 21.8255C1.3839 22.0765 4.45787 22.7038 4.70886 22.7038C4.95985 22.7038 10.5119 22.9861 11.0451 22.9861C11.5784 22.9861 18.7615 23.0175 19.7966 22.9861C20.6248 22.9611 21.9192 20.5918 22.4629 19.4102C22.442 18.4379 22.3813 16.399 22.3061 16.0226C22.2119 15.552 21.5846 11.3488 21.5846 11.1292C21.5846 10.9096 19.3261 8.40027 19.1066 8.40027C18.9309 8.40027 17.5486 7.98204 16.8795 7.77292H14.0564L12.6448 8.40027L12.2371 9.40404L11.3588 11.5998L9.22579 13.67H8.22203L5.58715 10.6901L5.02254 9.40404L4.45787 8.65114Z" fill="#e37a34" />
                        </mask>
                        <g mask="url(#mask0_29212_5270)">
                            <path d="M3.40186 19.1676H1.6137C1.424 19.1676 1.24206 19.1001 1.10793 18.9801C0.973795 18.8602 0.898438 18.6974 0.898438 18.5277V9.57001C0.898438 9.40031 0.973795 9.23757 1.10793 9.11758C1.24206 8.99758 1.424 8.93018 1.6137 8.93018H15.2037V17.5052" stroke="#e37a34" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M20.3218 13.4091H15.2031V10.21H18.6089C18.7368 10.21 18.8618 10.2483 18.9677 10.32C19.0736 10.3917 19.1555 10.4934 19.203 10.6122L20.3218 13.4091Z" stroke="#e37a34" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M1.42188 15.3286L15.2047 15.3286" stroke="#e37a34" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M16.1636 21.0871C17.2237 21.0871 18.0832 20.2276 18.0832 19.1676C18.0832 18.1074 17.2237 17.248 16.1636 17.248C15.1035 17.248 14.2441 18.1074 14.2441 19.1676C14.2441 20.2276 15.1035 21.0871 16.1636 21.0871Z" stroke="#e37a34" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M14.244 19.1675L7.63867 19.1675" stroke="#e37a34" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M15.2031 17.5054V13.4092H20.3218V18.5279C20.3218 18.6976 20.2544 18.8603 20.1344 18.9803C20.0144 19.1003 19.8516 19.1677 19.682 19.1677H18.0824" stroke="#e37a34" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M5.59336 21.0871C6.65349 21.0871 7.51287 20.2276 7.51287 19.1676C7.51287 18.1074 6.65349 17.248 5.59336 17.248C4.53322 17.248 3.67383 18.1074 3.67383 19.1676C3.67383 20.2276 4.53322 21.0871 5.59336 21.0871Z" stroke="#e37a34" stroke-linecap="round" stroke-linejoin="round" />
                        </g>
                        <path d="M12.6252 7.09654C12.6252 10.7127 8.5343 13.5252 8.5343 13.5252C8.5343 13.5252 4.44336 10.7127 4.44336 7.09654C4.44336 6.03092 4.87437 5.00895 5.64157 4.25544C6.40877 3.50193 7.44931 3.07861 8.5343 3.07861C9.61928 3.07861 10.6598 3.50193 11.427 4.25544C12.1942 5.00895 12.6252 6.03092 12.6252 7.09654V7.09654Z" stroke="#e37a34" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M8.6172 9.19729C9.64519 9.19729 10.4785 8.36394 10.4785 7.33595C10.4785 6.30796 9.64519 5.47461 8.6172 5.47461C7.58921 5.47461 6.75586 6.30796 6.75586 7.33595C6.75586 8.36394 7.58921 9.19729 8.6172 9.19729Z" stroke="#e37a34" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                    Early Delivery Request
                </p>
                <p className="text-left text-font13 md:text-font14 text-secondary600 font-pangramregular mb-4 tracking-wide">
                    Share your contact details, and we'll check early delivery options for you






                </p>
                <span className="w-20 border border-primaryBg block mb-4"></span>
            </div>

            <NameInput
                value={formData.firstname}
                onChange={(value) => handleInputChange('firstname', value)}
            />

            <TelephoneInput
                value={formData.telephone}
                onChange={(value) => handleInputChange('telephone', value)}
            />

            {error && <p className="text-xs text-red-500 mt-2 text-left">{error}</p>}

            <ButtonComponent
                buttonName={
                    loading ? (
                        'Submitting your alert...'
                    ) : (
                        <>
                            Get Early Delivery
                        </>
                    )
                }
                onClick={handleSubmit}
                className={`mt-6 w-full ${shake ? 'animate-shake' : ''}`}
                disabled={loading}
            />
        </>
    );

    const thankyou = (
        <div className="bg-white rounded-2xl w-full max-w-md p-6">
            <div className="flex flex-col justify-center items-center text-center py-5 md:py-0 w-full">
                <LottieAlert src="/lottiefiles/tick.json" className="w-16 h-16 mb-4" />
                <p className="text-2xl font-pangrammedium text-secondarytext mb-2">
                    Request Submitted!
                </p>
                <p className="text-font14 text-secondary600 font-pangramregular">
                    You’re all set! Our sales executive will contact you shortly.
                </p>
            </div>
            <div className="mt-6 space-y-4"></div>
        </div>
    );
    return (
        <>
            {isMobile ? (
                <Sheet open={isOpen} onOpenChange={handleOpenChange} modal>
                    <SheetTrigger className="text-secondarytext font-pangramregular">

                        <div className="flex items-center justify-start gap-2 text-sm mb-2 px-3 md:px-0">
                            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <mask id="mask0_29212_5270" maskUnits="userSpaceOnUse" x="0" y="6" width="23" height="17">
                                    <path d="M4.45787 8.65114L3.54811 8.11787L3.04672 6.92597C2.5553 6.91551 1.54108 6.90087 1.41561 6.92597C1.25877 6.95733 0.317745 8.87075 0.223642 9.05896C0.129539 9.24716 0.00390625 12.5408 0.00390625 12.7917V17.4968C0.00390625 17.8419 1.07023 21.5746 1.22706 21.8255C1.3839 22.0765 4.45787 22.7038 4.70886 22.7038C4.95985 22.7038 10.5119 22.9861 11.0451 22.9861C11.5784 22.9861 18.7615 23.0175 19.7966 22.9861C20.6248 22.9611 21.9192 20.5918 22.4629 19.4102C22.442 18.4379 22.3813 16.399 22.3061 16.0226C22.2119 15.552 21.5846 11.3488 21.5846 11.1292C21.5846 10.9096 19.3261 8.40027 19.1066 8.40027C18.9309 8.40027 17.5486 7.98204 16.8795 7.77292H14.0564L12.6448 8.40027L12.2371 9.40404L11.3588 11.5998L9.22579 13.67H8.22203L5.58715 10.6901L5.02254 9.40404L4.45787 8.65114Z" fill="#D9D9D9" />
                                </mask>
                                <g mask="url(#mask0_29212_5270)">
                                    <path d="M3.40186 19.1676H1.6137C1.424 19.1676 1.24206 19.1001 1.10793 18.9801C0.973795 18.8602 0.898438 18.6974 0.898438 18.5277V9.57001C0.898438 9.40031 0.973795 9.23757 1.10793 9.11758C1.24206 8.99758 1.424 8.93018 1.6137 8.93018H15.2037V17.5052" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M20.3218 13.4091H15.2031V10.21H18.6089C18.7368 10.21 18.8618 10.2483 18.9677 10.32C19.0736 10.3917 19.1555 10.4934 19.203 10.6122L20.3218 13.4091Z" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M1.42188 15.3286L15.2047 15.3286" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M16.1636 21.0871C17.2237 21.0871 18.0832 20.2276 18.0832 19.1676C18.0832 18.1074 17.2237 17.248 16.1636 17.248C15.1035 17.248 14.2441 18.1074 14.2441 19.1676C14.2441 20.2276 15.1035 21.0871 16.1636 21.0871Z" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M14.244 19.1675L7.63867 19.1675" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M15.2031 17.5054V13.4092H20.3218V18.5279C20.3218 18.6976 20.2544 18.8603 20.1344 18.9803C20.0144 19.1003 19.8516 19.1677 19.682 19.1677H18.0824" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M5.59336 21.0871C6.65349 21.0871 7.51287 20.2276 7.51287 19.1676C7.51287 18.1074 6.65349 17.248 5.59336 17.248C4.53322 17.248 3.67383 18.1074 3.67383 19.1676C3.67383 20.2276 4.53322 21.0871 5.59336 21.0871Z" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                </g>
                                <path d="M12.6252 7.09654C12.6252 10.7127 8.5343 13.5252 8.5343 13.5252C8.5343 13.5252 4.44336 10.7127 4.44336 7.09654C4.44336 6.03092 4.87437 5.00895 5.64157 4.25544C6.40877 3.50193 7.44931 3.07861 8.5343 3.07861C9.61928 3.07861 10.6598 3.50193 11.427 4.25544C12.1942 5.00895 12.6252 6.03092 12.6252 7.09654V7.09654Z" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M8.6172 9.19729C9.64519 9.19729 10.4785 8.36394 10.4785 7.33595C10.4785 6.30796 9.64519 5.47461 8.6172 5.47461C7.58921 5.47461 6.75586 6.30796 6.75586 7.33595C6.75586 8.36394 7.58921 9.19729 8.6172 9.19729Z" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                            <p className="text-secondarytext tracking-wide text-[11px]">
                                Looking for Early Delivery? <span className='cursor-pointer text-primaryBg underline'>Click Here
                                </span>
                            </p>
                        </div>
                    </SheetTrigger>
                    <SheetContent side="bottom" className="rounded-t-xl p-4">
                        {showThank ? (
                            thankyou
                        ) : (
                            <SheetDescription>{FormContent}</SheetDescription>
                        )}
                    </SheetContent>

                </Sheet>
            ) : (
                <Dialog open={isOpen} onOpenChange={handleOpenChange}>
                    <DialogTrigger className="text-secondarytext font-pangramregular">

                        <div className="flex items-center justify-start gap-2 text-sm mb-2 px-3 md:px-0">
                            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <mask id="mask0_29212_5270" maskUnits="userSpaceOnUse" x="0" y="6" width="23" height="17">
                                    <path d="M4.45787 8.65114L3.54811 8.11787L3.04672 6.92597C2.5553 6.91551 1.54108 6.90087 1.41561 6.92597C1.25877 6.95733 0.317745 8.87075 0.223642 9.05896C0.129539 9.24716 0.00390625 12.5408 0.00390625 12.7917V17.4968C0.00390625 17.8419 1.07023 21.5746 1.22706 21.8255C1.3839 22.0765 4.45787 22.7038 4.70886 22.7038C4.95985 22.7038 10.5119 22.9861 11.0451 22.9861C11.5784 22.9861 18.7615 23.0175 19.7966 22.9861C20.6248 22.9611 21.9192 20.5918 22.4629 19.4102C22.442 18.4379 22.3813 16.399 22.3061 16.0226C22.2119 15.552 21.5846 11.3488 21.5846 11.1292C21.5846 10.9096 19.3261 8.40027 19.1066 8.40027C18.9309 8.40027 17.5486 7.98204 16.8795 7.77292H14.0564L12.6448 8.40027L12.2371 9.40404L11.3588 11.5998L9.22579 13.67H8.22203L5.58715 10.6901L5.02254 9.40404L4.45787 8.65114Z" fill="#D9D9D9" />
                                </mask>
                                <g mask="url(#mask0_29212_5270)">
                                    <path d="M3.40186 19.1676H1.6137C1.424 19.1676 1.24206 19.1001 1.10793 18.9801C0.973795 18.8602 0.898438 18.6974 0.898438 18.5277V9.57001C0.898438 9.40031 0.973795 9.23757 1.10793 9.11758C1.24206 8.99758 1.424 8.93018 1.6137 8.93018H15.2037V17.5052" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M20.3218 13.4091H15.2031V10.21H18.6089C18.7368 10.21 18.8618 10.2483 18.9677 10.32C19.0736 10.3917 19.1555 10.4934 19.203 10.6122L20.3218 13.4091Z" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M1.42188 15.3286L15.2047 15.3286" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M16.1636 21.0871C17.2237 21.0871 18.0832 20.2276 18.0832 19.1676C18.0832 18.1074 17.2237 17.248 16.1636 17.248C15.1035 17.248 14.2441 18.1074 14.2441 19.1676C14.2441 20.2276 15.1035 21.0871 16.1636 21.0871Z" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M14.244 19.1675L7.63867 19.1675" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M15.2031 17.5054V13.4092H20.3218V18.5279C20.3218 18.6976 20.2544 18.8603 20.1344 18.9803C20.0144 19.1003 19.8516 19.1677 19.682 19.1677H18.0824" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M5.59336 21.0871C6.65349 21.0871 7.51287 20.2276 7.51287 19.1676C7.51287 18.1074 6.65349 17.248 5.59336 17.248C4.53322 17.248 3.67383 18.1074 3.67383 19.1676C3.67383 20.2276 4.53322 21.0871 5.59336 21.0871Z" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                </g>
                                <path d="M12.6252 7.09654C12.6252 10.7127 8.5343 13.5252 8.5343 13.5252C8.5343 13.5252 4.44336 10.7127 4.44336 7.09654C4.44336 6.03092 4.87437 5.00895 5.64157 4.25544C6.40877 3.50193 7.44931 3.07861 8.5343 3.07861C9.61928 3.07861 10.6598 3.50193 11.427 4.25544C12.1942 5.00895 12.6252 6.03092 12.6252 7.09654V7.09654Z" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M8.6172 9.19729C9.64519 9.19729 10.4785 8.36394 10.4785 7.33595C10.4785 6.30796 9.64519 5.47461 8.6172 5.47461C7.58921 5.47461 6.75586 6.30796 6.75586 7.33595C6.75586 8.36394 7.58921 9.19729 8.6172 9.19729Z" stroke="#515151" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                            <p className="text-secondarytext tracking-wide text-[11px]">
                                Looking for Early Delivery? <span className='cursor-pointer text-primaryBg underline'>Click Here
                                </span>
                            </p>
                        </div>
                    </DialogTrigger>
                    <DialogContent className="border-0 p-6 min-w-1/2 max-h-[32rem] flex flex-col justify-center">
                        <DialogHeader>
                            {showThank ? (
                                thankyou
                            ) : (
                                <DialogDescription>{FormContent}</DialogDescription>
                            )}
                        </DialogHeader>
                    </DialogContent>

                </Dialog>
            )}
        </>
    );
}
