import SimilarProductsModal from '@/components/category/category-products/similar-products-modal';
import { usePopStateModal } from '@/hooks/useMobileFilter';
import { RootState } from '@/store';
import { closeModal } from '@/store/modal/similarProductsModalSlice';
import { getCookie } from '@/utils/common';
import { useMediaQuery } from '@react-hook/media-query';
import { useDispatch, useSelector } from 'react-redux';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const SimilarProductsModalContainer = () => {
    const dispatch = useDispatch();
    const { isOpen, productId } = useSelector((state: RootState) => state.similarProductsModal);
    const isMobile = useMediaQuery('(max-width: 768px)');
    const [showContent, setShowContent] = useState(false);

    const handleClose = () => dispatch(closeModal());

    usePopStateModal({
        isOpen,
        onClose: handleClose,
    });

    // Trigger content animation after modal opens
    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => setShowContent(true), 100);
            return () => clearTimeout(timer);
        } else {
            setShowContent(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const device = getCookie('device');

    // Mobile View
    if (device === 'mobile' || isMobile) {
        return (
            <>
                <Sheet
                    open={isOpen}
                    onOpenChange={(open) => !open && handleClose()}
                    modal={true}
                >
                    {/* Close Button - Outside SheetContent */}
                    {/* {isOpen && (
                        <div
                            className={`fixed left-1/2 -translate-x-1/2 z-[60] transition-all duration-300 ${showContent
                                ? 'opacity-100'
                                : 'opacity-0'
                                }`}
                            style={{
                                top: 'calc(15vh - 28px)'
                            }}
                        >
                            <button
                                onClick={handleClose}
                                className="bg-white rounded-full p-2.5 shadow-xl border border-gray-200"
                                aria-label="Close modal"
                            >
                                <X className="h-5 w-5 text-gray-600 stroke-[2.5]" />
                            </button>
                        </div>
                    )} */}

                    <SheetContent
                        side="bottom"
                        className="rounded-t-xl p-4 pt-6 max-h-[85vh] overflow-y-auto [&>button]:hidden"
                    >
                        <div
                        >
                            <div className="flex items-start justify-between  pb-3 text-secondarytext text-base font-pangrammedium tracking-wide font-medium">
                                Available Color & Finish
                                <button
                                    onClick={handleClose}
                                    className={`cursor-pointer ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                                        }`}
                                    aria-label="Close modal"
                                >
                                    <X className="h-6 w-6 text-secondarytext" />
                                </button>
                            </div>
                            <SimilarProductsModal smilar_product_id={productId} />
                        </div>
                    </SheetContent>
                </Sheet>
            </>
        );
    }

    // Desktop View
    return (
        <>
            <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
                <DialogContent className="block overflow-y-auto w-full max-w-4xl p-6 max-h-[90vh] [&>button]:hidden">
                    <div >
                        <DialogHeader>
                            <DialogTitle className="flex items-start justify-between  text-left text-secondarytext text-lg font-pangrammedium tracking-wide font-medium">
                                Available Color & Finish
                                <button
                                    onClick={handleClose}
                                    className={`cursor-pointer ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                                        }`}
                                    aria-label="Close modal"
                                >
                                    <X className="h-6 w-6 text-secondarytext" />
                                </button>
                            </DialogTitle>
                        </DialogHeader>

                        <div className="mt-4">
                            <SimilarProductsModal smilar_product_id={productId} />
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default SimilarProductsModalContainer;