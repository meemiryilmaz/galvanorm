import React from 'react';

const StatsSection: React.FC = () => {
  return (
    <div id="stats" className="tj-countup-section" style={{ marginTop: '120px', marginBottom: '120px' }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="countup-wrap">
              
              {/* Stat 1 - Müşteri Memnuniyeti */}
              <div className="countup-item">
                <div className="inline-content">
                  <span className="odometer countup-number" data-count="100">100</span>
                  <span className="count-plus">%</span>
                </div>
                <span className="count-text">Müşteri Memnuniyeti.</span>
              </div>

              {/* Stat 2 - Uluslararası İşbirlikleri */}
              <div className="countup-item">
                <div className="inline-content">
                  <span className="odometer countup-number" data-count="7">7</span>
                  <span className="count-plus"></span>
                </div>
                <span className="count-text">Uluslararası İşbirlikleri</span>
              </div>

              {/* Stat 3 - Başarılı Proje */}
              <div className="countup-item">
                <div className="inline-content">
                  <span className="odometer countup-number" data-count="500">500</span>
                  <span className="count-plus">+</span>
                </div>
                <span className="count-text">Başarılı Proje</span>
              </div>

              {/* Stat 4 - Yıllık Tecrübe */}
              <div className="countup-item">
                <div className="inline-content">
                  <span className="odometer countup-number" data-count="25">25</span>
                  <span className="count-plus">+</span>
                </div>
                <span className="count-text">Yıllık Tecrübe</span>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
