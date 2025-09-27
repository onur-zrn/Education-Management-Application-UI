import React, { useEffect } from 'react';
import type { Egitmen, TeacherEducation, Education } from '../../types';
import './TeacherEducationPanel.css';

interface TeacherEducationPanelProps {
  selectedTeacher: Egitmen | null;
  teacherEducations: TeacherEducation[];
  educations: Education[];
  loadingTeacherEducations: boolean;
  removingEducation: {[key: string]: boolean};
  onClose: () => void;
  onRefresh: (teacherId: number) => void;
  onRemoveEducation: (teacherId: number, educationId: number) => void;
  showNotification: (message: string, type: 'success' | 'error') => void;
}

const TeacherEducationPanel: React.FC<TeacherEducationPanelProps> = ({
  selectedTeacher,
  teacherEducations,
  educations,
  loadingTeacherEducations,
  removingEducation,
  onClose,
  onRefresh,
  onRemoveEducation,
  showNotification
}) => {
  // ESC tuşu ile panel kapatma
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedTeacher) {
        onClose();
      }
    };

    if (selectedTeacher) {
      document.addEventListener('keydown', handleEscKey);
      return () => document.removeEventListener('keydown', handleEscKey);
    }
  }, [selectedTeacher, onClose]);

  if (!selectedTeacher) {
    return null;
  }

  const handleRemoveEducation = (education: TeacherEducation) => {
    if (window.confirm(`"${education.educationName}" eğitimini bu eğitmenden çıkarmak istediğinizden emin misiniz?`)) {
      const matchingEducation = educations.find(e => e.educationName === education.educationName);
      if (matchingEducation) {
        onRemoveEducation(selectedTeacher.id, matchingEducation.id);
      } else {
        showNotification('❌ Eğitim ID bulunamadı!', 'error');
      }
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        {/* Panel Başlığı */}
        <div className="modal-header">
          <h3 className="modal-title">
            📚 {selectedTeacher.name} {selectedTeacher.surname} - Eğitimleri
          </h3>
          <button 
            className="modal-close-btn"
            onClick={onClose}
            title="Paneli Kapat"
          >
            ✕
          </button>
        </div>

        {/* Panel İçeriği */}
        <div className="modal-content">
          {loadingTeacherEducations ? (
            <div className="loading-state">
              <div className="loading-icon">⏳</div>
              <p>Eğitimler yükleniyor...</p>
            </div>
          ) : teacherEducations.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <p className="empty-title">Bu eğitmene henüz eğitim atanmamış.</p>
              <p className="empty-subtitle">
                Aşağıdaki "Eğitim Atama Paneli"ni kullanarak eğitim atayabilirsiniz.
              </p>
            </div>
          ) : (
            <div className="education-list">
              {teacherEducations.map((education, index) => {
                const matchingEducation = educations.find(e => e.educationName === education.educationName);
                const removeKey = `${selectedTeacher.id}-${matchingEducation?.id || index}`;
                
                return (
                  <div key={index} className="education-card">
                    <div className="education-info">
                      <h5 className="education-name">
                        {education.educationName}
                      </h5>
                      <span className="education-price">
                        ₺{education.price.toLocaleString()}
                      </span>
                    </div>
                    <button 
                      className="btn btn-danger education-remove-btn"
                      onClick={() => handleRemoveEducation(education)}
                      disabled={removingEducation[removeKey]}
                      title="Eğitimi Eğitmenden Çıkar"
                    >
                      {removingEducation[removeKey] ? '⏳ Çıkarılıyor...' : '🗑️ Eğitimi Çıkar'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Panel Alt Butonları */}
        <div className="modal-footer">
          <button 
            onClick={() => onRefresh(selectedTeacher.id)}
            disabled={loadingTeacherEducations}
            className="btn btn-secondary"
          >
            {loadingTeacherEducations ? '⏳ Yenileniyor...' : '🔄 Yenile'}
          </button>
          <button 
            onClick={onClose}
            className="btn btn-primary"
          >
            ✅ Kapat
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeacherEducationPanel;