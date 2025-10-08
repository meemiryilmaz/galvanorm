import React from 'react';

const TestimonialsSection: React.FC = () => {
  return (
    <section className="h5-project">
      <div className="tj-scroll-slider section-gap">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="sec-heading-wrap style-3">
                <span className="sub-title">
                  <i className="tji-box"></i>Referans Projelerimiz
                </span>
                <div className="heading-wrap-content">
                  <div className="sec-heading style-3">
                    <h2 className="sec-title text-anim">
                      Sınırları Aşmak, Hayalleri İnşa Etmek.
                    </h2>
                  </div>
                  <div className="btn-area">
                    <a className="tj-primary-btn" href="contact.html">
                      <span className="btn-text"><span>Daha Fazlası</span></span>
                      <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="project-wrapper h5-project-wrapper">
                
                {/* Project 1 - Askı Kaplama */}
                <div className="h5-project-item-wrapper tj-scroll-slider-item">
                  <div className="project-item h4-project-item h5-project-item">
                    <div className="project-img">
                      <img src="/images/project/aski.jpg" alt="Askı Kaplama" />
                    </div>
                    <div className="project-content">
                      <span className="categories">
                        <a href="portfolio-details.html">Askı Sistemleri</a>
                      </span>
                      <div className="project-text">
                        <h3 className="title">
                          <a href="portfolio-details.html">Otomatik Askı Kaplama Hatları</a>
                        </h3>
                      </div>
                      <p className="desc">
                        Yüksek kapasiteli tam otomatik askı sistemleri ile büyük parçaların hassas 
                        kaplama işlemleri. Maksimum verimlilik ve kalite garantisi sunuyoruz.
                      </p>
                      <a className="tj-primary-btn" href="portfolio-details.html">
                        <span className="btn-text"><span>Detaylı Bilgi</span></span>
                        <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Project 2 - Scrubber */}
                <div className="h5-project-item-wrapper tj-scroll-slider-item">
                  <div className="project-item h4-project-item h5-project-item">
                    <div className="project-img">
                      <img src="/images/project/scrubber.jpg" alt="Scrubber Sistemleri" />
                    </div>
                    <div className="project-content">
                      <span className="categories">
                        <a href="portfolio-details.html">Çevre Teknolojileri</a>
                      </span>
                      <div className="project-text">
                        <h3 className="title">
                          <a href="portfolio-details.html">Kimyasal Gaz Yıkama Sistemleri</a>
                        </h3>
                      </div>
                      <p className="desc">
                        Endüstriyel emisyonların filtrelenmesi için son teknoloji scrubber sistemleri. 
                        Çevre dostu üretim ve sürdürülebilirlik için yüksek performanslı çözümler.
                      </p>
                      <a className="tj-primary-btn" href="portfolio-details.html">
                        <span className="btn-text"><span>Detaylı Bilgi</span></span>
                        <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Project 3 - Katoforez */}
                <div className="h5-project-item-wrapper tj-scroll-slider-item">
                  <div className="project-item h4-project-item h5-project-item">
                    <div className="project-img">
                      <img src="/images/project/2.jpg" alt="Katoforez Kaplama" />
                    </div>
                    <div className="project-content">
                      <span className="categories">
                        <a href="portfolio-details.html">Katoforez</a>
                      </span>
                      <div className="project-text">
                        <h3 className="title">
                          <a href="portfolio-details.html">Katoforez Kaplama Tesisleri</a>
                        </h3>
                      </div>
                      <p className="desc">
                        Elektrostatik kaplama teknolojisi ile mükemmel korozyon direnci. Otomotiv sektörü 
                        ve endüstriyel uygulamalar için uzun ömürlü koruma çözümleri sunuyoruz.
                      </p>
                      <a className="tj-primary-btn" href="portfolio-details.html">
                        <span className="btn-text"><span>Detaylı Bilgi</span></span>
                        <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
