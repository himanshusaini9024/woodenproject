'use client';

import WsHttpsImage from "@/components/common/WsStaticImage/WsHttpsImage";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';


type EMIOption = {
  month: string;
  interest: number;
  emi: string;
  emiamount: string;
  totalamount: string;
};

type BankEmiData = {
  Bankname: string;
  image: string;
  link: string;
  nocost: string;
  Offer_text: number;
  tc_link: string;
  EMI_Options: EMIOption[];
};

export default function OfferDetail({ data }: { data: BankEmiData }) {
console.log(data,'datadata');
  return (
    <Accordion type="single" collapsible className="w-full">
      {data.map((bank, index) => {

        const lowestEMI = bank?.EMI_Options.at(-1)?.emiamount || "—";
        return (
          <AccordionItem key={index} value={`item-${index}`} className="border border-dashed border-secondary400 rounded-md mb-4">
            <AccordionTrigger className="flex items-center justify-between !no-underline gap-2 p-3 bg-gray-100">
              <div className="flex items-center gap-2">
                <WsHttpsImage
                  src={bank.image}
                  alt={`${bank.Bankname} logo`}
                  width={40}
                  height={40}
                />
                <div className="flex flex-col text-left">
                  <span className="font-pangrammedium text-base text-darkColor">{bank.Bankname}</span>
                  <span className="text-sm text-secondary500">
                    From ₹{lowestEMI}/Month
                  </span>
                </div>
              </div>


              {bank.nocost === "yes" && (
                <span className="text-[13px] md:text-sm px-1 ml-auto bg-green-100 text-green-600 border border-green-600 rounded">
                  No Cost EMI
                </span>
              )}

            </AccordionTrigger>

            <AccordionContent className="px-4 py-2 space-y-3">
              {bank.EMI_Options.map((option, idx) => (
                <div key={idx} className="flex justify-between font-pangrammedium text-secondarytext">
                  <div>
                    {option.month}<span className="font-pangramregular text-secondary700" >EMIs</span>{' '}
                    {option.emi === "No Cost EMI" ? (
                      <span className="text-red-600 font-medium">
                        @No Cost EMI
                      </span>
                    ) : (
                      <span className="font-pangrammedium text-secondarytext">
                        @{option?.interest}% interest p.a.
                      </span>
                    )}
                  </div>
                  <div className="font-pangrammedium text-sm">
                    ₹{option?.emiamount}/month
                  </div>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}