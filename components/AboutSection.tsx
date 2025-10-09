'use client';

import React, { useState } from 'react';
import { FaIndustry, FaCogs, FaWater, FaRecycle, FaTools, FaCheckCircle } from 'react-icons/fa';

const AboutSection: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  
  const services = [
    { 
      icon: FaIndustry, 
      title: 'Galvaniz Hatları',
      desc: 'Endüstriyel ölçekte galvanizleme çözümleri' 
    },
    { 
      icon: FaCogs, 
      title: 'Otomasyon Sistemleri',
      desc: 'Akıllı üretim ve kontrol sistemleri'
    },
    { 
      icon: FaWater, 
      title: 'Kimyasal İşlemler',
      desc: 'Yüzey temizleme ve kaplama prosesleri'
    },
    { 
      icon: FaRecycle, 
      title: 'Çevre Dostu Çözümler',
      desc: 'Sürdürülebilir ve çevreye duyarlı sistemler'
    },
    { 
      icon: FaTools, 
      title: 'Bakım & Servis',
      desc: 'Kapsamlı teknik destek hizmetleri'
    },
    { 
      icon: FaCheckCircle, 
      title: 'Kalite Güvence',
      desc: 'ISO standartlarında kalite kontrol'
    }
  ];

  return (
    <section id="about" className="tj-about-intro-section" style={{ 
      padding: '100px 0',
      background: '#f8f9fa',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container">
        
        {/* Header Section */}
        <div className="row" style={{ marginBottom: '50px' }}>
          <div className="col-12 text-center">
            <span style={{
              color: '#FDB71A',
              fontSize: '14px',
              fontWeight: '600',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '15px',
              display: 'block'
            }}>Hizmetlerimiz</span>
            <h2 style={{
              fontSize: '42px',
              fontWeight: '700',
              color: '#1a1a1a',
              marginBottom: '20px',
              lineHeight: '1.2'
            }}>
              Üretim Endüstrisinden
              <br />
              Yaratıcı Özellikler
            </h2>
          </div>
        </div>

        {/* Services Grid */}
        <div className="row" style={{ marginBottom: '60px' }}>
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isHovered = hoveredCard === index;
            return (
              <div key={index} className="col-lg-4 col-md-6" style={{ marginBottom: '30px' }}>
                <div 
                  style={{
                    background: 'white',
                    borderRadius: '12px',
                    padding: '35px 30px',
                    height: '100%',
                    border: '2px solid',
                    borderColor: isHovered ? 'var(--tj-color-theme-primary)' : '#e8e8e8',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
                    boxShadow: isHovered ? '0 10px 30px rgba(0,0,0,0.1)' : '0 2px 10px rgba(0,0,0,0.05)',
                    position: 'relative'
                  }}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Icon with 3D effect */}
                  <div style={{
                    width: '70px',
                    height: '70px',
                    background: isHovered ? 'var(--tj-color-theme-primary)' : '#FDB71A',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '25px',
                    transition: 'all 0.3s ease',
                    transform: isHovered ? 'scale(1.1) rotate(5deg)' : 'scale(1) rotate(0deg)',
                    boxShadow: '0 5px 15px rgba(253, 183, 26, 0.3)'
                  }}>
                    <IconComponent style={{ fontSize: '32px', color: 'white' }} />
                  </div>

                  {/* Arrow Icon */}
                  <div style={{
                    position: 'absolute',
                    top: '25px',
                    right: '25px',
                    fontSize: '20px',
                    color: isHovered ? 'var(--tj-color-theme-primary)' : '#ccc',
                    transition: 'all 0.3s ease',
                    transform: isHovered ? 'translate(3px, -3px)' : 'translate(0, 0)'
                  }}>→</div>

                  {/* Title */}
                  <h4 style={{
                    fontSize: '20px',
                    fontWeight: '700',
                    color: '#1a1a1a',
                    marginBottom: '12px',
                    lineHeight: '1.3'
                  }}>{service.title}</h4>

                  {/* Description */}
                  <p style={{
                    fontSize: '14px',
                    color: '#666',
                    lineHeight: '1.6',
                    margin: 0
                  }}>{service.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* MORE SERVICES Button */}
        <div className="row">
          <div className="col-12 text-center">
            <a href="#services" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '15px 35px',
              background: 'transparent',
              border: '2px solid #1a1a1a',
              borderRadius: '8px',
              color: '#1a1a1a',
              fontSize: '14px',
              fontWeight: '600',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#1a1a1a';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#1a1a1a';
            }}>
              DAHA FAZLA HİZMET
              <span style={{ fontSize: '18px' }}>→</span>
            </a>
          </div>
        </div>

        {/* Large Galvanorm Logo */}
        <div className="row" style={{ marginTop: '80px' }}>
          <div className="col-12">
            <div style={{
              position: 'relative',
              width: '100%',
              height: '200px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden'
            }}>
              <img 
                src="/images/galvanormhero.png" 
                alt="Galvanorm"
                style={{
                  maxWidth: '100%',
                  maxHeight: '180px',
                  objectFit: 'contain',
                  opacity: '0.15',
                  filter: 'grayscale(100%)'
                }}
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
