'use client';

import React from 'react';

const HeroSection: React.FC = () => {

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

        {/* Right Box - Image */}
        <div className="banner-right-box">
          <div 
            className="banner-img"
            style={{ 
              position: 'relative',
              width: '100%',
              height: '100%',
              overflow: 'hidden',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)'
            }}>
            <img 
              src="/images/galvanormhero.png" 
              alt="Galvanorm"
              style={{ 
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block'
              }}
            />
            
            {/* Subtle Overlay */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, rgba(227, 6, 19, 0.05) 0%, rgba(0, 0, 0, 0.05) 100%)',
              pointerEvents: 'none',
              borderRadius: '10px'
            }} />
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
