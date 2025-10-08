'use client';

export default function OffcanvasMenu() {
  return (
    <>
      {/* Offcanvas Menu for Desktop (d-none d-lg-block) */}
      <div className="tj-offcanvas-area d-none d-lg-block">
        <div className="hamburger_bg"></div>
        <div className="hamburger_wrapper">
          <div className="hamburger_inner">
            <div className="hamburger_top d-flex align-items-center justify-content-between">
              <div className="hamburger_logo">
                <a className="mobile_logo" href="/">
                  <img alt="Logo" src="/images/Varlık 1.png" />
                </a>
              </div>
              <div className="hamburger_close">
                <button className="hamburger_close_btn">
                  <i className="fa-thin fa-times"></i>
                </button>
              </div>
            </div>
            <div className="offcanvas-text">
              <p>
                GalvaNorm ekibiyle iletişime geçerek gelişmiş kaplama çözümlerine doğru bir 
                yolculuğa çıkın. İster özel gereksinimleriniz olsun, ister uzman rehberliğine 
                ihtiyacınız, biz buradayız ve kaplama süreçlerinizi yükseltmek için iş birliği 
                yapmaya hazırız.
              </p>
            </div>
            <div className="hamburger-infos">
              <h5 className="hamburger-title">Bize Ulaşın</h5>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="subtitle">Telefon</span>
                  <a className="contact-link" href="tel:0-262-503-9553">
                    0-262-503-9553
                  </a>
                </div>
                <div className="contact-item">
                  <span className="subtitle">E Posta</span>
                  <a className="contact-link" href="mailto:gp@galvanorm.com">
                    gp@galvanorm.com
                  </a>
                </div>
                <div className="contact-item">
                  <span className="subtitle">Adres</span>
                  <span className="contact-link">
                    Çerkeşli OSB Mahallesi İmes 8. Cadde No:23 Dilovası/Kocaeli
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="hamburger-socials">
            <h5 className="hamburger-title">Sosyal Medya</h5>
            <div className="social-links style-3">
              <ul>
                <li>
                  <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-facebook-f"></i>
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                </li>
                <li>
                  <a href="https://x.com/" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-x-twitter"></i>
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-linkedin-in"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
