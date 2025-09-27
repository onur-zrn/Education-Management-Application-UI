import React from 'react';
import FeatureCard from '../../components/atoms/StudentFeatureCard';

const Features = () => {
  const featuresData = [
    {
      icon: '📐',
      title: 'Matematik',
      description: 'Temelden ileri seviyeye kadar matematiksel konuları kapsayan yapılar.',
      absenceCount: 2,
      grade: 88.5
    },

    {
      icon: '🌍',
      title: 'Sosyal Bilimler',
      description: 'Tarih, coğrafya, felsefe ve toplum bilgisi gibi disiplinlerle kapsamlı öğrenme.',
      absenceCount: 1,
      grade: 91.2
    },

    {
      icon: '🧪',
      title: 'Fen Bilimleri',
      description: 'Deney ve teori temelli fen bilgisi dersleriyle bilimsel düşünceyi keşfedin.',
      absenceCount: 5,
      grade: 45.0
    },

    {
      icon: '🎨',
      title: 'Sanat',
      description: 'Yaratıcılığınızı geliştirici sanat eğitimi; resim, müzik ve el sanatları.',
      absenceCount: 0,
      grade: 90.0
    },

    {
      icon: '🗣️',
      title: 'Yabancı Dil',
      description: 'İletişim odaklı yaklaşımla pratik dil becerilerinizi geliştirin.',
      absenceCount: 4,
      grade: 52.5
    },

    {
      icon: '📖',
      title: 'Türk Dili ve Edebiyatı',
      description: 'Dil bilgisi ve edebi eserlerle kültürel birikiminizi güçlendirin.',
      absenceCount: 3,
      grade: 37.4
    },
  ];

  return (
    <section id="about" className="features-section">
      <div className="container">
        <h2 className="features-title">
          Dersler
        </h2>
        <div className="row g-4">
          {featuresData.map((feature, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <FeatureCard 
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                absenceCount={feature.absenceCount}
                grade={feature.grade}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;