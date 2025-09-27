import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [profileImageUrl, setProfileImageUrl] = useState<string | null>(null);
  const navigate = useNavigate();
  const userId = (localStorage.getItem('userId') || '').trim();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Profil resmi değiştiğinde localStorage'dan oku
    setProfileImageUrl(localStorage.getItem("profileImageUrl"));
    // Profil resmi değiştiğinde güncellemek için event dinleyici ekle
    window.addEventListener("storage", () => {
      setProfileImageUrl(localStorage.getItem("profileImageUrl"));
    });
    return () => {
      window.removeEventListener("storage", () => {});
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const goLogin = () => {
    navigate('/login') ;
  };

   const goRegister = () => {
    navigate('/register') ;
  };

  const goLogout = () => {
    Swal.fire({
      title: 'Oturum Kapatılıyor',
      text: 'Çıkış yapılıyor...',
      icon: 'info',
      timer: 1500,
      showConfirmButton: false
    }).then(() => {
      localStorage.clear();
      navigate('/');
    });
  };

  return (
    <nav className={`navbar navbar-expand-lg fixed-top custom-header ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container">
        <a className="navbar-brand" href="#">
          🎓 EduLearn
        </a>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            {/* Takvim simgesi */}
            <li className="nav-item calendar-icon" style={{ display: "flex", alignItems: "center" }}>
              <img
                src="calendar.png"
                alt="Takvim"
                onClick={() => window.location.href = "https://calendar.google.com/calendar/u/0/r"}
                style={{ cursor: "pointer", width: "28px", verticalAlign: "middle", marginRight: "8px" }}
              />
            </li>

            <li className="nav-item">
              <button 
                className="nav-link btn btn-link"
                onClick={() => scrollToSection('home')}
              >
                Ana Sayfa
              </button>
            </li>

            <li className="nav-item">
              <button 
                className="nav-link btn btn-link"
                onClick={() => scrollToSection('about')}
              >
                Kurslar
              </button>
            </li>

            <li className="nav-item">
              <button 
                className="nav-link btn btn-link"
                onClick={() => scrollToSection('stats')}
              >
                Hakkımızda
              </button>
            </li>

            
             <li className="nav-item me-3">
              {userId ? (
                <button
                  className="btn btn-orange rounded-pill px-4"
                  onClick={goLogout}
                >
                  Çıkış Yap
                </button>
              ) : (
                <button
                  className="btn btn-orange rounded-pill px-4"
                  onClick={goLogin}
                >
                  Giriş Yap
                </button>
              )}
            </li>

            {!userId && (
              <li className="nav-item me-3">
                <button
                  className="btn btn-orange rounded-pill px-4"
                  onClick={goRegister}
                >
                  Kayıt Ol
                </button>
              </li>
            )}


            <li className="nav-item">
              <button 
                className="btn btn-danger rounded-pill px-4"
                onClick={() => scrollToSection('contact')}
              >
                İletişim
              </button>
            </li>
            {/* Profil resmi kutusu */}
            <li className="nav-item ms-2">
              {userId ? (
                <button
                  className="btn p-0 border-0 bg-transparent"
                  style={{ borderRadius: '50%', overflow: 'hidden', width: 60, height: 60 }}
                  onClick={() => navigate('/profile')}
                  aria-label="Profil"
                >
                  <img
                    src={profileImageUrl || "https://i.pravatar.cc/40"}
                    alt="Profil"
                    style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }}
                  />
                </button>
              ) : null}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;