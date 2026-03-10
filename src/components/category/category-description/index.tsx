import { decodeHTMLEntities } from '@/utils/common';

interface CategoryDescriptionProps {
  content?: any;
}

function clearDesc(desc: any) {
  if (typeof desc !== 'string') {
    desc = String(desc ??''); // Convert non-string inputs to a string
  }
  return desc
    .replace(/\n/g, ' ')
    .replace(/<span class="more"><\/span>/g, '')
    .replace(/<span class="moreButton"><\/span>/g, '')
    .replace(/<span class="moreButton"><\/span>/g, '')
    .replace(
      /https:\/\/www\.woodenstreet\.com/g,
      process.env.NEXT_PUBLIC_BASE_URL
    )
    .replace(/&amp;/g, '&')
    .trim();
}

const CategoryDescription: React.FC<CategoryDescriptionProps> = ({
  content,
}) => {
  const cleanedDesc = clearDesc(content?.description);
  if (!cleanedDesc) return null;
  return (<div className="common-details" dangerouslySetInnerHTML={{__html: decodeHTMLEntities(cleanedDesc)}}/>);
};

export default CategoryDescription;
