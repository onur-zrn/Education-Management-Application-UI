import React from 'react';
import type { Egitmen } from '../../types';
import './TeacherList.css';

interface TeacherListProps {
  teachers: Egitmen[];
  actionLoading: {[key: number]: string};
  onViewEducations: (teacher: Egitmen) => void;
  onEditTeacher: (teacher: Egitmen) => void;
  onApproveTeacher: (id: number) => void;
  onRejectTeacher: (id: number) => void;
  onDeleteTeacher: (id: number) => void;
}

const TeacherList: React.FC<TeacherListProps> = ({
  teachers,
  actionLoading,
  onViewEducations,
  onEditTeacher,
  onApproveTeacher,
  onRejectTeacher,
  onDeleteTeacher
}) => {
  if (teachers.length === 0) {
    return (
      <div className="teacher-list">
        <h3>Eğitmen Listesi</h3>
        <div className="empty-state">
          <div className="empty-icon">👨‍🏫</div>
          <p>Henüz eğitmen eklenmemiş</p>
          <p>Yukarıdaki "Yeni Eğitmen Ekle" butonunu kullanarak ilk eğitmeninizi ekleyebilirsiniz.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="teacher-list">
      <h3>Eğitmen Listesi</h3>
      <div className="table-container">
        <table className="teachers-table">
          <thead>
            <tr>
              <th>Ad Soyad</th>
              <th>Email</th>
              <th>Telefon</th>
              <th>Adres</th>
              <th>Avatar</th>
              <th>Durum</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map(teacher => (
              <React.Fragment key={teacher.id}>
                <tr className="teacher-row">
                  <td className="teacher-name">
                    {teacher.name} {teacher.surname}
                  </td>
                  <td className="teacher-email">{teacher.email}</td>
                  <td className="teacher-phone">{teacher.phone}</td>
                  <td className="teacher-address">{teacher.address}</td>
                  <td className="teacher-avatar">
                    <div className="avatar-container">
                      {teacher.avatar ? (
                        <img 
                          src={teacher.avatar} 
                          alt={`${teacher.name} ${teacher.surname}`}
                          className="avatar-image"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            target.nextElementSibling?.classList.remove('hidden');
                          }}
                        />
                      ) : null}
                      <span className={`avatar-placeholder ${teacher.avatar ? 'hidden' : ''}`}>
                        👤
                      </span>
                    </div>
                  </td>
                  <td className="teacher-status">
                    <span className={`status-badge status-${teacher.status?.toLowerCase() || 'unknown'}`}>
                      {teacher.status === 'ASKIDA' ? '⏳ Beklemede' : 
                       teacher.status === 'AKTIF' ? '✅ Aktif' : 
                       teacher.status === 'PASIF' ? '❌ Pasif' : 
                       '❓ Bilinmiyor'}
                    </span>
                  </td>
                  <td className="teacher-actions">
                    <div className="action-buttons">
                      <button 
                        className="btn btn-sm btn-primary"
                        onClick={() => onViewEducations(teacher)}
                        title="Eğitmen Eğitimlerini Görüntüle"
                      >
                        📚 Eğitimleri Görüntüle
                      </button>
                      <button 
                        className="btn btn-sm btn-info"
                        onClick={() => onEditTeacher(teacher)}
                        disabled={!!actionLoading[teacher.id]}
                        title="Eğitmeni Düzenle"
                      >
                        ✏️ Düzenle
                      </button>
                      <button 
                        className="btn btn-sm btn-success"
                        onClick={() => onApproveTeacher(teacher.id)}
                        disabled={actionLoading[teacher.id] === 'approving'}
                        title="Eğitmeni Aktif Yap"
                      >
                        {actionLoading[teacher.id] === 'approving' ? '⏳ Aktif Yapılıyor...' : '✅ Aktif Yap'}
                      </button>
                      <button 
                        className="btn btn-sm btn-warning"
                        onClick={() => onRejectTeacher(teacher.id)}
                        disabled={actionLoading[teacher.id] === 'rejecting'}
                        title="Eğitmeni Pasif Yap"
                      >
                        {actionLoading[teacher.id] === 'rejecting' ? '⏳ Pasif Yapılıyor...' : '❌ Pasif Yap'}
                      </button>
                      <button 
                        className="btn btn-sm btn-danger"
                        onClick={() => onDeleteTeacher(teacher.id)}
                        disabled={!!actionLoading[teacher.id]}
                        title="Eğitmeni Sil"
                      >
                        {actionLoading[teacher.id] === 'deleting' ? '⏳ Siliniyor...' : '🗑️ Sil'}
                      </button>
                    </div>
                  </td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeacherList;