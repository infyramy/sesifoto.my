import { useEffect } from 'react';

const SATOSHI_CSS_URL =
  'https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,700,900&display=swap';

/**
 * Loads the Satoshi font stylesheet asynchronously only on classic/news routes
 * so the main redesign landing route avoids external render-blocking requests.
 */
export const useClassicFont = () => {
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (document.querySelector('link[data-sf-satoshi="true"]')) return;

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = SATOSHI_CSS_URL;
    link.setAttribute('data-sf-satoshi', 'true');
    document.head.appendChild(link);
  }, []);
};
