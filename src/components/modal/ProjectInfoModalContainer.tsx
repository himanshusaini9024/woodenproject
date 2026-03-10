import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { RootState } from '@/store';
import { setConsultationModalState } from '@/store/modal/consultationModalSlice';
import { closeProjectInfoModal } from '@/store/modal/projectInfoModalSlice';
import { getCookie } from '@/utils/common';
import { useDispatch, useSelector } from 'react-redux';
import WsImage from '../common/WsImage';
import CustomLink from '../CustomLink';

export default function ProjectInfoModalContainer() {
  const dispatch = useDispatch();
  const { isOpen, data } = useSelector(
    (state: RootState) => state.projectInfoModal
  );

  const device = getCookie('device');

  // Handle modal close
  const handleClose = () => dispatch(closeProjectInfoModal());
  // Render the modal content if there's project data
  const content = data && (
    <div className="md:flex justify-between gap-8 items-start">
      <div className="w-full md:w-1/2">
        <WsImage
          src={data.image || ''}
          alt={data?.alt || ''}
          width={500}
          height={500}
          className="w-full h-auto rounded-xl"
        />
      </div>

      <div className="md:w-1/2 mt-6 md:mt-0">
        <h2 className="text-base md:text-xl font-redhatMedium text-secondarytext tracking-wide mb-2">
          {data.title}
        </h2>
        {/* <p className="font-redhatMedium text-lg md:text-xl text-darkColor tracking-wide border-b border-secondary200 pb-3">
          <span className="text-primaryBg font-pangramregular text-base md:text-lg mr-1">
            {' '}
            Starting From
          </span>
          {formatCurrency(data?.price)}
        </p> */}
        {/* {data.description && (
          <div
            className="mt-4 mx-auto [&_li]:text-xs md:my-5 [&_li]:flex [&_li]:text-secondarytext tracking-wide [&_li]:font-redhatRegular [&_li]:pb-2.5 [&_li]:font-medium [&_p]:flex-shrink-0 [&_p]:w-[140px] [&_span]:text-gray-600 [&_span]:relative [&_span]:pl-2.5 [&_span]:font-normal [&_span]:before:content-[':'] [&_span]:before:inline-block [&_span]:before:absolute [&_span]:before:left-0 [&_span]:before:top-0"
            dangerouslySetInnerHTML={{ __html: data.description }}
          />
        )} */}
        {Array.isArray(data.description) && data.description.length > 0 ? (
          <ul className="mt-4 mx-auto md:my-5 tracking-wide font-redhatRegular text-xs [&_li]:flex [&_li]:pb-2.5 [&_li]:font-medium text-secondarytext">
            {data.description.map((item: { key: string; value: string }, idx: number) => (
              <li key={idx}>
                <p className="flex-shrink-0 w-[140px] font-redhatMedium text-secondarytext text-font13 md:text-sm">{item.key}</p>
                <span className="text-secondary600 text-xs md:text-sm relative pl-2.5 before:content-[':'] before:inline-block before:absolute before:left-0 before:top-0">
                  {item.value}
                </span>
              </li>
            ))}
          </ul>
        ) :
          data.description && (
            <div
              className="mt-4 mx-auto [&_li]:text-xs md:my-5 [&_li]:flex [&_li]:text-secondarytext tracking-wide [&_li]:font-redhatRegular [&_li]:pb-2.5 [&_li]:font-medium [&_p]:flex-shrink-0 [&_p]:w-[140px] [&_span]:text-gray-600 [&_span]:relative [&_span]:pl-2.5 [&_span]:font-normal [&_span]:before:content-[':'] [&_span]:before:inline-block [&_span]:before:absolute [&_span]:before:left-0 [&_span]:before:top-0"
              dangerouslySetInnerHTML={{ __html: data.description }}
            />
          )
        }
        <div className="block md:flex gap-3 mt-2 md:mt-6">
          {data?.cta?.map((ctaItem: any, index: number) => {
            // if href present → render <Link>
            if (ctaItem.href) {
              return (
                <CustomLink
                  key={index}
                  href={ctaItem.href}
                  className="px-4 py-2 mt-0 text-base rounded-full bg-primaryBg text-white font-redhatRegular tracking-wide w-full block mx-auto text-center"
                  onClick={() => dispatch(closeProjectInfoModal())} // Close modal on link click
                >
                  {ctaItem.label}
                </CustomLink>
              );
            }

            // if source present → render <button>
            if (ctaItem.source) {
              return (
                <button
                  key={index}
                  onClick={() => {
                    dispatch(closeProjectInfoModal()); // Close modal on click
                    dispatch(
                      setConsultationModalState({
                        sourceId: ctaItem.source,
                        notes: `Lead from Project Modal | Project Title: ${data.title} | CTA Label: ${ctaItem.label}`,
                      })
                    );
                  }}
                  className="px-4 py-2 rounded-full border border-primaryBg text-primaryBg font-redhatRegular tracking-wide text-base w-full text-center mb-3 md:mb-0"
                >
                  {ctaItem.label}
                </button>
              );
            }

            return null;
          })}
          {!data?.cta && (
            <>
              <button
                onClick={() => {
                  dispatch(closeProjectInfoModal());
                  dispatch(
                    setConsultationModalState({
                      sourceId: data?.leadId || 80,
                      notes: `Lead from Project Modal | Project Title: ${data.title}`,
                    })
                  )
                }}
                className="px-4 py-2 h-auto text-primaryBg rounded-full border !border-primaryBg  bg-white font-redhatRegular tracking-wide text-base w-full md:w-64 text-center hover:bg-primaryBg hover:text-white transition-all"

              >
                Get Free Consultation
              </button>

              {data?.url &&
                <CustomLink href={data?.url} target="_self" onClick={() => dispatch(closeProjectInfoModal())}
                  className=" bg-primaryBg text-base text-white px-6 py-2 rounded-full hover:bg-primary700 font-redhatRegular tracking-wide block text-center mt-3 md:mt-0"
                >
                  {data.buttonText}
                </CustomLink>}
            </>
          )}
        </div>
        <span className="text-xs font-redhatRegular text-secondary500 tracking-wide mt-4 block">
          *Indicative Price, May Vary Depending Upon Designs & Specifications
        </span>
      </div>
    </div>
  );

  // If the device is mobile, use Sheet component
  if (device === 'mobile') {
    return (
      <Sheet
        open={isOpen}
        onOpenChange={(open) => !open && handleClose()} // Close modal on Sheet close
        modal={true}
      >
        <SheetContent side="bottom" className="rounded-t-xl p-3">
          {content}
        </SheetContent>
      </Sheet>
    );
  }

  // If the device is not mobile, use Dialog component
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      {' '}
      {/* Close on dialog close */}
      <DialogContent className="w-full md:max-w-screen-xl p-3 md:p-6 md:mx-auto">
        {content}
      </DialogContent>
    </Dialog>
  );
}
