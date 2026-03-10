// components/modals/RequestQuoteModalContainer.tsx
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Dialog, DialogContent } from '@/components/ui/dialog'; // Assuming shadcn/ui or similar
import { closeRequestQuoteModal } from '@/store/modal/requestQuoteModalSlice';
import BannerForm from '@/components/hotel-furniture/requestQuote/BannerForm';
import Image from 'next/image';
import { getCookie } from '@/utils/common';
import { Sheet, SheetContent, } from '@/components/ui/sheet';
export default function RequestQuoteModalContainer() {
    const dispatch = useDispatch();
    const { isOpen, cta } = useSelector((state: RootState) => state.requestQuoteModal);
    const imagePath = (cta === 'Get Free Catalogue' ? 'download-catl-mobile.jpg' : 'get-free-cons-mobile.jpg')
    const device = getCookie('device');
    if (device == 'mobile') {
        return (
            <Sheet
                open={isOpen}
                onOpenChange={(open) => !open && dispatch(closeRequestQuoteModal())}
                modal={true}
            >
                <SheetContent side="bottom" className="rounded-t-xl p-3">
                    <div className='block md:hidden w-full md:w-1/2'>
                        <Image src={`/images/hotel-furniture/${imagePath}`} alt="Login/Register Image" width={400} height={500} className='w-auto h-auto' />
                    </div>
                    <BannerForm />
                </SheetContent>
            </Sheet>
        );
    }
    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && dispatch(closeRequestQuoteModal())}>
            <DialogContent className="w-full md:max-w-3xl p-6 md:mx-auto">
                {/* <RequestQuote /> */}
                <div className='md:flex justify-between gap-8 items-center'>
                    <div className='hidden md:block w-full md:w-1/2'>
                        <Image src='/images/hotel-furniture/signup.jpg' alt="Login/Register Image" width={400} height={500} className='w-auto h-auto' />
                    </div>
                    <div className='md:w-1/2 flex-none'>
                        <BannerForm />
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
