// components/ZendeskWidget.tsx
import { useEffect } from 'react';

const ZendeskWidget: React.FC = () => {
  useEffect(() => {
    // Define the function to load Zendesk script
    const loadZendeskScript = () => {
      const script = document.createElement('script');
      script.src =
        'https://static.zdassets.com/ekr/snippet.js?key=f08e8b6d-f79a-4608-94a8-fb6037cc1193';
      script.async = true;
      document.body.appendChild(script);

      return () => {
        document.body.removeChild(script);
      };
    };

    // Load the script
    loadZendeskScript();

    // Cleanup on component unmount
    return () => {
      const existingScript = document.querySelector(
        `script[src*="static.zdassets.com"]`
      );
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  return null;
};

export default ZendeskWidget;
