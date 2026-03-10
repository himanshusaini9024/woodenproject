import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Dialog, DialogContent } from '@/components/ui/dialog'; // Assuming shadcn/ui or similar
import { getCookie } from '@/utils/common';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { closeStoreVisitModal } from '@/store/modal/whyVisitModalContainer';
// import WsStaticImage from '../common/WsStaticImage';
import WhyVisitStoreModal from '../common/ModalUI/WhyVisitStore';
import WsHttpsImage from '../common/WsStaticImage/WsHttpsImage';
export default function WhyStoreVisitModalContainer() {
  const dispatch = useDispatch();
  const { isOpen, productImage } = useSelector(
    (state: RootState) => state.whyStoreVisitModal
  );
  const device = getCookie('device');
  if (device == 'mobile') {
    return (
      <Sheet
        open={isOpen}
        onOpenChange={(open) => !open && dispatch(closeStoreVisitModal())}
        modal={true}
      >
        <SheetContent side="bottom" className="rounded-t-xl p-3">
          <div className="block md:hidden w-full md:w-1/2">
            {/* <WsHttpsImage
              src={
                productImage || `/images/product-detail/book-visit-mobile.jpg`
              }
              alt="Login/Register Image"
              width={350}
              height={350}
              className="w-full object-cover h-56"
            /> */}
          </div>
          <WhyVisitStoreModal />
        </SheetContent>
      </Sheet>
    );
  }
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => !open && dispatch(closeStoreVisitModal())}
    >
      <DialogContent className="w-full md:max-w-3xl p-6 md:mx-auto">
        {/* <RequestQuote /> */}
        <div className="md:flex justify-between gap-8 items-center">
          <div className="hidden md:block w-full h-full  md:w-1/2">
            <WsHttpsImage
              src={
                productImage || '/images/product-detail/book-visit-mobile.jpg'
              }
              alt="Login/Register Image"
              width={450}
              height={450}
              className="w-auto h-full rounded-sm"
            />
          </div>
          <div className="md:w-1/2 flex-none">
            <WhyVisitStoreModal />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}