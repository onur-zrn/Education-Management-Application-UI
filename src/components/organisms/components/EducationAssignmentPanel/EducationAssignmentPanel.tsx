import React from 'react';
import type { Egitmen, Education } from '../../types';
import './EducationAssignmentPanel.css';

interface EducationAssignmentPanelProps {
  teachers: Egitmen[];
  educations: Education[];
  selectedTeacherId: number | null;
  selectedEducationId: number | null;
  assigningEducation: boolean;
  onTeacherSelect: (teacherId: number | null) => void;
  onEducationSelect: (educationId: number | null) => void;
  onAssignEducation: () => void;
  onRefreshEducations: () => void;
  onRefreshTeachers: () => void;
}

const EducationAssignmentPanel: React.FC<EducationAssignmentPanelProps> = ({
  teachers,
  educations,
  selectedTeacherId,
  selectedEducationId,
  assigningEducation,
  onTeacherSelect,
  onEducationSelect,
  onAssignEducation,
  onRefreshEducations,
  onRefreshTeachers
}) => {
  if (teachers.length === 0) {
    return null;
  }

  return (
    <div className="education-assignment-panel">
      <div className="panel-header">
        <h3 className="panel-title">
          📚 Eğitim Atama Paneli
        </h3>
        
        {/* Refresh Butonu */}
        <button 
          onClick={() => {
            onRefreshEducations();
            onRefreshTeachers();
          }}
          className="refresh-btn"
          title="Eğitimleri ve öğretmenleri yeniden yükle"
        >
          🔄 Yenile
        </button>
      </div>
      
      {/* Durum Bilgisi */}
      <div className={`status-info ${educations.length === 0 ? 'status-error' : 'status-success'}`}>
        <strong>📊 Durum:</strong> {teachers.length} öğretmen, {educations.length} eğitim mevcut
        {educations.length === 0 && (
          <div className="status-warning">
            ⚠️ Eğitimler yüklenemedi. Yukarıdaki 🔄 Yenile butonuna tıklayın.
          </div>
        )}
      </div>
      
      <div className="assignment-form">
        {/* Öğretmen Seçimi */}
        <div className="form-group">
          <label className="form-label">
            👨‍🏫 Öğretmen Seç *
          </label>
          <select 
            value={selectedTeacherId || ''}
            onChange={(e) => onTeacherSelect(Number(e.target.value) || null)}
            className="form-select"
          >
            <option value="">Öğretmen seçin...</option>
            {teachers.map(teacher => (
              <option key={teacher.id} value={teacher.id}>
                {teacher.name} {teacher.surname} ({teacher.email})
              </option>
            ))}
          </select>
        </div>

        {/* Eğitim Seçimi */}
        <div className="form-group">
          <label className="form-label">
            📖 Eğitim Seç *
          </label>
          <select 
            value={selectedEducationId || ''}
            onChange={(e) => onEducationSelect(Number(e.target.value) || null)}
            className="form-select"
            disabled={educations.length === 0}
          >
            <option value="">
              {educations.length === 0 ? 'Eğitimler yükleniyor...' : 'Eğitim seçin...'}
            </option>
            {educations.map(education => (
              <option key={education.id} value={education.id}>
                {education.educationName} - {education.categoryTitle} ({education.subTitle}) - ₺{education.price.toLocaleString()}
              </option>
            ))}
          </select>
        </div>

        {/* Atama Butonu */}
        <div className="form-group">
          <button 
            onClick={onAssignEducation}
            disabled={!selectedTeacherId || !selectedEducationId || assigningEducation}
            className={`assign-btn ${(!selectedTeacherId || !selectedEducationId || assigningEducation) ? 'disabled' : ''}`}
          >
            {assigningEducation ? '⏳ Atanıyor...' : 
             !selectedTeacherId ? '👨‍🏫 Öğretmen Seç' :
             !selectedEducationId ? '📖 Eğitim Seç' :
             '✅ Eğitimi Ata'}
          </button>
        </div>
      </div>

      {/* Bilgilendirme */}
      <div className="info-box">
        <strong>ℹ️ Bilgi:</strong> Öğretmen ve eğitim seçerek atama yapabilirsiniz. 
        Atama işlemi sonrası seçimler otomatik sıfırlanacak.
      </div>
    </div>
  );
};

export default EducationAssignmentPanel;