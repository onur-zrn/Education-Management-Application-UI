import React from 'react';
import '../../components/atoms/Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title animate-fade-in-up">
             Öğrenci Paneline Genel Bakış
          </h1>

          <div className="hero-subtitle animation-delay-300">
              <p>Eğitim geçmişinize, notlarınıza ve başarı verilerinize anında ulaşın.</p>
              <p>Tüm duyuruları tek bir merkezden hızlıca takip edin.</p>
          </div>

          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center animation-delay-600">
            <button 
              className="hero-button btn"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
              📚 Dersler
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;