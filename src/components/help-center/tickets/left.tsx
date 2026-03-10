import React, { useEffect, useState } from 'react';
import {
  Accordion,
  AccordionItem as Item,
  AccordionItemProps,
  useAccordionProvider,
  ControlledAccordion,
} from '@szhsin/react-accordion';
import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import WsStaticImage from '@/components/common/WsStaticImage';

interface Props {
  faqSearch: any;
  faq: any[];
}

const AccordionItem: React.FC<AccordionItemProps> = ({ header, ...rest }) => (
  <Item
    {...rest}
    header={
      <div className="flex items-center justify-between w-full text-left">
        <span className="text-secondarytext text-font13 tracking-wide font-pangrammedium">{header}</span>
        <WsStaticImage
          src="/images/chevron-down.svg"
          alt="Chevron Down"
          width={20}
          height={20}
          className="transition-transform duration-200 group-[.szh-accordion__item--expanded]:rotate-180"
        />
      </div>
    }
    className="border border-gray-200 rounded-md mb-2 bg-white overflow-hidden"
    buttonProps={{
      className: ({ isEnter }) =>
        `w-full px-4 py-3 flex justify-between items-center text-sm md:text-base font-medium focus:outline-none ${isEnter
          ? 'bg-blue-50 text-blue-700'
          : 'hover:bg-gray-50 text-gray-700'
        }`,
    }}
    contentProps={{
      className:
        'px-4 pb-4 text-sm text-gray-600 bg-gray-50 border-t border-gray-100 leading-relaxed',
    }}
    headingTag={'p' as any}
  />
);

const SearchBox: React.FC<Props> = ({ faq, faqSearch }) => {
  const [name, setName] = useState('Select Query Type');
  const [faqs, setFaqs] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState(''); 
  const providerValue = useAccordionProvider({
    transition: true,
    transitionTimeout: 250,
  });

  useEffect(() => {
    let faqId = faqSearch.toString();
    if (faqId === '0') {
      faqId = '1';
      setName('Select Query Type');
    }
    const faqs1: any[] = [];
    const filtered: any[] = [];

    faq?.filter((a: any) =>
      a?.category?.forEach((faq: any) => {
        if (faq?.category_id?.toString() === faqId) {
          filtered.push(faq);
          setName(faq.name);
        }
        if (faq?.category_id?.toString() === '1') faqs1.push(faq);
      })
    );

    setFaqs(filtered.length > 0 ? filtered : faqs1);
  }, [faqSearch, faq]);

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const showSearch = () =>
    filteredFaqs.map((faq: any, index: number) => (
      <AccordionItem header={faq.topic} key={index}>
        <div className="pt-2">
          {parseHtml(decodeHTMLEntities(faq.description))}
        </div>
      </AccordionItem>
    ));

  return (
    <section className="border overflow-hidden rounded-sm">
      <div className=" bg-gray-50 p-4 border-b border-gray-200">
        <div className="relative mb-3">
          <input
            type="text"
            placeholder="Please type your query"
            className="w-full py-2.5 pl-4 pr-10 text-sm border border-gray-300 rounded-md placeholder-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            type="button"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={14}
              height={14}
              viewBox="0 0 12 12"
            >
              <path
                d="M11.853,11.149,8.441,7.737a4.759,4.759,0,1,0-.707.707l3.412,3.412a.5.5,0,1,0,.707-.707ZM4.75,8.5A3.75,3.75,0,1,1,8.5,4.753,3.754,3.754,0,0,1,4.75,8.5Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>

        <span className="block text-base font-semibold text-gray-700">
          {name}
        </span>
      </div>

      <div className="px-4 py-3">
        <div className="max-h-[80vh] overflow-y-auto pr-2">
          <ControlledAccordion providerValue={providerValue}>
            <Accordion transition transitionTimeout={150}>
              {filteredFaqs.length > 0 ? (
                showSearch()
              ) : (
                <p className="text-sm text-secondary600 text-center py-4">
                  No FAQs available.
                </p>
              )}
            </Accordion>
          </ControlledAccordion>
        </div>
      </div>
    </section>
  );
};

export default SearchBox;
