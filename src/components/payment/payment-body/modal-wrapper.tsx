import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

import { useMediaQuery } from '@react-hook/media-query';

export const ModalWrapper = ({
  open,
  onOpenChange,
  title,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: React.ReactNode;
}) => {
  const isMobile = useMediaQuery('(max-width: 768px)');

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="w-full py-2 p-0 flex flex-col gap-0">
          <SheetHeader className="p-4 md:mb-4 shadow">
            <SheetTitle className="text-base font-normal tracking-wide !text-secondary700 font-pangramregular">
              {title}
            </SheetTitle>
          </SheetHeader>
          <SheetDescription className="overflow-y-auto scrollbar-hide">
            {children}
          </SheetDescription>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 min-w-[48rem] sm:rounded-none">
        <DialogHeader>
          <DialogTitle className="text-secondary700 font-pangrammedium text-xl font-medium p-4 border-b border-gray-300">
            {title}
          </DialogTitle>
          <DialogDescription className="p-4 text-secondarytext font-pangramregular text-base max-h-[28rem] overflow-y-auto scrollbar-hide">
            {children}
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};