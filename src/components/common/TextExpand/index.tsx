import he from 'he';
import { useMediaQuery } from '@react-hook/media-query';
import React, { ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';

interface TextProps {
  content: string | ReactNode;
  isHtml?: boolean;
  hasSymbols?: boolean;
  readMoreText?: string;
  readLessText?: string;
  width?: string;
  className?: string;
  isCategory?: boolean;
}

const TextExpand: React.FC<TextProps> = ({
  content,
  isHtml = false,
  readMoreText = 'More',
  readLessText = 'Less',
  hasSymbols = false,
  width,
  className
}) => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [isExpanded, setIsExpanded] = useState(false);
  const MAX_TEXT_LENGTH = 50;
  const check = hasSymbols && isMobile;

  const toggleExpansion = () => setIsExpanded(!isExpanded);

  const clearDesc = (desc: any) => {
    if (typeof desc !== 'string') desc = String(desc);
    return desc
      .replace(/\n/g, ' ')
      .replace(/<span class="more"><\/span>/g, '')
      .replace(/<span class="moreButton"><\/span>/g, '')
      .replace(/https:\/\/www\.woodenstreet\.com/g, process.env.NEXT_PUBLIC_BASE_URL!)
      .replace(/&amp;/g, '&')
      .trim();
  };

  const contentString = typeof content === 'string' ? clearDesc(content) : '';
  const parsedContent = typeof content === 'string' ? isHtml ? he.decode(contentString) : contentString : content;
  const isLongText = typeof content === 'string' && parsedContent.length > MAX_TEXT_LENGTH;


  return (
    <div
      className={cn(
        isLongText && "flex justify-between items-center md:gap-2",
        "relative max-w-6xl mx-auto font-[pangramregular] w-full text-secondary700",
        className
      )}
    >
      <div
        className={`${isExpanded ? 'whitespace-normal h-auto flex-auto text-secondary700' : 'overflow-hidden h-5 truncate flex-auto text-secondary700'
          } 
  md:mt-1.5 text-sm tracking-wide
  font-pangramregular
  [&_table]:w-full
  [&_table]:border-collapse
  [&_table_td]:text-center
  [&_table_td]:text-[#333]
  [&_table_td]:border
  [&_table_td]:border-[#e7e7e7]
  [&_table_td]:px-[10px]
  [&_table_td]:py-[3px]
  [&_table_th]:text-center
  [&_table_th]:text-sm
  [&_table_th]:text-[#333]
  [&_table_th]:leading-[23px]
  [&_table_th]:border
  [&_table_th]:border-[#e7e7e7]
  [&_table_th]:px-[10px]
  [&_table_th]:py-[3px]
  [&_table_td:first-child]:!text-center
  [&_table_td:first-child]:w-1/2
  [&_table_td:nth-child(even)]:text-center
  [&_table_td_a]:text-[#e27a34]

  max-md:[&_table_td:first-child]:w-[80%!important]
  max-md:[&_table_td:last-child]:w-[20%!important]
  max-md:[&_table_td:last-child]:text-[#515151]
  `}
        style={width ? { width } : {}}
        dangerouslySetInnerHTML={{ __html: parsedContent }} />

      {isLongText && (
        <button
          className={`mt-0.5 md:mt-2 self-start text-primaryBg text-sm leading-4 bg-white font-[pangramregular] p-0 cursor-pointer 
                      ${check ? 'after:content-["+"] after:text-3xl after:leading-3 after:p-[2px]' : ''}
                      ${isExpanded && check ? 'after:content-["-"] after:text-[30px] after:p-[2px] after:m-auto' : ''}`
          }
          onClick={toggleExpansion}
          title={isExpanded ? readLessText : readMoreText}
          aria-label="Read more"
        >
          {!check && (isExpanded ? readLessText : readMoreText)}
        </button>
      )}
    </div>
  );
};

export default TextExpand;
