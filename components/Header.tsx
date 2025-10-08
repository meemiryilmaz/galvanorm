import React from 'react';

const Header: React.FC = () => {
  return (
    <>
      {/* start: Header Area */}
      <header className="header-area header-1 header-absolute section-gap-x">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="header-wrapper">
                {/* site logo */}
                <div className="site_logo">
                  <a className="logo" href="index.html">
                    <img alt="Galvanorm Logo" src="/images/Varlık 1.png" />
                  </a>
                </div>
                {/* navigation */}
                <div className="menu-area d-none d-lg-inline-flex align-items-center">
                  <nav className="mainmenu" id="mobile-menu">
                    <ul>
                      <li className="current-menu-ancestor"><a href="#hero">Anasayfa</a></li>
                      <li><a href="#about">Hakkımızda</a></li>
                      <li><a href="#services">Hizmetlerimiz</a></li>
                      <li><a href="portfolio.html">Referanslarımız</a></li>
                    </ul>
                  </nav>
                </div>
                {/* header right info */}
                <div className="header-right-item d-none d-lg-inline-flex">
                  <div className="header-button">
                    <a className="tj-primary-btn" href="contact.html">
                      <span className="btn-text"><span>İletişim</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                    </a>
                  </div>
                  <div className="language-switcher">
                    <a href="#" className="lang-btn" id="current-lang" title="Dil: Türkçe">
                      <span className="lang-text">TR</span>
                    </a>
                  </div>
                  <div className="menu_bar menu_offcanvas d-none d-lg-inline-flex">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
                {/* menu bar */}
                <div className="menu_bar mobile_menu_bar d-lg-none">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* end: Header Area */}

      {/* start: Sticky Header */}
      <header className="header-area header-1 header-duplicate header-sticky section-gap-x">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="header-wrapper">
                {/* site logo */}
                <div className="site_logo">
                  <a className="logo" href="index.html">
                    <img alt="Galvanorm Logo" src="/images/Varlık 1.png" />
                  </a>
                </div>
                {/* navigation */}
                <div className="menu-area d-none d-lg-inline-flex align-items-center">
                  <nav className="mainmenu">
                    <ul>
                      <li className="current-menu-ancestor"><a href="#hero">Anasayfa</a></li>
                      <li><a href="#about">Hakkımızda</a></li>
                      <li><a href="#services">Hizmetlerimiz</a></li>
                      <li><a href="portfolio.html">Referanslarımız</a></li>
                    </ul>
                  </nav>
                </div>
                {/* header right info */}
                <div className="header-right-item d-none d-lg-inline-flex">
                  <div className="header-button">
                    <a className="tj-primary-btn" href="contact.html">
                      <span className="btn-text"><span>İletişim</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                    </a>
                  </div>
                  <div className="language-switcher">
                    <a href="#" className="lang-btn" id="sticky-lang" title="Dil: Türkçe">
                      <span className="lang-text">TR</span>
                    </a>
                  </div>
                  <div className="menu_bar menu_offcanvas d-none d-lg-inline-flex">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
                {/* menu bar */}
                <div className="menu_bar mobile_menu_bar d-lg-none">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* end: Sticky Header */}
    </>
  );
};

export default Header;
