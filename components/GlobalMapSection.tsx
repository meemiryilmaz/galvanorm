import React from 'react';

const GlobalMapSection: React.FC = () => {
  return (
    <section id="global-map" className="tj-contact-section section-gap section-gap-x" style={{ marginTop: '80px' }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="sec-heading text-center">
              <h2 className="sec-title title-anim">
                Çalıştığımız <span>Ülkeler</span>
              </h2>
            </div>
          </div>
        </div>
        <div className="row justify-content-center">
          <div className="col-xl-10 col-lg-11">
            <div className="global-map wow fadeInUp" data-wow-delay=".3s">
              <div className="global-map-img">
                <img alt="Image" src="/images/GsYfrFpVHxXt.svg" />
                
                {/* Location 1 - Morocco */}
                <div className="location-indicator loc-1">
                  <div className="location-tooltip">
                    <span>Morocco</span>
                    <p>Lorem ipsum dolor sit amet.</p>
                  </div>
                </div>

                {/* Location 2 - Mısır */}
                <div className="location-indicator loc-2">
                  <div className="location-tooltip">
                    <span>Mısır</span>
                    <p>Lorem ipsum dolor sit amet.</p>
                  </div>
                </div>

                {/* Location 3 - Italy */}
                <div className="location-indicator loc-3">
                  <div className="location-tooltip">
                    <span>Italy</span>
                    <p>Lorem ipsum dolor sit amet.</p>
                  </div>
                </div>

                {/* Location 4 - Romanya */}
                <div className="location-indicator loc-4">
                  <div className="location-tooltip">
                    <span>Romanya</span>
                    <p>Lorem ipsum dolor sit amet.</p>
                  </div>
                </div>

                {/* Location 5 - Ukrayna */}
                <div className="location-indicator loc-5">
                  <div className="location-tooltip">
                    <span>Ukranya</span>
                    <p>Lorem ipsum dolor sit amet.</p>
                  </div>
                </div>

                {/* Location 6 - Rusya */}
                <div className="location-indicator loc-6">
                  <div className="location-tooltip">
                    <span>Rusya</span>
                    <p>Lorem ipsum dolor sit amet.</p>
                  </div>
                </div>

                {/* Location 7 - Almanya */}
                <div className="location-indicator loc-7">
                  <div className="location-tooltip">
                    <span>Almanya</span>
                    <p>Lorem ipsum dolor sit amet.</p>
                  </div>
                </div>

                {/* Location 8 - Azerbeycan */}
                <div className="location-indicator loc-8">
                  <div className="location-tooltip">
                    <span>Azerbeycan</span>
                    <p>Lorem ipsum dolor sit amet.</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-shape-1">
        <img alt="" src="/images/YEjq0UTd9N6z.svg" />
      </div>
      <div className="bg-shape-2">
        <img alt="" src="/images/DDWcUCPX2XQa.svg" />
      </div>
    </section>
  );
};

export default GlobalMapSection;
