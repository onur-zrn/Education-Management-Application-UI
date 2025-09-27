import React  from 'react';
import '../../components/molecules/Stats.css'; 


const Stats = () => {
  const statsData = [
    { icon: '📌', date: '10.07.2025', label: 'Yaz dönemi için kayıtlar başlamıştır.' },
    { icon: '📌', date: "09.07.2025", label: "Final sınavları 15 Temmuz'da başlayacaktır." },
    { icon: '📌', date: '08.07.2025', label: 'Spor etkinlikleri için kayıtlar başlayacaktır.' },
  ];

  return (
    <section id="stats" className="stats-section">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="stats-title">
            📢 DUYURULAR
          </h2>
        </div>
        <div className="row g-4 justify-content-center">
          {statsData.map((stat, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-date">{stat.date}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
