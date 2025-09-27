import React, { useState } from 'react';
import './FeatureCard.css';

interface Props {
  icon: string;
  title: string;
  description: string;
  absenceCount?: number;  // Devamsızlık sayısı
  grade?: number;         // Ortalama not
}

const FeatureCard: React.FC<Props> = ({
  icon, title, description, absenceCount = 0, grade = 0
}) => {
  const [flipped, setFlipped] = useState(false);
  const status = grade >= 65 ? 'BAŞARILI' : 'BAŞARISIZ';

  return (
    <div
      className={`feature-card ${flipped ? 'flipped' : ''}`}
      onClick={() => setFlipped(prev => !prev)}
    >
      <div className="card-face card-front">
        <div className="icon">{icon}</div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div className="card-face card-back">
        <h3>{title} Detaylar</h3>
        <p><strong>Toplam Devamsızlık: </strong> {absenceCount}</p>
        <p><strong>Not Ortalaması: </strong> {grade.toFixed(2)}</p>
        <p><strong>Durum:</strong> <span className={`status ${status}`}>{status}</span></p>
      </div>
    </div>
  );
};

export default FeatureCard;
