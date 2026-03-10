'use client';

import { useEffect, useState, useRef } from 'react';
import Style from './style.module.scss';

const AskExpert = ({ svgIcon, btnText = 'Ask an Expert' }: any) => {
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const requestedOpen = useRef(false);

  useEffect(() => {
    if (!scriptLoaded) return;

    const script = document.createElement('script');
    script.src = '//in.fw-cdn.com/32575994/1430364.js';
    script.async = true;
    script.setAttribute('chat', 'true');

    script.onload = () => {
      if (typeof window.fcWidget === 'undefined') return;

      // FC events
      window.fcWidget.on('widget:opened', () => setIsChatOpen(true));
      window.fcWidget.on('widget:closed', () => setIsChatOpen(false));

      // ❗ Most important: wait for full initialization
      window.fcWidget.on('appInitialized', () => {
        if (requestedOpen.current) {
          setTimeout(() => {
            window.fcWidget.open(); // 🔥 Always opens now
            requestedOpen.current = false;
          }, 200);
        }
      });
    };

    document.body.appendChild(script);

    return () => document.body.removeChild(script);
  }, [scriptLoaded]);

  // When user clicks the button
  const openChat = () => {
    if (!scriptLoaded) {
      requestedOpen.current = true;
      setScriptLoaded(true);
      return;
    }

    // Instant open if script is loaded
    if (typeof window.fcWidget !== 'undefined') {
      window.fcWidget.open();
    }
  };

  const sendMenuCommand = () => {
    if (typeof window.fcWidget !== 'undefined') {
      window.fcWidget.close();
    }
    setIsChatOpen(false);
  };

  return (
    <>
      <button className={Style.askexpertbtn} onClick={openChat}>
        {svgIcon && <span>{svgIcon}</span>}
        {btnText}
      </button>

      {isChatOpen && (
        <a
          id="Backtochat"
          className={Style.Backtochat}
          onClick={sendMenuCommand}
        >
          Return to the Main Menu – just type "hi"
        </a>
      )}
    </>
  );
};

export default AskExpert;
