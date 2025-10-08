'use client';

import { useEffect } from 'react';

interface WOWOptions {
  boxClass: string;
  animateClass: string;
  offset: number;
  mobile: boolean;
  live: boolean;
  scrollContainer: null;
}

interface WOWConstructor {
  new (options: WOWOptions): { init: () => void };
}

declare global {
  interface Window {
    WOW?: WOWConstructor;
  }
}

export default function AnimationLoader() {
  useEffect(() => {
    // Load WOW.js and initialize animations
    const loadAnimations = async () => {
      // Wait for DOM to be ready
      if (typeof window !== 'undefined') {
        // Load WOW.js script
        const wowScript = document.createElement('script');
        wowScript.src = '/js/0tMpO5EF0nv7.js'; // WOW.js
        wowScript.async = false;
        document.body.appendChild(wowScript);

        wowScript.onload = () => {
          // Initialize WOW.js after it's loaded
          if (typeof window.WOW !== 'undefined') {
            const wow = new window.WOW({
              boxClass: 'wow',
              animateClass: 'animated',
              offset: 0,
              mobile: true,
              live: true,
              scrollContainer: null,
            });
            wow.init();
          }
        };

        // Load other animation scripts in order
        const scripts = [
          's8EWAgz8Miwu.js',
          'dmfIE2lis4vZ.js',
          'aOX9n9g69gh8.js',
          'om0IAaRqyWdX.js',
          'H4Ug1E76bCKA.js',
          'Afp2siwJHFjm.js',
          'yH5v6qrvJAD5.js',
          'dCN01k4plV9w.js',
          'MmToca957NqY.js',
          '0JIn7IXvGTMO.js',
          'gX6BxhvRTggP.js',
          'k4qRZX9tDOFx.js',
          'fOs0xq0yHCDp.js',
          'G0cSGSJXlVJZ.js',
          'counter-animation.js',
        ];

        scripts.forEach((scriptName, index) => {
          setTimeout(() => {
            const script = document.createElement('script');
            script.src = `/js/${scriptName}`;
            script.async = false;
            document.body.appendChild(script);
          }, index * 100); // Stagger loading by 100ms
        });
      }
    };

    loadAnimations();

    // Cleanup
    return () => {
      // Remove scripts on unmount if needed
    };
  }, []);

  return null; // This component doesn't render anything
}
