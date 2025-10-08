import React from 'react';

const ProjectsSection: React.FC = () => {
  return (
    <section className="tj-service-section-5 section-gap">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="sec-heading style-4 text-center">
              <span className="sub-title wow fadeInUp" data-wow-delay=".3s">
                <i className="tji-box"></i>Çözümlerimiz
              </span>
              <h2 className="sec-title title-anim">
                Endüstriyel Galvaniz Kaplama Teknolojileri
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div className="service-wrapper">
              
              {/* Service Card 1 - Katoforez */}
              <div className="service-item style-5 service-stack">
                <div className="service-content-area">
                  <div className="service-icon">
                    <i className="tji-service-1"></i>
                  </div>
                  <div className="service-content">
                    <span className="no">01.</span>
                    <h3 className="title">
                      <a href="service-details.html">Katoforez Kaplama Sistemleri</a>
                    </h3>
                    <p className="desc">
                      Elektrostatik kaplama teknolojisi ile mükemmel korozyon direnci ve yüzey 
                      kalitesi. Otomotiv ve endüstriyel uygulamalar için ideal çözüm.
                    </p>
                    <a className="tj-primary-btn" href="service-details.html">
                      <span className="btn-text"><span>Detaylı Bilgi</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                    </a>
                  </div>
                </div>
                <div className="service-img">
                  <img src="/images/project/Katofrez.jpg" alt="Katoforez Kaplama Sistemleri" />
                </div>
              </div>

              {/* Service Card 2 - Askı Sistemleri */}
              <div className="service-item style-5 service-stack">
                <div className="service-content-area">
                  <div className="service-icon">
                    <i className="tji-service-2"></i>
                  </div>
                  <div className="service-content">
                    <span className="no">02.</span>
                    <h3 className="title">
                      <a href="service-details.html">Otomatik Askı Kaplama Hatları</a>
                    </h3>
                    <p className="desc">
                      Yüksek kapasiteli tam otomatik askı sistemleri ile büyük parçaların hassas 
                      kaplama işlemleri. Maksimum verimlilik ve kalite garantisi.
                    </p>
                    <a className="tj-primary-btn" href="service-details.html">
                      <span className="btn-text"><span>Detaylı Bilgi</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                    </a>
                  </div>
                </div>
                <div className="service-img">
                  <img src="/images/project/aski.jpg" alt="Otomatik Askı Kaplama Hatları" />
                </div>
              </div>

              {/* Service Card 3 - Scrubber */}
              <div className="service-item style-5">
                <div className="service-content-area">
                  <div className="service-icon">
                    <i className="tji-service-3"></i>
                  </div>
                  <div className="service-content">
                    <span className="no">03.</span>
                    <h3 className="title">
                      <a href="service-details.html">Kimyasal Gaz Yıkama Sistemleri</a>
                    </h3>
                    <p className="desc">
                      Çevre dostu scrubber teknolojisi ile endüstriyel emisyonların filtrelenmesi. 
                      Sürdürülebilir üretim için yüksek performanslı hava kalitesi kontrol sistemi.
                    </p>
                    <a className="tj-primary-btn" href="service-details.html">
                      <span className="btn-text"><span>Detaylı Bilgi</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                    </a>
                  </div>
                </div>
                <div className="service-img">
                  <img src="/images/project/scrubber.jpg" alt="Kimyasal Gaz Yıkama Sistemleri" />
                </div>
              </div>

            </div>
            
            <div className="service-bottom-text">
              <p className="desc">
                <span>
                  <i className="tji-box"></i>Özel ihtiyaçlarınıza uygun galvaniz çözümleri için{' '}
                  <a href="contact.html">Bizimle İletişime Geçin</a>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
