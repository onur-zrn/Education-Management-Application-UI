import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title animate-fade-in-up">
            Geleceğinizi Şekillendirin
          </h1>
          <p className="hero-subtitle animation-delay-300">
            Kaliteli eğitim içerikleri ve uzman eğitmenlerle yeteneklerinizi geliştirin. 
            Modern öğrenme deneyimi ile kariyerinizde fark yaratın.
          </p>
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center animation-delay-600">
            <button 
              className="hero-button btn"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Kurslara Göz Atın
            </button>
            <button 
              className="btn btn-outline-light rounded-pill px-4 py-3"
              onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Başarı Hikayeleri
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;