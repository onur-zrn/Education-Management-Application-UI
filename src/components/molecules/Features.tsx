import React from 'react';
import './Features.css';
import FeatureCard from '../atoms/FeatureCard';

const Features = () => {
  const featuresData = [
    {
      icon: '📚',
      title: 'Kaliteli İçerik' ,
      description: 'Uzman eğitmenler tarafından hazırlanan, güncel ve kapsamlı eğitim materyalleri ile öğrenin.'
    },
    {
      icon: '🎯',
      title: 'Kişiselleştirilmiş Öğrenme',
      description: 'Kendi hızınızda öğrenin ve kişisel gelişiminize odaklanın. Her seviyeye uygun içerikler.'
    },
    {
      icon: '🏆',
      title: 'Sertifika Programları',
      description: 'Tamamladığınız kurslar için geçerli sertifikalar alın ve kariyer hedeflerinize ulaşın.'
    },
    {
      icon: '💬',
      title: 'Canlı Destek',
      description: 'Öğrenme sürecinizde karşılaştığınız zorluklarda 7/24 uzman desteği alın.'
    },
    {
      icon: '📱',
      title: 'Mobil Erişim',
      description: 'İstediğiniz her yerden, her cihazdan eğitimlerinize erişin ve öğrenmeye devam edin.'
    },
    {
      icon: '🌟',
      title: 'Güncel Müfredat',
      description: 'Sektörün son trendlerini takip eden, sürekli güncellenen eğitim programları.'
    }
  ];

  return (
    <section id="about" className="features-section">
      <div className="container">
        <h2 className="features-title">
          Neden EduLearn?
        </h2>
        <div className="row g-4">
          {featuresData.map((feature, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <FeatureCard 
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;