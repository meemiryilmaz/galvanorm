'use client';

import React, { useState } from 'react';
import { FaShieldAlt, FaBullseye, FaCogs, FaLeaf, FaClipboardCheck, FaServer } from 'react-icons/fa';

const AboutSection: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  
  const features = [
    { icon: FaShieldAlt, title: 'Kaliteli ve G├╝venli Hizmet Anlay─▒┼ş─▒' },
    { icon: FaBullseye, title: 'Stratejik Hedefler' },
    { icon: FaCogs, title: 'Yenilik├ği M├╝hendislik ├ç├Âz├╝mleri' },
    { icon: FaLeaf, title: 'S├╝rd├╝r├╝lebilir ve Yenilik├ği ├ç├Âz├╝mler' },
    { icon: FaClipboardCheck, title: 'Standartlar─▒m─▒z ve Politikalar─▒m─▒z' },
    { icon: FaServer, title: 'G├╝├ğl├╝ ve G├╝venli Altyap─▒' }
  ];

  return (
    <section id="about" className="tj-about-intro-section section-gap section-gap-x" style={{ marginTop: '80px' }}>
      <div className="container">
        
        {/* Single Unified Box - Features + Content */}
        <div className="row" style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
          borderRadius: '16px',
          padding: '45px 40px',
          boxShadow: '0 8px 30px rgba(0,0,0,0.06)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          
          {/* 6 Icons Strip at Top */}
          <div className="col-12" style={{ marginBottom: '50px' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '15px',
              flexWrap: 'wrap'
            }}>
            {features.map((feature, index) => {
                const IconComponent = feature.icon;
                const isHovered = hoveredCard === index;
                return (
                  <div 
                    key={index}
                    style={{
                      flex: '1 1 140px',
                      minHeight: '120px',
                      padding: '20px 10px',
                      background: isHovered ? '#fff' : 'rgba(255,255,255,0.5)',
                      borderRadius: '10px',
                      border: '1px solid',
                      borderColor: isHovered ? 'var(--tj-color-theme-primary)' : 'rgba(0,0,0,0.06)',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
                      boxShadow: isHovered ? '0 5px 15px rgba(227, 6, 19, 0.12)' : 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      position: 'relative'
                    }}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    {/* Number Badge */}
                    <span style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: isHovered ? 'var(--tj-color-theme-primary)' : 'rgba(227, 6, 19, 0.1)',
                      color: isHovered ? '#fff' : 'var(--tj-color-theme-primary)',
                      fontSize: '11px',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.3s ease'
                    }}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    
                    {/* Icon */}
                    <div style={{
                      fontSize: '32px',
                      color: 'var(--tj-color-theme-primary)',
                      marginBottom: '10px',
                      transition: 'all 0.3s ease',
                      transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <IconComponent />
                    </div>
                    
                    {/* Title */}
                    <h6 style={{
                      fontSize: '12px',
                      fontWeight: '600',
                      color: '#1a1a1a',
                      margin: 0,
                      lineHeight: '1.3',
                      textAlign: 'center'
                    }}>
                      {feature.title}
                    </h6>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Left Side: Title */}
          <div className="col-lg-5" style={{ position: 'relative', zIndex: 2 }}>
            <div className="sec-heading">
              <span className="sub-title" style={{
                background: 'var(--tj-color-theme-primary)',
                color: 'white',
                padding: '10px 22px',
                borderRadius: '30px',
                fontSize: '12px',
                fontWeight: '700',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '25px',
                boxShadow: '0 4px 15px rgba(227, 6, 19, 0.25)',
                transition: 'all 0.3s ease'
              }}>
                <i className="tji-box" style={{ fontSize: '14px' }}></i>Hakk─▒m─▒zda
              </span>
              <h2 className="sec-title title-anim" style={{
                fontSize: '32px',
                lineHeight: '1.3',
                marginBottom: '0'
              }}>
                Yenilik├ği ve s├╝rd├╝r├╝lebilir <span style={{ 
                  color: 'var(--tj-color-theme-primary)',
                  position: 'relative'
                }}>y├╝zey i┼şleme hatlar─▒
                  <div style={{
                    position: 'absolute',
                    bottom: '-5px',
                    left: '0',
                    width: '100%',
                    height: '3px',
                    background: 'var(--tj-color-theme-primary)',
                    opacity: '0.3'
                  }} />
                </span>
              </h2>
            </div>
          </div>
          
          {/* Right Side: Content & Buttons */}
          <div className="col-lg-7" style={{ position: 'relative', zIndex: 2 }}>
            <div className="about-intro-content">
              <div className="about-intro-desc">
                <p style={{ 
                  marginBottom: '14px', 
                  lineHeight: '1.7',
                  fontSize: '15px',
                  color: '#444'
                }}>
                  GP Galvano Proje, 1999 y─▒l─▒ndan bu yana y├╝zey i┼şleme tesisleri alan─▒nda yenilik├ği ve g├╝venilir ├ğ├Âz├╝mler sunmaktad─▒r.
                </p>
                <p style={{ 
                  marginBottom: '14px', 
                  lineHeight: '1.7',
                  fontSize: '15px',
                  color: '#444'
                }}>
                  25 y─▒l─▒ a┼şk─▒n tecr├╝bemizle, hem yurt i├ğinde hem de uluslararas─▒ projelerde sekt├Âr├╝n ├Ânc├╝ firmalar─▒ndan biri olduk.
                </p>
                <p style={{ 
                  marginBottom: '28px', 
                  lineHeight: '1.7',
                  fontSize: '15px',
                  color: '#444'
                }}>
                  M├╝┼şteri odakl─▒ yakla┼ş─▒m─▒m─▒z, g├╝├ğl├╝ m├╝hendislik altyap─▒m─▒z ve s├╝rekli geli┼şimi esas alan Ar-Ge anlay─▒┼ş─▒m─▒z, her projede kalite ve verimlilik standartlar─▒n─▒ art─▒rmam─▒z─▒ sa─şl─▒yor.
                </p>
                <div className="banner-desc-area wow fadeInUp" data-wow-delay=".4s" style={{ marginTop: '10px' }}>
                  <a className="banner-link" href="/about" target="_blank" rel="noopener noreferrer">
                    <span><i className="tji-arrow-right-big"></i></span>
                  </a>
                  <div className="banner-desc" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <a href="/about" target="_blank" rel="noopener noreferrer" className="tj-btn-primary">
                      Hakk─▒m─▒zda
                    </a>
                    <a href="#projects" className="tj-btn-primary">
                      Referanslar
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
      <div className="bg-shape-1">
        <img src="/images/pattern-2.svg" alt="" />
      </div>
      <div className="bg-shape-2">
        <img src="/images/pattern-3.svg" alt="" />
      </div>
    </section>
  );
};

export default AboutSection;
