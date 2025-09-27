import React from 'react';
import type { Egitmen, TeacherFormData, EditTeacherFormData } from '../../types';
import './TeacherForm.css';

interface TeacherFormProps {
  // Ekleme formu için
  showAddForm: boolean;
  addFormData: TeacherFormData;
  onAddFormChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAddFormSubmit: (e: React.FormEvent) => void;
  onAddFormClose: () => void;
  
  // Düzenleme formu için
  editingTeacher: Egitmen | null;
  editFormData: EditTeacherFormData;
  onEditFormChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onEditFormSubmit: () => void;
  onEditFormCancel: () => void;
  
  // Loading states
  actionLoading: {[key: number]: string};
}

const TeacherForm: React.FC<TeacherFormProps> = ({
  showAddForm,
  addFormData,
  onAddFormChange,
  onAddFormSubmit,
  onAddFormClose,
  editingTeacher,
  editFormData,
  onEditFormChange,
  onEditFormSubmit,
  onEditFormCancel,
  actionLoading
}) => {
  return (
    <>
      {/* Eğitmen Ekleme Formu */}
      {showAddForm && (
        <div className="teacher-form-card">
          <h3>Yeni Eğitmen Ekle</h3>
          <form className="teacher-form" onSubmit={onAddFormSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Ad *</label>
                <input 
                  type="text" 
                  name="name"
                  value={addFormData.name}
                  onChange={onAddFormChange}
                  placeholder="Eğitmen adı" 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Soyad *</label>
                <input 
                  type="text" 
                  name="surname"
                  value={addFormData.surname}
                  onChange={onAddFormChange}
                  placeholder="Eğitmen soyadı" 
                  required 
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input 
                  type="email" 
                  name="email"
                  value={addFormData.email}
                  onChange={onAddFormChange}
                  placeholder="email@example.com" 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Telefon *</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={addFormData.phone}
                  onChange={onAddFormChange}
                  placeholder="0555 123 45 67" 
                  required 
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Adres *</label>
                <input 
                  type="text" 
                  name="address"
                  value={addFormData.address}
                  onChange={onAddFormChange}
                  placeholder="Adres bilgisi" 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Avatar URL</label>
                <input 
                  type="url" 
                  name="avatar"
                  value={addFormData.avatar}
                  onChange={onAddFormChange}
                  placeholder="https://example.com/avatar.jpg" 
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Şube/Dal</label>
                <input 
                  type="text" 
                  name="branch"
                  value={addFormData.branch}
                  onChange={onAddFormChange}
                  placeholder="Öğretmen şubesi/dalı" 
                />
              </div>
              <div className="form-group">
                <label>Doğum Tarihi</label>
                <input 
                  type="date" 
                  name="birthDate"
                  value={addFormData.birthDate}
                  onChange={onAddFormChange}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Şifre *</label>
                <input 
                  type="password" 
                  name="password"
                  value={addFormData.password}
                  onChange={onAddFormChange}
                  placeholder="Güçlü şifre oluşturun" 
                  required 
                  minLength={6}
                />
              </div>
              <div className="form-group">
                <label>Şifre Tekrarı *</label>
                <input 
                  type="password" 
                  name="rePassword"
                  value={addFormData.rePassword}
                  onChange={onAddFormChange}
                  placeholder="Şifreyi tekrar girin" 
                  required 
                  minLength={6}
                />
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="btn btn-success">✅ Eğitmen Ekle</button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={onAddFormClose}
              >
                ❌ İptal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Eğitmen Düzenleme Formu */}
      {editingTeacher && (
        <div className="teacher-form-card">
          <div className="form-header">
            <h3>Eğitmen Bilgilerini Düzenle</h3>
            <button 
              className="btn btn-secondary"
              onClick={onEditFormCancel}
            >
              ❌ İptal
            </button>
          </div>
          
          <form className="teacher-form" onSubmit={(e) => { e.preventDefault(); onEditFormSubmit(); }}>
            <div className="form-row">
              <div className="form-group">
                <label>Ad *</label>
                <input 
                  type="text" 
                  name="name"
                  value={editFormData.name}
                  onChange={onEditFormChange}
                  placeholder="Eğitmen adı" 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Soyad *</label>
                <input 
                  type="text" 
                  name="surname"
                  value={editFormData.surname}
                  onChange={onEditFormChange}
                  placeholder="Eğitmen soyadı" 
                  required 
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Email *</label>
                <input 
                  type="email" 
                  name="email"
                  value={editFormData.email}
                  onChange={onEditFormChange}
                  placeholder="email@example.com" 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Telefon *</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={editFormData.phone}
                  onChange={onEditFormChange}
                  placeholder="0555 123 45 67" 
                  required 
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Adres *</label>
                <input 
                  type="text" 
                  name="address"
                  value={editFormData.address}
                  onChange={onEditFormChange}
                  placeholder="Adres bilgisi" 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Avatar URL</label>
                <input 
                  type="url" 
                  name="avatar"
                  value={editFormData.avatar}
                  onChange={onEditFormChange}
                  placeholder="https://example.com/avatar.jpg" 
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Şube/Dal</label>
                <input 
                  type="text" 
                  name="branch"
                  value={editFormData.branch}
                  onChange={onEditFormChange}
                  placeholder="Öğretmen şubesi/dalı" 
                />
              </div>
              <div className="form-group">
                <label>Doğum Tarihi</label>
                <input 
                  type="date" 
                  name="birthDate"
                  value={editFormData.birthDate}
                  onChange={onEditFormChange}
                />
              </div>
            </div>
            
            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={actionLoading[editingTeacher.id] === 'updating'}
              >
                {actionLoading[editingTeacher.id] === 'updating' ? '⏳ Güncelleniyor...' : '✅ Güncelle'}
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={onEditFormCancel}
              >
                ❌ İptal
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default TeacherForm;