import React from 'react';

const ClientsSection: React.FC = () => {
  return (
    <section 
      id="clients" 
      className="tj-client-section client-section-gap wow fadeInUp" 
      data-wow-delay=".4s" 
      style={{ marginTop: '80px', marginBottom: '80px' }}
    >
      <div className="container-fluid client-container">
        <div className="row">
          <div className="col-12">
            <div className="client-content">
              <h5 className="sec-title">
                Bize <span className="client-numbers">Güvenen</span>{' '}
                <span className="client-text">İş</span> Ortaklarımız
              </h5>
            </div>
            <div className="swiper client-slider client-slider-1">
              <div className="swiper-wrapper">
                
                {/* Client 1 */}
                <div className="swiper-slide client-item">
                  <div className="client-logo">
                    <img alt="Client Logo" src="/images/1.png" />
                  </div>
                </div>

                {/* Client 2 */}
                <div className="swiper-slide client-item">
                  <div className="client-logo">
                    <img alt="Client Logo" src="/images/2.png" />
                  </div>
                </div>

                {/* Client 3 */}
                <div className="swiper-slide client-item">
                  <div className="client-logo">
                    <img alt="Client Logo" src="/images/3.png" />
                  </div>
                </div>

                {/* Client 4 */}
                <div className="swiper-slide client-item">
                  <div className="client-logo">
                    <img alt="Client Logo" src="/images/4.png" />
                  </div>
                </div>

                {/* Client 5 (repeat) */}
                <div className="swiper-slide client-item">
                  <div className="client-logo">
                    <img alt="Client Logo" src="/images/2.png" />
                  </div>
                </div>

                {/* Client 6 (repeat) */}
                <div className="swiper-slide client-item">
                  <div className="client-logo">
                    <img alt="Client Logo" src="/images/1.png" />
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

export default ClientsSection;
