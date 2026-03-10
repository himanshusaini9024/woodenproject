import React, {
  useState,
  useEffect,
  ChangeEvent,
  KeyboardEvent,
  useRef,
} from 'react';
import styles from './styles.module.scss';

type Option = {
  label: string;
  value: string;
};

type AutocompleteProps = {
  options: Option[];
  label?: string;
  placeholder?: string;
  onChange: (value: Option | null) => void;
  value?: Option | null;
  disabled?: boolean;
};

const AutocompleteComponent: React.FC<AutocompleteProps> = ({
  options,
  label,
  placeholder = 'Start typing...',
  onChange,
  value = null,
  disabled = false,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [filteredOptions, setFilteredOptions] = useState<Option[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value) {
      setInputValue(value.label);
    }
  }, [value]);

  useEffect(() => {
    if (inputValue === '') {
      setFilteredOptions([]);
    } else {
      setFilteredOptions(
        options.filter((option) =>
          option.label.toLowerCase().includes(inputValue.toLowerCase())
        )
      );
    }
  }, [inputValue, options]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setShowDropdown(true);
  };

  const handleOptionClick = (option: Option) => {
    setInputValue(option.label);
    onChange(option);
    setShowDropdown(false);
  };

  const handleBlur = () => {
    setTimeout(() => {
      setShowDropdown(false);
    }, 100);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setShowDropdown(false);
    }
  };

  return (
    <div className={styles.autocomplete}>
      {label && <label>{label}</label>}
      <input
        type="text"
        className={styles.input}
        value={inputValue}
        onChange={handleInputChange}
        placeholder={placeholder}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        disabled={disabled}
      />
      {showDropdown && (
        <div className={styles.dropdown} ref={dropdownRef}>
          {filteredOptions.map((option) => (
            <div
              key={option.value}
              className={styles.option}
              onClick={() => handleOptionClick(option)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AutocompleteComponent;
