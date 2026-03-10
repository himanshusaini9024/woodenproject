// components/TextArea.tsx
import React from 'react';
import styles from './style.module.scss'; // Import module CSS for text area styles

interface WsTextAreaProps {
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    className?: string;
    style?: React.CSSProperties; // Add style prop
}

const WsTextArea: React.FC<WsTextAreaProps> = ({
    value = '',
    onChange,
    placeholder = '',
    className = '',
    style = {}
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (onChange) {
            onChange(e.target.value);
        }
    };

    return (
        <textarea
            className={`${styles.textArea} ${className}`}
            value={value}
            style={style} // Apply custom inline styles
            onChange={handleChange}
            placeholder={placeholder}
        />
    );
};

export default WsTextArea;
