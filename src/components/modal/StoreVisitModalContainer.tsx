// components/modals/StoreVisitModalContainer.tsx
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Dialog, DialogContent } from '@/components/ui/dialog'; // Assuming shadcn/ui or similar
import { getCookie } from '@/utils/common';
import { Sheet, SheetContent, } from '@/components/ui/sheet';
import { closeStoreVisitModal } from '@/store/modal/storeVisitModalContainerSlice';
import VisitStoreModal from '../common/ModalUI/VisitStoreModal';
import WsStaticImage from '../common/WsStaticImage';
export default function StoreVisitModalContainer() {
    const dispatch = useDispatch();
    const { isOpen } = useSelector((state: RootState) => state.storeVisitModal);
    const device = getCookie('device');
    if (device == 'mobile') {
        return (
            <Sheet
                open={isOpen}
                onOpenChange={(open) => !open && dispatch(closeStoreVisitModal())}
                modal={true}
            >
                <SheetContent side="bottom" className="rounded-t-xl p-3">
                    <div className='block md:hidden w-full md:w-1/2'>
                        <WsStaticImage src={`/images/product-detail/book-visit-mobile.jpg`} alt="Login/Register Image" width={400} height={500} className='w-auto h-auto' />
                    </div>
                    <VisitStoreModal />
                </SheetContent>
            </Sheet>
        );
    }
    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && dispatch(closeStoreVisitModal())}>
            <DialogContent className="w-full md:max-w-3xl p-6 md:mx-auto">
                {/* <RequestQuote /> */}
                <div className='md:flex justify-between gap-8 items-center'>
                    <div className='hidden md:block w-full md:w-1/2'>
                        <WsStaticImage src='/images/product-detail/book-visit-desktop.jpg' alt="Login/Register Image" width={300} height={400} className='w-auto h-auto' />
                    </div>
                    <div className='md:w-1/2 flex-none'>
                        <VisitStoreModal />
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
