import React from 'react';

const StatsSection: React.FC = () => {
  return (
    <div id="stats" className="tj-countup-section" style={{ marginTop: '120px', marginBottom: '120px' }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="countup-wrap" style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'nowrap', gap: '10px' }}>
              
              {/* Stat 1 - Kuruluş Yılı */}
              <div className="countup-item" style={{ flex: '0 1 auto', minWidth: '0', transform: 'scale(0.85)' }}>
                <div className="inline-content">
                  <span className="odometer countup-number" data-count="1999">1999</span>
                  <span className="count-plus"></span>
                </div>
                <span className="count-text">Kuruluş Yılımız</span>
              </div>

              {/* Stat 2 - Ülke Sayısı */}
              <div className="countup-item" style={{ flex: '0 1 auto', minWidth: '0', transform: 'scale(0.85)' }}>
                <div className="inline-content">
                  <span className="odometer countup-number" data-count="10">10</span>
                  <span className="count-plus">+</span>
                </div>
                <span className="count-text">Ülke</span>
              </div>

              {/* Stat 3 - Müşteri Sayısı */}
              <div className="countup-item" style={{ flex: '0 1 auto', minWidth: '0', transform: 'scale(0.85)' }}>
                <div className="inline-content">
                  <span className="odometer countup-number" data-count="200">200</span>
                  <span className="count-plus">+</span>
                </div>
                <span className="count-text">Müşteri</span>
              </div>

              {/* Stat 4 - Müşteri Memnuniyeti */}
              <div className="countup-item" style={{ flex: '0 1 auto', minWidth: '0', transform: 'scale(0.85)' }}>
                <div className="inline-content">
                  <span className="odometer countup-number" data-count="100">100</span>
                  <span className="count-plus">%</span>
                </div>
                <span className="count-text">Müşteri Memnuniyeti</span>
              </div>

              {/* Stat 5 - Yıllık Tecrübe */}
              <div className="countup-item" style={{ flex: '0 1 auto', minWidth: '0', transform: 'scale(0.85)' }}>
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
