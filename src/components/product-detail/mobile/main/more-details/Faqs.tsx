import WsStaticImage from "@/components/common/WsStaticImage";
import { decodeHTMLEntities, parseHtml } from '@/utils/common';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

const WsSidebar = dynamic(() => import('@/components/common/WsSidebar'));

interface FaqsProps {
  data: any;
}

const Faqs: React.FC<FaqsProps> = ({ data }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const faqRef = useRef<HTMLDivElement | null>(null);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!faqRef.current) return;

      const accordionHeads: NodeListOf<HTMLElement> =
        faqRef.current.querySelectorAll('.acc_head');

      accordionHeads.forEach((head: HTMLElement) => {
        if (!head.querySelector('.acc_icon_expand')) {
          const expandIcon = document.createElement('div');
          expandIcon.className = 'acc_icon_expand';
          expandIcon.innerHTML = '&nbsp;';
          head.insertBefore(expandIcon, head.firstChild);
        }

        let content = head.nextElementSibling as HTMLElement;
        if (!content || !content.classList.contains('acc_content')) {
          content = document.createElement('div');
          content.className = 'acc_content';
          content.innerHTML = '<p>No Answer Found</p>';
          content.style.display = 'none';
          head.parentNode?.insertBefore(content, head.nextSibling);
        }

        const toggleAccordion = () => {
          const isOpen = content.style.display === 'block';

          faqRef.current?.querySelectorAll('.acc_content').forEach((el) => {
            (el as HTMLElement).style.display = 'none';
          });

          faqRef.current?.querySelectorAll('.acc_icon_expand').forEach((el) => {
            el.classList.remove('acc_icon_close');
          });

          if (!isOpen) {
            content.style.display = 'block';
            head
              .querySelector('.acc_icon_expand')
              ?.classList.add('acc_icon_close');
          }
        };

        head.addEventListener('click', toggleAccordion);
      });
    }, 0);

    return () => clearTimeout(timer);
  }, [data?.faq]);

  return (
    <>
      {data?.faq && (
        <div className={styles['slider-item']}>
          <div
            className={`${styles['slider-head']} !flex !justify-between !items-center !text-secondary700 !font-pangramregular !text-base !px-4`}
            onClick={toggleSidebar}
          >
            FAQ’s
            <WsStaticImage
              src="/images/svg/caret-arrow.svg"
              alt="arrow down icon"
              quality={75}
              width={10}
              height={10}
            />
          </div>
          <WsSidebar
            className={styles['slider-content']}
            title="FAQ’s"
            isOpen={isSidebarOpen}
            onClose={toggleSidebar}
            mainSideBarClass={'overview-sidebar-right'}
          >
            <div className="faq-side-details" ref={faqRef}>
              {parseHtml(decodeHTMLEntities(data.faq))}
            </div>
          </WsSidebar>
        </div>
      )}
    </>
  );
};

export default Faqs;
