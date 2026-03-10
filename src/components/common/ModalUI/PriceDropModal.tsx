import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Sheet, SheetContent, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTrigger } from '@/components/ui/dialog';
import { useMediaQuery } from '@react-hook/media-query';
import { Timer } from 'lucide-react';
import NameInput from '../NameInput';
import TelephoneInput from '../TelephoneInput';
import z from 'zod';
import ButtonComponent from '@/layout/components/auth/CommonAuthUi';
import { addPriseDropLeads } from '@/store/features/crmSlice';
import { AppDispatch } from '@/store';
import LottieAlert from '@/components/LottieAlert';
import { Input } from '@/components/ui/input';

export default function PriceDropModal({ leadbaseprice, productId, categoryId }: any) {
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
        price: z
            .string()
            .refine((val) => {
                const num = Number(val);
                if (isNaN(num)) return false;
                const min = leadbaseprice * 0.7;
                const max = leadbaseprice * 1.3;
                return num >= min && num <= max;
            }, {
                message: `Target price must be within ±30% of ₹${leadbaseprice}`,
            }),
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
            categoryId,
            leadbaseprice: leadbaseprice,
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
                    <Timer className="w-6 h-6 text-primaryBg animate-bounce" />
                    Price Drop Alert
                </p>
                <p className="text-left text-font13 md:text-font14 text-secondary600 font-pangramregular mb-4 tracking-wide">
                    Be the first to know when the price of this product drops!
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

            <Input
                type="number"
                placeholder="Enter your target price"
                value={formData.price}
                onChange={(e) => handleInputChange('price', e.target.value)}
                className="mt-3 w-full border rounded px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primaryBg"
            />

            {error && <p className="text-xs text-red-500 mt-2 text-left">{error}</p>}

            <ButtonComponent
                buttonName={
                    loading ? (
                        'Submitting your alert...'
                    ) : (
                        <>
                            Notify Me!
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
                    Thank you!
                </p>
                <p className="text-font14 text-secondary600 font-pangramregular">
                    You’re all set! We’ll notify you the moment the price drops for this product.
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
                        Price Drop, <span className="text-primaryBg font-pangrammedium underline">Notify Me!</span>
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
                        Price Drop, <span className="text-primaryBg font-pangrammedium underline">Notify Me!</span>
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
