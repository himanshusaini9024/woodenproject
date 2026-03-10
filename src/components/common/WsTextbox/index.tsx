// components/TextBox.tsx
import React from 'react';
import styles from './style.module.scss'; // Import module CSS for text box styles

interface WsTextBoxProps {
    id?: string;
    name: string;
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    className?: string;
    style?: React.CSSProperties; // Add style prop
    type?: 'text' | 'password' | 'number' | 'email' | 'tel'; // Add type prop
}

const WsTextBox: React.FC<WsTextBoxProps> = ({
    id = '',
    name = '',
    value = '',
    onChange,
    placeholder = '',
    className = '',
    style = {},
    type = 'text'
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (onChange) {
            onChange(e.target.value);
        }
    };

    return (
        <input
            id={id}
            name={name}
            type={type}
            className={`${styles['ws-textbox']} ${className}`}
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            style={style} // Apply custom inline styles
        />
    );
};

export default WsTextBox;
