import React, { useState, useEffect } from 'react';
import '../../components/molecules/Header.css'; 

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg fixed-top custom-header ${isScrolled ? 'navbar-scrolled' : ''}`}>
  <div className="container d-flex align-items-center">
    <span className="navbar-brand">
      🎓 EduLearn
    </span>

    <span className="navbar-brand">
      Öğrenci & Veli Paneli
    </span>
    
  </div>
</nav>
  );
};

export default Header;
