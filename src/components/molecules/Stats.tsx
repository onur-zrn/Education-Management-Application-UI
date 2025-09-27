import React, { useState, useEffect } from 'react';
import './Stats.css';

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedValues, setAnimatedValues] = useState([0, 0, 0, 0]);

  const statsData = [
    { target: 10000, label: 'Mutlu Öğrenci', suffix: '+', icon: '👨‍🎓' },
    { target: 150, label: 'Kurs Seçeneği', suffix: '+', icon: '📚' },
    { target: 50, label: 'Uzman Eğitmen', suffix: '+', icon: '👩‍🏫' },
    { target: 95, label: 'Memnuniyet Oranı', suffix: '%', icon: '⭐' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isVisible) {
          setIsVisible(true);
          
          statsData.forEach((stat, index) => {
            let current = 0;
            const increment = stat.target / 100;
            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.target) {
                current = stat.target;
                clearInterval(timer);
              }
              setAnimatedValues(prev => {
                const newValues = [...prev];
                newValues[index] = Math.floor(current);
                return newValues;
              });
            }, 20);
          });
        }
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById('stats');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section id="stats" className="stats-section">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="stats-title">
            Başarılarımızla Gurur Duyuyoruz
          </h2>
          <p className="stats-subtitle">
            Binlerce öğrencimizin başarı hikayesinin bir parçası olun
          </p>
        </div>
        
        <div className="row g-4">
          {statsData.map((stat, index) => (
            <div key={index} className="col-lg-3 col-md-6">
              <div className="stat-card text-center">
                <div className="stat-icon">
                  {stat.icon}
                </div>
                <div className="stat-number">
                  {animatedValues[index].toLocaleString()}{stat.suffix}
                </div>
                <div className="stat-label">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;