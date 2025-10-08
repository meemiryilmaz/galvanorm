import React from 'react';

const FooterSection: React.FC = () => {
  return (
    <footer className="tj-footer-section footer-2 h5-footer h6-footer h8-footer section-gap-x">
      <div className="footer-main-area h8-footer-main">
        <div className="container">
          <div className="row justify-content-between">
            
            {/* Column 1 - Konum */}
            <div className="col-xl-3 col-lg-3 col-md-6">
              <div className="footer-widget widget-contact h6-footer-contact h8-footer-contact wow fadeInUp" data-wow-delay=".3s">
                <h5 className="title">Konum</h5>
                <div className="footer-contact-info">
                  <div className="contact-item">
                    <span>Çerkeşli OSB, İmes 8.Cadde No:23, 41455 Dilovası/Kocaeli, Türkiye</span>
                  </div>
                  <div className="contact-item">
                    <a href="tel:0-262-503-9553">0-262-503-9553</a>
                    <a href="mailto:gp@galvanorm.com">gp@galvanorm.com</a>
                  </div>
                  <div className="contact-item">
                    <span><i className="tji-clock"></i> Pzt-Cmt 10:00-21:00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2 - Kurumsal */}
            <div className="col-xl-3 col-lg-3 col-md-6">
              <div className="footer-widget footer-col-2 widget-nav-menu h6-footer-col-2 h8-footer-col-2 wow fadeInUp" data-wow-delay=".4s">
                <h5 className="title">Kurumsal</h5>
                <ul>
                  <li><a href="#">Misyon-Vizyon</a></li>
                  <li><a href="#">Hakkımızda</a></li>
                  <li><a href="#">Etik</a></li>
                  <li><a href="#">Sürdürülebilirlik</a></li>
                  <li><a href="#">Sertifikalar</a></li>
                </ul>
              </div>
            </div>

            {/* Column 3 - Kaynaklar */}
            <div className="col-xl-2 col-lg-2 col-md-6">
              <div className="footer-widget footer-col-3 widget-nav-menu h6-footer-col-3 h8-footer-col-3 wow fadeInUp" data-wow-delay=".5s">
                <h5 className="title">Kaynaklar</h5>
                <ul>
                  <li><a href="#">Kariyer</a></li>
                  <li><a href="#">İş İlanları</a></li>
                  <li><a href="#">SSS</a></li>
                  <li><a href="#">İletişim</a></li>
                  <li><a href="#">KVKK</a></li>
                </ul>
              </div>
            </div>

            {/* Column 4 - Harita */}
            <div className="col-xl-4 col-lg-4 col-md-6">
              <div className="footer-widget widget-map h6-footer-map h8-footer-map wow fadeInUp" data-wow-delay=".6s">
                <h5 className="title">Harita</h5>
                <div className="footer-map-container">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3014.8423456789!2d29.5123456!3d40.7890123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ3JzIwLjQiTiAyOcKwMzAnNDQuNCJF!5e0!3m2!1str!2str!4v1234567890123!5m2!1str!2str" 
                    width="100%" 
                    height="250" 
                    style={{ border: 0, borderRadius: '10px' }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Copyright Area */}
      <div className="tj-copyright-area-2 h5-footer-copyright h8-footer-copyright">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="copyright-content-area">
                <div className="copyright-text">
                  <p>© 2025 Galvanorm Tüm hakları saklıdır</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Shapes */}
      <div className="bg-shape-1">
        <img src="/images/pattern-2.svg" alt="" />
      </div>
      <div className="bg-shape-2">
        <img src="/images/pattern-3.svg" alt="" />
      </div>
    </footer>
  );
};

export default FooterSection;
