'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let mounted = true;
    
    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) return prev;
        return prev + Math.random() * 15;
      });
    }, 200);

    // Wait for window to fully load
    const handleLoad = () => {
      if (!mounted) return;
      
      // Complete progress
      setProgress(100);
      
      // Wait a bit then hide preloader
      setTimeout(() => {
        if (mounted) {
          setIsLoading(false);
          document.documentElement.classList.remove('no-js');
        }
      }, 800);
    };

    // Check if already loaded
    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    // Fallback: hide after max 5 seconds
    const fallbackTimer = setTimeout(() => {
      if (mounted && isLoading) {
        console.log('Preloader fallback timeout');
        setProgress(100);
        setTimeout(() => {
          if (mounted) {
            setIsLoading(false);
            document.documentElement.classList.remove('no-js');
          }
        }, 500);
      }
    }, 5000);

    return () => {
      mounted = false;
      clearInterval(progressInterval);
      clearTimeout(fallbackTimer);
      window.removeEventListener('load', handleLoad);
    };
  }, [isLoading]);

  if (!isLoading) {
    return (
      <div id="tj-back-to-top">
        <span id="tj-back-to-top-percentage"></span>
      </div>
    );
  }

  return (
    <>
      {/* Preloader */}
      <div className="tj-preloader is-loading">
        <div className="tj-preloader-inner">
          <div className="tj-preloader-ball-wrap">
            <div className="tj-preloader-ball-inner-wrap">
              <div className="tj-preloader-ball-inner">
                <div className="tj-preloader-ball"></div>
              </div>
              <div className="tj-preloader-ball-shadow"></div>
            </div>
            <div className="tj-preloader-text" id="tj-weave-anim">
              Galvanorm
            </div>
            {/* Progress Bar */}
            <div style={{
              marginTop: '30px',
              width: '200px',
              height: '4px',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '2px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${progress}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #E9562D, #FF6B3D)',
                transition: 'width 0.3s ease',
                borderRadius: '2px'
              }} />
            </div>
            {/* Progress Percentage */}
            <div style={{
              marginTop: '15px',
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '14px',
              fontWeight: '600',
              letterSpacing: '1px'
            }}>
              {Math.round(progress)}%
            </div>
          </div>
        </div>
        <div className="tj-preloader-overlay"></div>
      </div>

      {/* Back to Top */}
      <div id="tj-back-to-top">
        <span id="tj-back-to-top-percentage"></span>
      </div>
    </>
  );
}
