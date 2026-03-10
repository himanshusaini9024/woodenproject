import { Sheet, SheetContent } from '@/components/ui/sheet';
import { getCookie } from '@/utils/common';
import EmiCalculatorMobile from '../product-detail/mobile/main/emi-calculator';

export default function CartEmiModalContainer({ price, isOpen, setIsOpen }: any) {
  const device = getCookie('device');
  const handleClose = () => setIsOpen(false);


  // If the device is mobile, use Sheet component
  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open) => !open && handleClose()}
      modal={true}
    >
      <SheetContent side={device == "mobile" ? "bottom" : "right"} className="rounded-t-xl md:rounded-none p-3">
        <div className="block overflow-auto">
          <div className="pl-0 md:pl-10 pb-4 flex items-left items-center text-left text-secondarytext text-base font-pangrammedium tracking-wide font-medium">
            <span className='mt-1 block'> Easy EMI Payment Options</span>
          </div>
          <EmiCalculatorMobile price={price} />
        </div>
      </SheetContent>
    </Sheet>
  );


}
