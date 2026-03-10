import React, { useState } from 'react';
import styles from './style.module.scss';

// Define the type for option items
type Option = {
  value: string;
  label: string;
};

// Define props interface for the component
interface WsSelectProps {
  options: Option[];
  onSelect: (selectedValues: string | string[]) => void;
  multiSelect?: boolean;
  initialValue?: any;
  label?: string;
  className?: string;
  onBlur?: () => void;
}

const SingleSelectDropdown: React.FC<WsSelectProps> = ({
  options,
  onSelect,
  initialValue,
  label,
  className,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [value, setValue] = useState<string>(initialValue || '');

  const handleOptionSelect = (value: string) => {
    onSelect(value);
    setValue(value);
    setIsOpen(false);
  };

  return (
    <div className={`${styles['ws-dropdown']}`}>
      <div className={`${styles['dropdown-container']}`}>
        <div
          className={`${styles['dropdown-header']} dropdown-header ${isOpen ? 'open' : ''} ${className ? styles[className] : ''}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {value
            ? options.find((option) => option.value === value)?.label
            : label || 'Select Fruit'}{' '}
          <span className={`${styles['select-arrow']} select-arrow`}>
            {/* <WsStaticImage className={styles['cust-video-img']}
                    src="/images/select-arrow.svg"
                    quality={75}
                    height={6}
                    width={10}
                    alt="furniture"
                  /> */}
          </span>
        </div>
        {isOpen && (
          <div className={`${styles['dropdown-list']} dropdown-list`}>
            {options.map((option) => (
              <div
                key={option.value}
                className={`${styles['dropdown-item']} dropdown-item`}
                onClick={() => handleOptionSelect(option.value)}
              >
                {option.label}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const MultiSelectDropdown: React.FC<WsSelectProps> = ({
  options,
  onSelect,
  label,
  initialValue,
}) => {
  const [selectedValues, setSelectedValues] = useState<string[]>(
    initialValue || []
  );
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const handleSelectChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.value;
    const newSelectedValues = selectedValues.includes(selected)
      ? selectedValues.filter((value) => value !== selected)
      : [...selectedValues, selected];
    setSelectedValues(newSelectedValues);
    onSelect(newSelectedValues);
    // setIsOpen(false);
  };

  const handleChipDelete = (value: string) => {
    const newSelectedValues = selectedValues.filter((v) => v !== value);
    setSelectedValues(newSelectedValues);
    onSelect(newSelectedValues);
  };

  return (
    <div className={`${styles['ws-dropdown']}`}>
      <div className={`${styles['dropdown-container']}`}>
        <div
          className={`${styles['dropdown-header']} ${isOpen ? 'open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {selectedValues.length != 0 ? (
            <div className={`${styles['selected-chips']}`}>
              {selectedValues.map((value, inx) => (
                <div
                  key={inx}
                  className={`${styles['chip']}`}
                  onClick={() => handleChipDelete(value)}
                >
                  {options.find((option) => option.value === value)?.label}
                  <span className={`${styles['close-icon']}`}>×</span>
                </div>
              ))}
            </div>
          ) : (
            label || 'Select Item'
          )}
          {isOpen ? '▲' : '▼'}
        </div>
        {isOpen && (
          <div className={`${styles['dropdown-list']}`}>
            {options.map(
              (option, index) =>
                option.value && ( // Only render if option.value is truthy
                  <label key={index} className={`${styles['dropdown-item']}`}>
                    <input
                      type="checkbox"
                      value={option.value}
                      checked={selectedValues.includes(option.value)}
                      onChange={handleSelectChange}
                    />
                    {option.label}
                  </label>
                )
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const WsSelect: React.FC<WsSelectProps> = ({
  options,
  onSelect,
  multiSelect = false,
  initialValue,
  label,
  className,
}) => {
  if (multiSelect) {
    return (
      <MultiSelectDropdown
        options={options}
        onSelect={onSelect}
        initialValue={initialValue}
        label={label}
      />
    );
  } else {
    return (
      <SingleSelectDropdown
        options={options}
        onSelect={onSelect}
        initialValue={initialValue}
        label={label}
        className={className}
      />
    );
  }
};

export default WsSelect;
