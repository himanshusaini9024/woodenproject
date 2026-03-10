import { Accordion, AccordionItem as Item } from '@szhsin/react-accordion';
import { ReactNode } from 'react';
import Image from 'next/image';
/**
 * @type {React.ExoticComponent<import('@szhsin/react-accordion').AccordionItemProps >}
 */
interface AccordionItemProps {
  header: ReactNode;
  [key: string]: any; // allows for other props like `children`, `key`, etc.
}
const AccordionItem = ({ header, ...rest }: AccordionItemProps) => (
  <Item
    {...rest}
    header={({ state: { isEnter } }: { state: { isEnter: boolean } }) => (
      <>
        {header}
        <Image
          className={`ml-auto transition-transform duration-500 ease-in-out ${
            isEnter && 'rotate-180'
          }`}
          src={'./images/chevron-down.svg'}
          width={20}
          height={20}
          alt="Chevron"
        />
      </>
    )}
    className="border-b"
    buttonProps={{
      className: ({ isEnter }) =>
        `flex w-full p-4 text-left hover:bg-slate-100 ${
          isEnter && 'bg-slate-200'
        }`,
    }}
    contentProps={{
      className: 'transition-height duration-200 ease-out',
    }}
    panelProps={{ className: 'p-4' }}
  />
);

export default function App() {
  return (
    <div className="my-4 border-t">
      {/* `transitionTimeout` prop should be equal to the transition duration in CSS */}
      <Accordion transition transitionTimeout={200}>
        <AccordionItem header="Material" initialEntered>
          <ul className="">
            <li>
              <label className="price-range-list ">
                <input
                  type="checkbox"
                  className="PriceRange"
                  name="checked_dynamic[]"
                  value="fabric"
                />
                <span title="fabric" className="dyn_Under-19999">
                  Fabric
                  <span className="pcounts">(51)</span>
                </span>
              </label>
            </li>
          </ul>
        </AccordionItem>

        <AccordionItem header="Aligned">
          <ul className="">
            <li>
              <label className="price-range-list ">
                <input
                  type="checkbox"
                  id="78-1604"
                  className="PriceRange"
                  name="checked_dynamic[]"
                  value="78-1604"
                />
                <span title="Right" className="dyn_Under-19999">
                  Right
                  <span className="pcounts" id="-1604">
                    (7)
                  </span>
                </span>
              </label>
            </li>
          </ul>
        </AccordionItem>

        <AccordionItem header="Seater"></AccordionItem>
        <AccordionItem header="Color"></AccordionItem>
      </Accordion>
    </div>
  );
}
