import WsStaticImage from '@/components/common/WsStaticImage';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { decodeHTMLEntities, parseHtml } from '@/utils/common';

export default function DetailsSidebar({
  title,
  description,
  diyGuideUrl,
  material_code
}: {
  title: string;
  description: string;
  diyGuideUrl: number;
  material_code: string;
}) {
  return (
    <Sheet>
      {/* TOP TRIGGER BUTTON */}
      <SheetTrigger className="flex items-center justify-between w-full px-4 py-3 border-t border-b border-gray-200 text-base font-pangramregular text-secondary700 bg-white">
        {title}
        <WsStaticImage
          src="/images/svg/caret-arrow.svg"
          alt="arrow down icon"
          quality={75}
          width={10}
          height={10}
        />
      </SheetTrigger>

      {/* SIDEBAR CONTENT */}
      <SheetContent className="w-full py-2 p-0 flex flex-col gap-0">

        {/* HEADER */}
        <SheetHeader className="px-4 py-4 mb-2 md:mb-4 shadow flex items-center justify-between">
          <SheetTitle className="text-base tracking-wide !text-secondarytext font-pangramregular">
            {title}
          </SheetTitle>

         
        </SheetHeader>
        {/* INSTALLATION BUTTON + MESSAGE */}
        {diyGuideUrl ? (
          <>
            <a
              href={`https://beta.woodenstreet.com/installtion_pdf/${Number(material_code)}.pdf`}
              download={`${material_code}-Installation-Instructions.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              title="Download Installation Instructions"
              className="mx-4 bg-primaryBg text-white font-semibold py-2 px-3 rounded-lg transition-colors duration-200 flex items-center gap-2 shadow-md hover:shadow-lg"
            >
              {/* DOWNLOAD ICON */}
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>

              <span className="text-sm">Assembly Instructions</span>
            </a>

            {/* HIGHLIGHT BANNER */}
            <p className="mx-4 !mt-2 bg-[#ffebe1] text-[#7a3d1a] px-3 py-2 rounded-md text-sm font-semibold">
              Hassle-Free Installation for DIY Products – Just ₹200! Let our experts handle it for you — reach out to our support team for booking.
            </p>
          </>
        ) : null}

        {/* DESCRIPTION */}
        <SheetDescription className="sidebar-details faq-side-details p-4 space-y-2 text-secondarytext font-pangramregular 
          [&_strong]:font-pangrammedium 
          [&_strong]:text-base 
          [&_strong]:tracking-wide 
          [&_ul]:pl-4 
          [&_ul]:space-y-3 
          [&_ul]:font-pangramregular 
          [&_li]:text-sm 
          [&_li]:leading-5 
          [&_li]:list-disc 
          [&_b]:font-pangrammedium 
          overflow-y-auto flex-1">
          {parseHtml(decodeHTMLEntities(description))}
        </SheetDescription>

      </SheetContent>
    </Sheet>
  );
}
