import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="tj-about-intro-section section-gap section-gap-x" style={{ marginTop: '80px' }}>
      <div className="container">
        <div className="row align-items-center">
          
          {/* Left Side: Content */}
          <div className="col-lg-6 order-lg-1 order-2">
            <div className="about-intro-content">
              <div className="sec-heading">
                <span className="sub-title">
                  <i className="tji-box"></i>Kurumsal Kimliğimiz
                </span>
                <h2 className="sec-title title-anim">
                  Endüstriyel Yüzey İşlemde <span>Öncü</span> ve <span>Güvenilir</span> Partner
                </h2>
              </div>
              <div className="about-intro-desc">
                <p style={{ marginBottom: '20px', lineHeight: '1.8' }}>
                  <strong>GP Galvanorm Proje</strong>, 1999 yılından bu yana galvaniz ve yüzey işlem 
                  teknolojilerinde uzmanlaşmış, Türkiye&apos;nin önde gelen mühendislik ve proje 
                  çözümleri sağlayıcısıdır. Çeyrek asırlık deneyimimizle, otomotiv, beyaz eşya, 
                  metal işleme ve ağır sanayi sektörlerine anahtar teslim tesis çözümleri sunuyoruz.
                </p>
                <p style={{ marginBottom: '20px', lineHeight: '1.8' }}>
                  Mühendislik mükemmelliyeti, inovasyon ve sürdürülebilirlik ilkelerimiz doğrultusunda, 
                  eloksal, katoforez, galvaniz ve tambur kaplama sistemlerinden kimyasal arıtma ve 
                  otomasyon çözümlerine kadar geniş bir yelpazede hizmet veriyoruz.
                </p>
                <p style={{ lineHeight: '1.8' }}>
                  ISO 9001 kalite yönetim sistemi sertifikasına sahip firmamız, yerli ve yabancı 
                  önde gelen markaların tercihi olarak, endüstriyel üretimde verimlilik, kalite ve 
                  çevre duyarlılığını en üst seviyede birleştiren projeler geliştirmektedir.
                </p>
              </div>
            </div>
          </div>
          
          {/* Right Side: Visual Grid */}
          <div className="col-lg-6 order-lg-2 order-1">
            <div className="about-visual-grid">
              <div className="visual-card card-1">
                <div className="card-icon">
                  <i className="tji-excellence"></i>
                </div>
                <h4>Mühendislik Mükemmelliyeti</h4>
                <p>Alman teknolojisi ve Türk mühendisliğinin birleşimi</p>
              </div>
              <div className="visual-card card-2">
                <div className="card-icon">
                  <i className="tji-service-2"></i>
                </div>
                <h4>Ar-Ge & İnovasyon</h4>
                <p>Sürekli gelişen teknoloji ile endüstri 4.0 çözümleri</p>
              </div>
              <div className="visual-card card-3">
                <div className="card-icon">
                  <i className="tji-service-4"></i>
                </div>
                <h4>Çevre ve Kalite</h4>
                <p>ISO sertifikalı, sıfır atık hedefli üretim anlayışı</p>
              </div>
              <div className="visual-card card-4">
                <div className="card-icon">
                  <i className="tji-service-1"></i>
                </div>
                <h4>Küresel Tecrübe</h4>
                <p>15+ ülkede başarıyla tamamlanmış projeler</p>
              </div>
              <div className="grid-shape shape-1"></div>
              <div className="grid-shape shape-2"></div>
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
