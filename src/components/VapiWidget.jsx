import { useEffect } from 'react';

const VapiWidget = () => {
  useEffect(() => {
    // Load the Vapi widget script
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js';
    script.async = true;
    script.type = 'text/javascript';
    document.body.appendChild(script);

    // Create the widget element
    const widgetElement = document.createElement('vapi-widget');

    // Set widget attributes
    widgetElement.setAttribute('public-key', '3fd7d2c5-cf11-4d31-86e1-fc1b354b9e64');
    widgetElement.setAttribute('assistant-id', 'b9d5c40a-0e08-4507-bd93-e4bd77269244');
    widgetElement.setAttribute('mode', 'voice');
    widgetElement.setAttribute('theme', 'dark');
    widgetElement.setAttribute('base-bg-color', '#000000');
    widgetElement.setAttribute('accent-color', '#14B8A6');
    widgetElement.setAttribute('cta-button-color', '#000000');
    widgetElement.setAttribute('cta-button-text-color', '#ffffff');
    widgetElement.setAttribute('border-radius', 'large');
    widgetElement.setAttribute('size', 'full');
    widgetElement.setAttribute('position', 'bottom-right');
    widgetElement.setAttribute('title', 'TALK WITH AI');
    widgetElement.setAttribute('start-button-text', 'Start');
    widgetElement.setAttribute('end-button-text', 'End Call');
    widgetElement.setAttribute('chat-first-message', 'Hey, How can I help you today?');
    widgetElement.setAttribute('chat-placeholder', 'Type your message...');
    widgetElement.setAttribute('voice-show-transcript', 'true');
    widgetElement.setAttribute('consent-required', 'true');
    widgetElement.setAttribute('consent-title', 'Terms and conditions');
    widgetElement.setAttribute('consent-content', 'By clicking "Agree," and each time I interact with this AI agent, I consent to the recording, storage, and sharing of my communications with third-party service providers, and as otherwise described in our Terms of Service.');
    widgetElement.setAttribute('consent-storage-key', 'vapi_widget_consent');

    // Append widget to body
    document.body.appendChild(widgetElement);

    // Cleanup function
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
      if (document.body.contains(widgetElement)) {
        document.body.removeChild(widgetElement);
      }
    };
  }, []);

  // This component doesn't render anything visible
  // The widget is added directly to the DOM
  return null;
};

export default VapiWidget;