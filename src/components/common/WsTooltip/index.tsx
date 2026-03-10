import React, {
  useState,
  ReactNode,
  CSSProperties,
  useRef,
  useEffect,
} from 'react';
import styles from './style.module.scss';

interface TooltipProps {
  content: ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  wrapperClassName?: string;
  tooltipClassName?: string;
  wrapperStyle?: CSSProperties;
  tooltipStyle?: CSSProperties;
  children: ReactNode; // This will be the trigger
}

/* <WsTooltip content="This is the tooltip content">
  <button>Hover me</button>
</WsTooltip> */

const WsTooltip: React.FC<TooltipProps> = ({
  content,
  position = 'top',
  wrapperClassName = '',
  tooltipClassName = '',
  wrapperStyle,
  tooltipStyle,
  children, // Trigger is now passed as children
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [adjustedPosition, setAdjustedPosition] = useState(position);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const showTooltip = () => setIsVisible(true);
  const hideTooltip = () => setIsVisible(false);

  useEffect(() => {
    if (isVisible && wrapperRef.current && tooltipRef.current) {
      const wrapper = wrapperRef.current.getBoundingClientRect();
      const tooltip = tooltipRef.current.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      let newPosition = position;

      if (position === 'top' && wrapper.top - tooltip.height < 0) {
        newPosition = 'bottom';
      } else if (
        position === 'bottom' &&
        wrapper.bottom + tooltip.height > viewportHeight
      ) {
        newPosition = 'top';
      } else if (position === 'left' && wrapper.left - tooltip.width < 0) {
        newPosition = 'right';
      } else if (
        position === 'right' &&
        wrapper.right + tooltip.width > viewportWidth
      ) {
        newPosition = 'left';
      }

      setAdjustedPosition(newPosition);
    }
  }, [isVisible, position]);

  return (
    <div
      ref={wrapperRef}
      className={`${styles.tooltipWrapper} ${wrapperClassName}`}
      style={wrapperStyle}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
    >
      {children} {/* Render the trigger (children) here */}
      {isVisible && (
        <div
          ref={tooltipRef}
          className={`${styles.tooltip} ${styles[adjustedPosition]} ${tooltipClassName}`}
          style={tooltipStyle}
        >
          {content} {/* Render the tooltip content here */}
        </div>
      )}
    </div>
  );
};

export default WsTooltip;
