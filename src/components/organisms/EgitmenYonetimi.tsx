import React, { useState, useEffect } from 'react';
import type { 
  Egitmen, 
  Education, 
  TeacherEducation, 
  TeacherFormData, 
  EditTeacherFormData, 
  ApiResponse, 
  Notification 
} from './types';
import TeacherForm from './components/TeacherForm/TeacherForm';
import TeacherList from './components/TeacherList/TeacherList';
import TeacherEducationPanel from './components/TeacherEducationPanel/TeacherEducationPanel';
import EducationAssignmentPanel from './components/EducationAssignmentPanel/EducationAssignmentPanel';
import './EgitmenYonetimi.css';

const EgitmenYonetimi = () => {
  // Teacher management states
  const [egitmenler, setEgitmenler] = useState<Egitmen[]>([]);
  const [educations, setEducations] = useState<Education[]>([]);
  const [showEgitmenForm, setShowEgitmenForm] = useState(false);
  const [actionLoading, setActionLoading] = useState<{[key: number]: string}>({});
  const [notification, setNotification] = useState<Notification | null>(null);

  // Add teacher form states
  const [formData, setFormData] = useState<TeacherFormData>({
    name: '',
    surname: '',
    email: '',
    phone: '',
    address: '',
    avatar: '',
    password: '',
    rePassword: '',
    branch: '',
    birthDate: ''
  });

  // Edit teacher form states
  const [editingTeacher, setEditingTeacher] = useState<Egitmen | null>(null);
  const [editFormData, setEditFormData] = useState<EditTeacherFormData>({
    name: '', surname: '', email: '', phone: '', address: '', avatar: '', branch: '', birthDate: ''
  });

  // Education assignment states
  const [selectedTeacherId, setSelectedTeacherId] = useState<number | null>(null);
  const [selectedEducationId, setSelectedEducationId] = useState<number | null>(null);
  const [assigningEducation, setAssigningEducation] = useState(false);

  // Teacher education panel states
  const [selectedTeacherForEducations, setSelectedTeacherForEducations] = useState<Egitmen | null>(null);
  const [teacherEducations, setTeacherEducations] = useState<TeacherEducation[]>([]);
  const [loadingTeacherEducations, setLoadingTeacherEducations] = useState(false);
  const [removingEducation, setRemovingEducation] = useState<{[key: string]: boolean}>({});

  // Notification function
  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({message, type});
    setTimeout(() => setNotification(null), 3000);
  };

  // API Functions
  const fetchEgitmenler = async () => {
    try {
      const response = await fetch('https://localhost:8443/dev/v1/teacher/get-all-teacher', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }
      
      const apiResponse: ApiResponse<Egitmen[]> = await response.json();
      
      if (apiResponse.code === 200 && apiResponse.data) {
        setEgitmenler(apiResponse.data);
      } else {
        setEgitmenler([]);
      }
    } catch (error: any) {
      console.error('Eğitmenler çekilirken hata:', error);
      showNotification('❌ Eğitmenler yüklenirken bir hata oluştu!', 'error');
    }
  };

  const fetchEducations = async () => {
    try {
      const response = await fetch('https://localhost:8443/dev/v1/education/all-education', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }
      
      const apiResponse: ApiResponse<Education[]> = await response.json();
      
      if (apiResponse.code === 200 && apiResponse.data) {
        setEducations(apiResponse.data);
        showNotification(`✅ ${apiResponse.data.length} adet eğitim yüklendi!`, 'success');
      } else {
        setEducations([]);
      }
    } catch (error: any) {
      console.error('Eğitimler çekilirken hata:', error);
      showNotification('❌ Eğitimler yüklenirken bir hata oluştu!', 'error');
      setEducations([]);
    }
  };

  const fetchTeacherEducations = async (teacherId: number) => {
    setLoadingTeacherEducations(true);
    
    try {
      const response = await fetch(`https://localhost:8443/dev/v1/teacher/get-educations-by-teacher/${teacherId}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }
      
      const apiResponse: ApiResponse<TeacherEducation[]> = await response.json();
      
      if (apiResponse.code === 200 && apiResponse.data) {
        setTeacherEducations(apiResponse.data);
        showNotification(`✅ ${apiResponse.data.length} adet eğitim yüklendi!`, 'success');
      } else {
        setTeacherEducations([]);
      }
    } catch (error: any) {
      console.error('Eğitmen eğitimleri çekilirken hata:', error);
      showNotification('❌ Eğitmen eğitimleri yüklenirken bir hata oluştu!', 'error');
      setTeacherEducations([]);
    } finally {
      setLoadingTeacherEducations(false);
    }
  };

  // Teacher management handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEditInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEgitmenEkle = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.rePassword) {
      showNotification('❌ Şifreler eşleşmiyor!', 'error');
      return;
    }
    
    try {
      const requestBody = {
        ...formData,
        birthDate: formData.birthDate ? `${formData.birthDate}T00:00:00.000Z` : null
      };

      const response = await fetch('https://localhost:8443/dev/v1/teacher/add-teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      await fetchEgitmenler();
      setFormData({
        name: '', surname: '', email: '', phone: '', address: '', avatar: '',
        password: '', rePassword: '', branch: '', birthDate: ''
      });
      setShowEgitmenForm(false);
      showNotification('✅ Eğitmen başarıyla eklendi!', 'success');
    } catch (error) {
      console.error('Eğitmen ekleme hatası:', error);
      showNotification('❌ Eğitmen eklenirken bir hata oluştu!', 'error');
    }
  };

  const handleEditTeacher = (teacher: Egitmen) => {
    setEditingTeacher(teacher);
    setEditFormData({
      name: teacher.name,
      surname: teacher.surname,
      email: teacher.email,
      phone: teacher.phone,
      address: teacher.address,
      avatar: teacher.avatar,
      branch: teacher.branch || '',
      birthDate: teacher.birthDate ? teacher.birthDate.split('T')[0] : ''
    });
  };

  const handleUpdateTeacher = async () => {
    if (!editingTeacher) return;

    if (!editFormData.name.trim() || !editFormData.surname.trim() || 
        !editFormData.email.trim() || !editFormData.phone.trim() || 
        !editFormData.address.trim()) {
      showNotification('❌ Lütfen tüm gerekli alanları doldurun!', 'error');
      return;
    }

    setActionLoading(prev => ({...prev, [editingTeacher.id]: 'updating'}));

    try {
      const response = await fetch(`https://localhost:8443/dev/v1/teacher/update-teacher/${editingTeacher.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editFormData.name.trim(),
          surname: editFormData.surname.trim(),
          address: editFormData.address.trim(),
          phone: editFormData.phone.trim(),
          email: editFormData.email.trim(),
          avatar: editFormData.avatar.trim(),
          branch: editFormData.branch.trim(),
          birthDate: editFormData.birthDate ? `${editFormData.birthDate}T00:00:00.000Z` : null
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      await fetchEgitmenler();
      showNotification('✅ Eğitmen başarıyla güncellendi!', 'success');
      handleCancelEdit();
    } catch (error) {
      console.error('Eğitmen güncelleme hatası:', error);
      showNotification('❌ Eğitmen güncellenirken bir hata oluştu!', 'error');
    } finally {
      setActionLoading(prev => {
        const newState = {...prev};
        delete newState[editingTeacher.id];
        return newState;
      });
    }
  };

  const handleCancelEdit = () => {
    setEditingTeacher(null);
    setEditFormData({
      name: '', surname: '', email: '', phone: '', address: '', avatar: '', branch: '', birthDate: ''
    });
  };

  const handleEgitmenOnayla = async (id: number) => {
    setActionLoading(prev => ({...prev, [id]: 'approving'}));
    
    try {
      const response = await fetch(`https://localhost:8443/dev/v1/teacher/approve-teacher/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      await fetchEgitmenler();
      showNotification('✅ Eğitmen başarıyla aktif yapıldı!', 'success');
    } catch (error) {
      console.error('Eğitmen onaylama hatası:', error);
      showNotification('❌ Eğitmen aktif yapılırken bir hata oluştu!', 'error');
    } finally {
      setActionLoading(prev => {
        const newState = {...prev};
        delete newState[id];
        return newState;
      });
    }
  };

  const handleEgitmenReddet = async (id: number) => {
    if (!window.confirm('Bu eğitmeni pasif yapmak istediğinizden emin misiniz?')) {
      return;
    }

    setActionLoading(prev => ({...prev, [id]: 'rejecting'}));

    try {
      const response = await fetch(`https://localhost:8443/dev/v1/teacher/reject-teacher/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      await fetchEgitmenler();
      showNotification('✅ Eğitmen başarıyla pasif yapıldı!', 'success');
    } catch (error) {
      console.error('Eğitmen reddetme hatası:', error);
      showNotification('❌ Eğitmen pasif yapılırken bir hata oluştu!', 'error');
    } finally {
      setActionLoading(prev => {
        const newState = {...prev};
        delete newState[id];
        return newState;
      });
    }
  };

  const handleEgitmenSil = async (id: number) => {
    if (!window.confirm('Bu eğitmeni silmek istediğinizden emin misiniz?')) {
      return;
    }

    setActionLoading(prev => ({...prev, [id]: 'deleting'}));

    try {
      const response = await fetch(`https://localhost:8443/dev/v1/teacher/delete-teacher/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      await fetchEgitmenler();
      showNotification('✅ Eğitmen başarıyla silindi!', 'success');
    } catch (error) {
      console.error('Eğitmen silme hatası:', error);
      showNotification('❌ Eğitmen silinirken bir hata oluştu!', 'error');
    } finally {
      setActionLoading(prev => {
        const newState = {...prev};
        delete newState[id];
        return newState;
      });
    }
  };

  // Education assignment handlers
  const handleAssignEducation = async () => {
    if (!selectedTeacherId || !selectedEducationId) {
      showNotification('❌ Lütfen öğretmen ve eğitim seçin!', 'error');
      return;
    }

    setAssigningEducation(true);

    try {
      const response = await fetch(`https://localhost:8443/dev/v1/teacher/assign-education-to-teacher/${selectedTeacherId}/${selectedEducationId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }

      const result = await response.json();

      if (result.code === 200) {
        showNotification('✅ Eğitim başarıyla öğretmene atandı!', 'success');
        if (selectedTeacherForEducations && selectedTeacherForEducations.id === selectedTeacherId) {
          await fetchTeacherEducations(selectedTeacherId);
        }
        setSelectedTeacherId(null);
        setSelectedEducationId(null);
        await fetchEgitmenler();
      } else {
        throw new Error(result.message || 'Eğitim atama başarısız');
      }
    } catch (error: any) {
      console.error('Eğitim atama hatası:', error);
      showNotification('❌ Eğitim atanırken bir hata oluştu!', 'error');
    } finally {
      setAssigningEducation(false);
    }
  };

  // Teacher education panel handlers
  const openTeacherEducationsPanel = async (teacher: Egitmen) => {
    setSelectedTeacherForEducations(teacher);
    await fetchTeacherEducations(teacher.id);
  };

  const closeTeacherEducationsPanel = () => {
    setSelectedTeacherForEducations(null);
    setTeacherEducations([]);
  };

  const handleRemoveEducationFromTeacher = async (teacherId: number, educationId: number) => {
    const key = `${teacherId}-${educationId}`;
    setRemovingEducation(prev => ({...prev, [key]: true}));

    try {
      const response = await fetch(`https://localhost:8443/dev/v1/teacher/remove-education-to-teacher/${teacherId}/${educationId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }

      const result = await response.json();

      if (result.code === 200) {
        showNotification('✅ Eğitim başarıyla eğitmenden çıkarıldı!', 'success');
        await fetchTeacherEducations(teacherId);
      } else {
        throw new Error(result.message || 'Eğitim çıkarma başarısız');
      }
    } catch (error: any) {
      console.error('Eğitim çıkarma hatası:', error);
      showNotification('❌ Eğitim çıkarılırken bir hata oluştu!', 'error');
    } finally {
      setRemovingEducation(prev => {
        const newState = {...prev};
        delete newState[key];
        return newState;
      });
    }
  };

  // Initial data loading
  useEffect(() => {
    fetchEgitmenler();
    fetchEducations();
  }, []);

  return (
    <>
      {/* Notification */}
      {notification && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}

      <section className="content-section">
        <div className="section-header">
          <div className="section-title">Eğitmen Yönetimi</div>
          <div className="header-buttons">
            <button 
              className="btn btn-secondary"
              onClick={fetchEgitmenler}
            >
              🔄 Listeyi Yenile
            </button>
            <button 
              className="btn btn-primary"
              onClick={() => setShowEgitmenForm(!showEgitmenForm)}
            >
              {showEgitmenForm ? '❌ Formu Kapat' : '➕ Yeni Eğitmen Ekle'}
            </button>
          </div>
        </div>

        {/* Teacher Forms */}
        <TeacherForm
          showAddForm={showEgitmenForm}
          addFormData={formData}
          onAddFormChange={handleInputChange}
          onAddFormSubmit={handleEgitmenEkle}
          onAddFormClose={() => setShowEgitmenForm(false)}
          editingTeacher={editingTeacher}
          editFormData={editFormData}
          onEditFormChange={handleEditInputChange}
          onEditFormSubmit={handleUpdateTeacher}
          onEditFormCancel={handleCancelEdit}
          actionLoading={actionLoading}
        />

        {/* Teacher List */}
        <TeacherList
          teachers={egitmenler}
          actionLoading={actionLoading}
          onViewEducations={openTeacherEducationsPanel}
          onEditTeacher={handleEditTeacher}
          onApproveTeacher={handleEgitmenOnayla}
          onRejectTeacher={handleEgitmenReddet}
          onDeleteTeacher={handleEgitmenSil}
        />

        {/* Education Assignment Panel */}
        <EducationAssignmentPanel
          teachers={egitmenler}
          educations={educations}
          selectedTeacherId={selectedTeacherId}
          selectedEducationId={selectedEducationId}
          assigningEducation={assigningEducation}
          onTeacherSelect={setSelectedTeacherId}
          onEducationSelect={setSelectedEducationId}
          onAssignEducation={handleAssignEducation}
          onRefreshEducations={fetchEducations}
          onRefreshTeachers={fetchEgitmenler}
        />
      </section>

      {/* Teacher Education Panel */}
      <TeacherEducationPanel
        selectedTeacher={selectedTeacherForEducations}
        teacherEducations={teacherEducations}
        educations={educations}
        loadingTeacherEducations={loadingTeacherEducations}
        removingEducation={removingEducation}
        onClose={closeTeacherEducationsPanel}
        onRefresh={fetchTeacherEducations}
        onRemoveEducation={handleRemoveEducationFromTeacher}
        showNotification={showNotification}
      />
    </>
  );
};

export default EgitmenYonetimi;