import React from 'react';
import './Footer.css';

interface FooterLink {
  text: string;
  href: string;
}

interface FooterSectionProps {
  title: string;
  links: FooterLink[];
}

const Footer = () => {
  const footerData = {
    quickLinks: [
      { text: 'Ana Sayfa', href: '#home' },
      { text: 'Kurslar', href: '#about' },
      { text: 'Hakkımızda', href: '#stats' },
      { text: 'İletişim', href: '#contact' }
    ],
    courses: [
      { text: 'Web Geliştirme', href: '#' },
      { text: 'Veri Bilimi', href: '#' },
      { text: 'Dijital Pazarlama', href: '#' },
      { text: 'Grafik Tasarım', href: '#' }
    ],
    support: [
      { text: 'Yardım Merkezi', href: '#' },
      { text: 'SSS', href: '#' },
      { text: 'Canlı Destek', href: '#' },
      { text: 'Geri Bildirim', href: '#' }
    ],
    contact: [
      { text: 'info@edulearn.com', href: 'mailto:info@edulearn.com' },
      { text: '+90 555 555 5555', href: 'tel:+90-555-123-4567' },
      { text: 'Ankara, Türkiye', href: '#' }
    ]
  };

  const FooterSection: React.FC<FooterSectionProps> = ({ title, links }) => (
    <div className="footer-section">
      <h5>{title}</h5>
      <ul className="list-unstyled">
        {links.map((link, index) => (
          <li key={index} className="mb-2">
            <a href={link.href}>
              {link.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer id="contact" className="custom-footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 col-md-6 mb-4">
            <FooterSection title="Hızlı Linkler" links={footerData.quickLinks} />
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <FooterSection title="Kurslar" links={footerData.courses} />
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <FooterSection title="Destek" links={footerData.support} />
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <FooterSection title="İletişim" links={footerData.contact} />
          </div>
        </div>
        <hr className="my-4" />
        <div className="text-center">
          <p className="mb-0">&copy; 2025 EduLearn. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;