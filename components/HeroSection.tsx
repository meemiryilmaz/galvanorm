'use client';

import React, { useEffect, useRef, useState } from 'react';

interface VimeoPlayer {
  play: () => Promise<void>;
  pause: () => Promise<void>;
  setVolume: (volume: number) => Promise<void>;
  setPlaybackRate: (rate: number) => Promise<void>;
  on: (event: string, callback: () => void) => void;
}

interface VimeoPlayerConstructor {
  new (element: HTMLIFrameElement): VimeoPlayer;
}

declare global {
  interface Window {
    Vimeo?: {
      Player: VimeoPlayerConstructor;
    };
  }
}

const HeroSection: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [player, setPlayer] = useState<VimeoPlayer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [showPlayIcon, setShowPlayIcon] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);

  useEffect(() => {
    // Vimeo Player API'yi yükle
    const loadVimeoPlayer = () => {
      const script = document.createElement('script');
      script.src = 'https://player.vimeo.com/api/player.js';
      script.async = true;
      
      script.onload = () => {
        // Script yükledikten sonra kısa bir gecikme ile player oluştur
        setTimeout(() => {
          if (iframeRef.current && window.Vimeo) {
            try {
              const vimeoPlayer = new window.Vimeo.Player(iframeRef.current);
              setPlayer(vimeoPlayer);

              // Video durumunu dinle
              vimeoPlayer.on('play', () => setIsPlaying(true));
              vimeoPlayer.on('pause', () => setIsPlaying(false));
              vimeoPlayer.on('loaded', () => {
                setTimeout(() => setVideoLoaded(true), 300);
              });
              
              console.log('Vimeo Player başarıyla yüklendi');
            } catch (error) {
              console.error('Vimeo Player hatası:', error);
            }
          }
        }, 500);
      };
      
      script.onerror = () => {
        console.error('Vimeo Player API yüklenemedi');
      };
      
      document.body.appendChild(script);
      
      return script;
    };
    
    // Eğer Vimeo zaten yüklüyse direkt kullan
    if (window.Vimeo) {
      if (iframeRef.current) {
        const vimeoPlayer = new window.Vimeo.Player(iframeRef.current);
        setPlayer(vimeoPlayer);
        vimeoPlayer.on('play', () => setIsPlaying(true));
        vimeoPlayer.on('pause', () => setIsPlaying(false));
      }
      return;
    }
    
    const script = loadVimeoPlayer();

    return () => {
      if (script && document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const togglePlay = async () => {
    if (!player) {
      console.log('Player henüz hazır değil');
      return;
    }
    
    try {
      if (isPlaying) {
        await player.pause();
        setIsPlaying(false);
        console.log('Video durduruldu');
      } else {
        await player.play();
        setIsPlaying(true);
        console.log('Video oynatılıyor');
      }
      
      // Show play/pause icon animation
      setShowPlayIcon(true);
      setTimeout(() => setShowPlayIcon(false), 1000);
    } catch (error) {
      console.error('Play/Pause hatası:', error);
    }
  };

  const toggleMute = async () => {
    if (!player) {
      console.log('Player henüz hazır değil');
      return;
    }
    
    try {
      if (isMuted) {
        await player.setVolume(1);
        setIsMuted(false);
        console.log('Ses açıldı');
      } else {
        await player.setVolume(0);
        setIsMuted(true);
        console.log('Ses kapatıldı');
      }
    } catch (error) {
      console.error('Mute/Unmute hatası:', error);
    }
  };

  const changeSpeed = async (speed: number) => {
    if (!player) {
      console.log('Player henüz hazır değil');
      return;
    }
    
    try {
      await player.setPlaybackRate(speed);
      setPlaybackRate(speed);
      setShowSpeedMenu(false);
      console.log(`Hız değiştirildi: ${speed}x`);
    } catch (error) {
      console.error('Hız değiştirme hatası:', error);
    }
  };

  return (
    <section id="hero" className="tj-banner-section section-gap-x">
      <div className="banner-area">
        
        {/* Left Box - Content */}
        <div className="banner-left-box">
          <div className="banner-content">
            <span className="sub-title wow fadeInDown" data-wow-delay=".2s">
              <i className="tji-excellence"></i> 25 YILLIK DENEYİM
            </span>
            <h1 className="banner-title title-anim">
              Yüzey İşleme Tesislerinde <span>Mükemmelliğin Mühendisliği.</span>
            </h1>
            <div className="banner-desc-area wow fadeInUp" data-wow-delay=".7s">
              <a className="banner-link" href="about.html" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '60px',
                  height: '60px',
                  animation: 'rotate3D 8s ease-in-out infinite',
                  transformStyle: 'preserve-3d'
                }}>
                  <img 
                    src="/images/favicon.svg" 
                    alt="Logo" 
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      display: 'block'
                    }}
                  />
                </span>
              </a>
              <style jsx>{`
                @keyframes rotate3D {
                  0% {
                    transform: perspective(400px) rotateY(0deg) rotateX(0deg);
                  }
                  25% {
                    transform: perspective(400px) rotateY(180deg) rotateX(10deg);
                  }
                  50% {
                    transform: perspective(400px) rotateY(360deg) rotateX(0deg);
                  }
                  75% {
                    transform: perspective(400px) rotateY(180deg) rotateX(-10deg);
                  }
                  100% {
                    transform: perspective(400px) rotateY(0deg) rotateX(0deg);
                  }
                }
              `}</style>
              <div className="banner-desc">
                Galvano sistemleri, otomatik askı kaplama ve özel tasarım çözümlerle sanayinin her alanına değer katıyoruz.
              </div>
            </div>
          </div>
          <div className="banner-shape">
            <img alt="" src="/images/qLNZY8G2Zoyp.webp" />
          </div>
        </div>

        {/* Right Box - Video with Controls */}
        <div className="banner-right-box">
          <div 
            className="banner-img banner-video"
            style={{ 
              position: 'relative',
              width: '100%',
              height: '100%',
              opacity: videoLoaded ? 1 : 0,
              transition: 'opacity 1.5s ease-in-out',
              overflow: 'hidden',
              borderRadius: '10px'
            }}>
            <iframe 
              ref={iframeRef}
              src="https://player.vimeo.com/video/1123652493?badge=0&byline=0&title=0&portrait=0&autopause=0&autoplay=0&muted=1&loop=1&controls=0&background=0"
              frameBorder="0" 
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
              referrerPolicy="strict-origin-when-cross-origin"
              title="Galvanorm Video"
              allowFullScreen
              style={{ 
                position: 'absolute', 
                top: '50%', 
                left: '50%', 
                width: '140%', 
                height: '140%', 
                transform: 'translate(-50%, -50%)',
                border: 'none',
                display: 'block'
              }}
            />
            
            {/* Gray Overlay */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.3) 0%, rgba(26, 26, 26, 0.25) 100%)',
              pointerEvents: 'none',
              borderRadius: '10px',
              zIndex: 1
            }} />
            
            {/* Clickable Overlay - For video control */}
            <div 
              onClick={togglePlay}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                cursor: 'pointer',
                zIndex: 10
              }}
            />
            
            {/* Center Play/Pause Icon - Shows on click */}
            {showPlayIcon && (
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 50,
                animation: 'fadeInOut 1s ease',
                pointerEvents: 'none'
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.95)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                  border: '2px solid rgba(255, 255, 255, 1)'
                }}>
                  {isPlaying ? (
                    // Play Icon
                    <div style={{
                      width: 0,
                      height: 0,
                      borderLeft: '20px solid #1a1a1a',
                      borderTop: '12px solid transparent',
                      borderBottom: '12px solid transparent',
                      marginLeft: '4px'
                    }} />
                  ) : (
                    // Pause Icon
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <div style={{
                        width: '6px',
                        height: '28px',
                        background: '#1a1a1a',
                        borderRadius: '2px'
                      }} />
                      <div style={{
                        width: '6px',
                        height: '28px',
                        background: '#1a1a1a',
                        borderRadius: '2px'
                      }} />
                    </div>
                  )}
                </div>
              </div>
            )}
            
            {/* Speed Menu */}
            {showSpeedMenu && (
              <div style={{
                position: 'absolute',
                bottom: '75px',
                right: '75px',
                background: 'rgba(0, 0, 0, 0.9)',
                borderRadius: '8px',
                padding: '8px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                zIndex: 101
              }}>
                {[0.5, 0.75, 1, 1.25, 1.5].map(speed => (
                  <button
                    key={speed}
                    onClick={(e) => {
                      e.stopPropagation();
                      changeSpeed(speed);
                    }}
                    style={{
                      display: 'block',
                      width: '100%',
                      padding: '8px 16px',
                      background: playbackRate === speed ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                      color: 'white',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontSize: '14px',
                      borderRadius: '4px',
                      marginBottom: speed === 1.5 ? '0' : '4px',
                      transition: 'background 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      if (playbackRate !== speed) {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (playbackRate !== speed) {
                        e.currentTarget.style.background = 'transparent';
                      }
                    }}
                  >
                    {speed === 1 ? 'Normal' : `${speed}x`}
                  </button>
                ))}
              </div>
            )}

            {/* Speed Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowSpeedMenu(!showSpeedMenu);
              }}
              className="video-control-btn"
              title="Oynatma Hızı"
              style={{
                position: 'absolute',
                bottom: '20px',
                right: '75px',
                width: '45px',
                height: '45px',
                borderRadius: '50%',
                background: 'rgba(0, 0, 0, 0.6)',
                border: '2px solid rgba(255, 255, 255, 0.5)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)',
                fontSize: '12px',
                fontWeight: 'bold',
                zIndex: 100
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
                e.currentTarget.style.color = 'black';
                e.currentTarget.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0, 0, 0, 0.6)';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {playbackRate}x
            </button>

            {/* Mute Button - Always visible in corner */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleMute();
              }}
              className="video-control-btn"
              title={isMuted ? 'Sesi Aç' : 'Sesi Kapat'}
              style={{
                position: 'absolute',
                bottom: '20px',
                right: '20px',
                width: '45px',
                height: '45px',
                borderRadius: '50%',
                background: 'rgba(0, 0, 0, 0.6)',
                border: '2px solid rgba(255, 255, 255, 0.5)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                backdropFilter: 'blur(10px)',
                fontSize: '18px',
                zIndex: 100
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
                e.currentTarget.style.color = 'black';
                e.currentTarget.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0, 0, 0, 0.6)';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {isMuted ? '🔇' : '🔊'}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
