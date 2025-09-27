import React, { useState, useEffect } from 'react';
import './OgrenciYonetimi.css'; 
import '../molecules/confirm.css'; 

// Öğrenci durumları için güncellenmiş ve uyumlu obje tanımı
const StudentStatus = {
  AKTIF: 'AKTIF',
  PASIF: 'PASIF',
  ASKIDA: 'ASKIDA',
  BEKLEMEDE: 'BEKLEMEDE',
  ONAYLANDI: 'ONAYLANDI',
  REDDEDILDI: 'REDDEDILDI',
  SILINDI: 'SILINDI',
} as const;

// Öğrenci verisi için arayüz - API DTO'ya uygun olarak güncellendi
interface Ogrenci {
  studentID: number; // API'den gelen alan adı ile uyumlu
  name: string;
  surname: string;
  identityNumber: string;
  birthDate: string;
  gender: 'MALE' | 'FEMALE';
  email: string;
  phone: string;
  address: string;
  enrollmentDate: string;
  status: typeof StudentStatus[keyof typeof StudentStatus];
}

// API yanıt yapısı - Gerçek API'ye uygun olarak düzeltildi
interface ApiResponse<T> {
  message: string;
  code: number;
  data: T; // Array olarak dönüyor, pageable değil
}

// Modal props interface
interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  type: 'danger' | 'warning' | 'success' | 'info';
  confirmText?: string;
  cancelText?: string;
  icon?: string;
}

// Şık Confirm Modal Komponenti
const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  type,
  confirmText = 'Evet',
  cancelText = 'İptal',
  icon
}) => {
  if (!isOpen) return null;

  const getIcon = () => {
    if (icon) return icon;
    switch (type) {
      case 'danger': return '🗑️';
      case 'warning': return '⚠️';
      case 'success': return '✅';
      case 'info': return 'ℹ️';
      default: return 'ℹ️';
    }
  };

  return (
    <div className={`confirm-modal-overlay confirm-modal-${type}`}>
      <div className="confirm-modal">
        <div className="confirm-modal-icon">
          {getIcon()}
        </div>
        
        <h3 className="confirm-modal-title">
          {title}
        </h3>
        
        <p className="confirm-modal-message">
          {message}
        </p>
        
        <div className="confirm-modal-actions">
          <button
            className="confirm-modal-btn confirm-modal-btn-cancel"
            onClick={onClose}
          >
            {cancelText}
          </button>
          <button
            className="confirm-modal-btn confirm-modal-btn-confirm"
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

// Basit Pagination Component - Her zaman pagination bilgisini gösterir
const SimplePagination: React.FC<{
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}> = ({ currentPage, totalItems, pageSize, onPageChange }) => {
  const totalPages = Math.ceil(totalItems / pageSize);
  
  // Sayfa numaralarını hesapla (ellipsis ile)
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      // Tüm sayfa numaralarını göster
      for (let i = 0; i < totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Ellipsis kullanarak akıllı sayfalama
      if (currentPage <= 2) {
        // Başta isek
        for (let i = 0; i <= 3; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages - 1);
      } else if (currentPage >= totalPages - 3) {
        // Sonda isek
        pages.push(0);
        pages.push('...');
        for (let i = totalPages - 4; i < totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Ortada isek
        pages.push(0);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages - 1);
      }
    }
    
    return pages;
  };

  return (
    <div className="pagination-container">
      <div className="pagination-info">
        <span>
          Toplam {totalItems} öğrenci • 
          {totalItems > 0 ? `Sayfa ${currentPage + 1} / ${totalPages}` : 'Sayfa 0 / 0'} • 
          Sayfa başına {pageSize} öğrenci
          {totalItems > 0 && (
            <span> • Gösterilen: {Math.min((currentPage * pageSize) + 1, totalItems)}-{Math.min((currentPage + 1) * pageSize, totalItems)}</span>
          )}
        </span>
      </div>
      
      {/* Pagination sadece birden fazla sayfa varsa göster */}
      {totalPages > 1 && (
        <div className="pagination">
          {/* İlk Sayfa */}
          <button
            className={`pagination-btn ${currentPage === 0 ? 'disabled' : ''}`}
            onClick={() => onPageChange(0)}
            disabled={currentPage === 0}
            title="İlk sayfa"
          >
            ⏪ İlk
          </button>

          {/* Önceki Sayfa */}
          <button
            className={`pagination-btn ${currentPage === 0 ? 'disabled' : ''}`}
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 0}
            title="Önceki sayfa"
          >
            ◀️ Önceki
          </button>

          {/* Sayfa Numaraları */}
          {getPageNumbers().map((page, index) => (
            <React.Fragment key={index}>
              {page === '...' ? (
                <span className="pagination-ellipsis">...</span>
              ) : (
                <button
                  className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                  onClick={() => onPageChange(page as number)}
                  title={`Sayfa ${(page as number) + 1}`}
                >
                  {(page as number) + 1}
                </button>
              )}
            </React.Fragment>
          ))}

          {/* Sonraki Sayfa */}
          <button
            className={`pagination-btn ${currentPage >= totalPages - 1 ? 'disabled' : ''}`}
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages - 1}
            title="Sonraki sayfa"
          >
            Sonraki ▶️
          </button>

          {/* Son Sayfa */}
          <button
            className={`pagination-btn ${currentPage >= totalPages - 1 ? 'disabled' : ''}`}
            onClick={() => onPageChange(totalPages - 1)}
            disabled={currentPage >= totalPages - 1}
            title="Son sayfa"
          >
            Son ⏩
          </button>
        </div>
      )}
    </div>
  );
};

const OgrenciYonetimi = () => {
  const [allOgrenciler, setAllOgrenciler] = useState<Ogrenci[]>([]); // Tüm öğrenci verisi
  const [displayedOgrenciler, setDisplayedOgrenciler] = useState<Ogrenci[]>([]); // Gösterilen sayfa verisi
  const [showOgrenciForm, setShowOgrenciForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    identityNumber: '',
    birthDate: '',
    gender: 'MALE',
    email: '',
    phone: '',
    address: '',
    enrollmentDate: ''
  });
  const [actionLoading, setActionLoading] = useState<{ [key: number]: string }>({});
  const [notification, setNotification] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [editingStudent, setEditingStudent] = useState<Ogrenci | null>(null);
  const [editFormData, setEditFormData] = useState({
    name: '',
    surname: '',
    identityNumber: '',
    birthDate: '',
    gender: 'MALE',
    email: '',
    phone: '',
    address: '',
    enrollmentDate: ''
  });

  // Frontend Pagination state
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize] = useState(5); // Sabit sayfa boyutu: 10 öğrenci
  const [isLoading, setIsLoading] = useState(false);

  // Modal state
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    type: 'info' as 'danger' | 'warning' | 'success' | 'info',
    onConfirm: () => {},
    confirmText: 'Evet',
    cancelText: 'İptal',
    icon: ''
  });

  // Show confirm modal helper
  const showConfirmModal = (config: {
    title: string;
    message: string;
    type: 'danger' | 'warning' | 'success' | 'info';
    onConfirm: () => void;
    confirmText?: string;
    cancelText?: string;
    icon?: string;
  }) => {
    setConfirmModal({
      isOpen: true,
      title: config.title,
      message: config.message,
      type: config.type,
      onConfirm: config.onConfirm,
      confirmText: config.confirmText || 'Evet',
      cancelText: config.cancelText || 'İptal',
      icon: config.icon || ''
    });
  };

  // Notification gösterme fonksiyonu
  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000); // 3 saniye sonra kaybol
  };
  
  const clearForm = () => {
    setFormData({
      name: '',
      surname: '',
      identityNumber: '',
      birthDate: '',
      gender: 'MALE',
      email: '',
      phone: '',
      address: '',
      enrollmentDate: ''
    });
  };

  // Frontend sayfalama fonksiyonu
  const updateDisplayedStudents = (page: number, studentData: Ogrenci[]) => {
    const startIndex = page * pageSize;
    const endIndex = startIndex + pageSize;
    const pageData = studentData.slice(startIndex, endIndex);
    setDisplayedOgrenciler(pageData);
    setCurrentPage(page);
  };
  
  // Öğrencileri API'den çekme fonksiyonu - Gerçek API'ye uygun olarak düzeltildi
  const fetchOgrenciler = async () => {
    setIsLoading(true);
    try {
      console.log(`API isteği gönderiliyor: https://localhost:8443/dev/v1/student/list`);

      const response = await fetch(`https://localhost:8443/dev/v1/student/list`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      console.log('API Response Status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`https error! status: ${response.status} - ${errorText}`);
      }

      const apiResponse: ApiResponse<Ogrenci[]> = await response.json();
      console.log('API Response:', apiResponse);

      if (apiResponse.code === 200 && apiResponse.data) {
        console.log('Student Data:', apiResponse.data);
        
        // Tüm öğrenci verisini sakla
        setAllOgrenciler(apiResponse.data);
        
        // İlk sayfayı göster
        updateDisplayedStudents(0, apiResponse.data);
      } else {
        console.warn('Beklenmeyen API response:', apiResponse);
        setAllOgrenciler([]);
        setDisplayedOgrenciler([]);
        setCurrentPage(0);
      }

    } catch (error) {
      console.error('Öğrenciler çekilirken hata:', error);
      let errorMessage = '❌ Öğrenciler yüklenirken bir hata oluştu!\n\n';
      
      if (error instanceof Error) {
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
          errorMessage += '🔗 API sunucusu çalışmıyor olabilir.\n';
          errorMessage += '✅ Kontrol edin: https://localhost:8443 erişilebilir mi?';
        } else if (error.message.includes('CORS')) {
          errorMessage += '🚫 CORS hatası: API sunucusunda CORS ayarları yapılandırılmamış olabilir.';
        } else if (error.message.includes('404')) {
          errorMessage += '🔍 API endpoint bulunamadı: /dev/v1/student/list';
        } else if (error.message.includes('500')) {
          errorMessage += '💥 API sunucusunda internal error oluştu.';
        } else {
          errorMessage += `📝 Hata detayı: ${error.message}`;
        }
      } else {
        errorMessage += `📝 Hata detayı: ${String(error)}`;
      }
      
      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // Sayfa değişimi handler
  const handlePageChange = (page: number) => {
    updateDisplayedStudents(page, allOgrenciler);
  };

  // Component yüklendiğinde öğrencileri çek
  useEffect(() => {
    fetchOgrenciler();
  }, []);

  // Form input handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Öğrenci ekleme fonksiyonu
  const handleOgrenciEkle = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const requestBody = {
        name: formData.name,
        surname: formData.surname,
        identityNumber: formData.identityNumber,
        birthDate: formData.birthDate,
        gender: formData.gender,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        enrollmentDate: formData.enrollmentDate,
      };

      const response = await fetch('https://localhost:8443/dev/v1/student/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      const result = await response.json();
      console.log('API Response:', result);

      if (!response.ok) {
        let errorMessage = '❌ Öğrenci eklenirken bir hata oluştu!';
        
        if (result && result.fields && result.fields.length > 0) {
          const formattedErrors = result.fields.map((fieldError: string) => {
            const parts = fieldError.split(' : ');
            const message = parts.length > 1 ? parts[1] : fieldError;
            return `❌ ${message}`;
          });
          errorMessage = formattedErrors.join('\n');
        } else if (result && result.message) {
          errorMessage = `❌ ${result.message}`;
        }
        
        showNotification(errorMessage, 'error');
        return;
      }

      // Başarılı ekleme sonrası listeyi yenile
      await fetchOgrenciler();
      setFormData({
        name: '', surname: '', identityNumber: '', birthDate: '', gender: 'MALE',
        email: '', phone: '', address: '', enrollmentDate: ''
      });
      setShowOgrenciForm(false);
      showNotification('✅ Öğrenci başarıyla eklendi!', 'success');

    } catch (error) {
      console.error('Öğrenci ekleme hatası:', error);
      
      let errorMessage = '❌ Öğrenci eklenirken bir hata oluştu!';
      
      if (error instanceof Error) {
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
          errorMessage = '🔗 API sunucusuna bağlanılamıyor! Sunucunun çalıştığından emin olun.';
        } else if (error.message.includes('NetworkError') || error.message.includes('Failed to fetch')) {
          errorMessage = '🌐 Ağ bağlantısı hatası! İnternet bağlantınızı kontrol edin.';
        } else {
          errorMessage = `❌ Beklenmeyen hata: ${error.message}`;
        }
      }
      
      showNotification(errorMessage, 'error');
    }
  };

  // Öğrenci silme fonksiyonu
  const handleOgrenciSil = async (studentID: number) => {
    const student = allOgrenciler.find(o => o.studentID === studentID);
    
    showConfirmModal({
      title: 'Öğrenciyi Kalıcı Olarak Sil',
      message: `${student?.name} ${student?.surname} adlı öğrenciyi sistemden kalıcı olarak silmek istediğinizden emin misiniz?\n\nBu işlem geri alınamaz ve öğrencinin tüm kayıtları silinecektir.`,
      type: 'danger',
      icon: '🗑️',
      confirmText: 'Evet, Sil',
      cancelText: 'İptal Et',
      onConfirm: async () => {
        setActionLoading(prev => ({ ...prev, [studentID]: 'deleting' }));
        
        try {
          const response = await fetch(`https://localhost:8443/dev/v1/student/delete/${studentID}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
          });
          
          const result = await response.json();
          console.log('Delete API Response:', result);

          if (!response.ok) {
            let errorMessage = '❌ Öğrenci silinirken bir hata oluştu!';
            
            if (result && result.message) {
              errorMessage = `❌ ${result.message}`;
            }
            
            showNotification(errorMessage, 'error');
            return;
          }

          // Silme sonrası listeyi yenile
          await fetchOgrenciler();
          showNotification('✅ Öğrenci başarıyla silindi!', 'success');
          
        } catch (error) {
          console.error('Öğrenci silme hatası:', error);
          
          let errorMessage = '❌ Öğrenci silinirken bir hata oluştu!';
          
          if (error instanceof Error) {
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
              errorMessage = '🔗 API sunucusuna bağlanılamıyor!';
            } else {
              errorMessage = `❌ Beklenmeyen hata: ${error.message}`;
            }
          }
          
          showNotification(errorMessage, 'error');
        } finally {
          setActionLoading(prev => { 
            const newState = { ...prev }; 
            delete newState[studentID]; 
            return newState; 
          });
        }
      }
    });
  };

  // Öğrenci düzenleme başlatma fonksiyonu
  const handleEditStudent = (student: Ogrenci) => {
    console.log('Düzenlenmek üzere seçilen öğrenci:', student);
    setEditingStudent(student);
    setEditFormData({
      name: student.name,
      surname: student.surname,
      identityNumber: student.identityNumber,
      birthDate: student.birthDate,
      gender: student.gender,
      email: student.email,
      phone: student.phone,
      address: student.address,
      enrollmentDate: student.enrollmentDate
    });
  };

  // Düzenleme iptal etme
  const handleCancelEdit = () => {
    setEditingStudent(null);
    setEditFormData({ 
      name: '', surname: '', identityNumber: '', birthDate: '', gender: 'MALE', 
      email: '', phone: '', address: '', enrollmentDate: '' 
    });
  };

  // Düzenleme form input değişikliklerini handle etme
  const handleEditInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({ ...prev, [name]: value }));
  };

  // Öğrenci güncelleme fonksiyonu
  const handleUpdateStudent = async () => {
    if (!editingStudent) return;
    if (!editFormData.name.trim() || !editFormData.surname.trim()) {
      showNotification('❌ Lütfen gerekli tüm alanları doldurun!', 'error');
      return;
    }
    
    showConfirmModal({
      title: 'Öğrenci Bilgilerini Güncelle',
      message: `${editingStudent.name} ${editingStudent.surname} adlı öğrencinin bilgilerini güncellemek istediğinizden emin misiniz?\n\nYapılan değişiklikler hemen etkili olacaktır.`,
      type: 'info',
      icon: '✏️',
      confirmText: 'Güncelle',
      cancelText: 'İptal Et',
      onConfirm: async () => {
        console.log('Güncellenmek üzere olan öğrenci ID:', editingStudent.studentID);
        
        setActionLoading(prev => ({ ...prev, [editingStudent.studentID]: 'updating' }));
        
        try {
          const response = await fetch(`https://localhost:8443/dev/v1/student/update/${editingStudent.studentID}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: editFormData.name,
              surname: editFormData.surname,
              identityNumber: editFormData.identityNumber,
              birthDate: editFormData.birthDate,
              gender: editFormData.gender,
              email: editFormData.email,
              phone: editFormData.phone,
              address: editFormData.address,
              enrollmentDate: editFormData.enrollmentDate
            })
          });
          
          const result = await response.json();
          console.log('Update API Response:', result);

          if (!response.ok) {
            let errorMessage = '❌ Öğrenci güncellenirken bir hata oluştu!';
            
            if (result && result.fields && result.fields.length > 0) {
              const formattedErrors = result.fields.map((fieldError: string) => {
                const parts = fieldError.split(' : ');
                const message = parts.length > 1 ? parts[1] : fieldError;
                return `❌ ${message}`;
              });
              errorMessage = formattedErrors.join('\n');
            } else if (result && result.message) {
              errorMessage = `❌ ${result.message}`;
            }
            
            showNotification(errorMessage, 'error');
            return;
          }

          // Güncelleme sonrası listeyi yenile
          await fetchOgrenciler();
          showNotification('✅ Öğrenci başarıyla güncellendi!', 'success');
          handleCancelEdit();
          
        } catch (error) {
          console.error('Öğrenci güncelleme hatası:', error);
          
          let errorMessage = '❌ Öğrenci güncellenirken bir hata oluştu!';
          
          if (error instanceof Error) {
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
              errorMessage = '🔗 API sunucusuna bağlanılamıyor!';
            } else {
              errorMessage = `❌ Beklenmeyen hata: ${error.message}`;
            }
          }
          
          showNotification(errorMessage, 'error');
        } finally {
          setActionLoading(prev => { 
            const newState = { ...prev }; 
            delete newState[editingStudent.studentID]; 
            return newState; 
          });
        }
      }
    });
  };

  // Öğrenci status güncelleme fonksiyonu (aktif yapma)
  const handleActivateStudent = async (studentID: number) => {
    const student = allOgrenciler.find(o => o.studentID === studentID);
    
    showConfirmModal({
      title: 'Öğrenciyi Aktif Duruma Getir',
      message: `${student?.name} ${student?.surname} adlı öğrenciyi aktif duruma getirmek istediğinizden emin misiniz?\n\nAktif öğrenciler tüm derslere ve etkinliklere katılabilir.`,
      type: 'success',
      icon: '✅',
      confirmText: 'Aktif Yap',
      cancelText: 'İptal Et',
      onConfirm: async () => {
        setActionLoading(prev => ({ ...prev, [studentID]: 'activating' }));
        
        try {
          const response = await fetch(`https://localhost:8443/dev/v1/student/update/${studentID}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              status: 'AKTIF'
            })
          });
          
          const result = await response.json();
          console.log('Activate API Response:', result);

          if (!response.ok) {
            let errorMessage = '❌ Öğrenci aktif edilirken bir hata oluştu!';
            
            if (result && result.message) {
              errorMessage = `❌ ${result.message}`;
            }
            
            showNotification(errorMessage, 'error');
            return;
          }

          // Aktivasyon sonrası listeyi yenile
          await fetchOgrenciler();
          showNotification('✅ Öğrenci başarıyla aktif edildi!', 'success');
          
        } catch (error) {
          console.error('Öğrenci aktif etme hatası:', error);
          
          let errorMessage = '❌ Öğrenci aktif edilirken bir hata oluştu!';
          
          if (error instanceof Error) {
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
              errorMessage = '🔗 API sunucusuna bağlanılamıyor!';
            } else {
              errorMessage = `❌ Beklenmeyen hata: ${error.message}`;
            }
          }
          
          showNotification(errorMessage, 'error');
        } finally {
          setActionLoading(prev => { 
            const newState = { ...prev }; 
            delete newState[studentID]; 
            return newState; 
          });
        }
      }
    });
  };

  // Öğrenci status güncelleme fonksiyonu (pasif yapma)
  const handleDeactivateStudent = async (studentID: number) => {
    const student = allOgrenciler.find(o => o.studentID === studentID);
    
    showConfirmModal({
      title: 'Öğrenciyi Pasif Duruma Getir',
      message: `${student?.name} ${student?.surname} adlı öğrenciyi pasif duruma getirmek istediğinizden emin misiniz?\n\nPasif öğrenciler derslere katılamaz ve sistem erişimleri kısıtlanır.`,
      type: 'warning',
      icon: '⚠️',
      confirmText: 'Pasif Yap',
      cancelText: 'İptal Et',
      onConfirm: async () => {
        setActionLoading(prev => ({ ...prev, [studentID]: 'deactivating' }));
        
        try {
          const response = await fetch(`https://localhost:8443/dev/v1/student/update/${studentID}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              status: 'PASIF'
            })
          });
          
          const result = await response.json();
          console.log('Deactivate API Response:', result);

          if (!response.ok) {
            let errorMessage = '❌ Öğrenci pasif edilirken bir hata oluştu!';
            
            if (result && result.message) {
              errorMessage = `❌ ${result.message}`;
            }
            
            showNotification(errorMessage, 'error');
            return;
          }

          // Pasif yapma sonrası listeyi yenile
          await fetchOgrenciler();
          showNotification('✅ Öğrenci başarıyla pasif edildi!', 'success');
          
        } catch (error) {
          console.error('Öğrenci pasif etme hatası:', error);
          
          let errorMessage = '❌ Öğrenci pasif edilirken bir hata oluştu!';
          
          if (error instanceof Error) {
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
              errorMessage = '🔗 API sunucusuna bağlanılamıyor!';
            } else {
              errorMessage = `❌ Beklenmeyen hata: ${error.message}`;
            }
          }
          
          showNotification(errorMessage, 'error');
        } finally {
          setActionLoading(prev => { 
            const newState = { ...prev }; 
            delete newState[studentID]; 
            return newState; 
          });
        }
      }
    });
  };

  return (
    <>
      {/* Confirm Modal */}
      <ConfirmModal
        {...confirmModal}
        onClose={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
      />

      {/* Notification */}
      {notification && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* Öğrenci İşlemleri */}
      <section className="content-section">
        <div className="section-header">
          <div className="section-title">Öğrenci Yönetimi</div>
          <div className="header-buttons">
            <button
              className="btn btn-secondary"
              onClick={() => fetchOgrenciler()}
              disabled={isLoading}
            >
              {isLoading ? '⏳ Yükleniyor...' : '🔄 Listeyi Yenile'}
            </button>
            <button
              className="btn btn-primary"
              onClick={() => setShowOgrenciForm(!showOgrenciForm)}
            >
              {showOgrenciForm ? '❌ Formu Kapat' : '➕ Yeni Öğrenci Ekle'}
            </button>
          </div>
        </div>

        {/* Öğrenci Ekleme Formu */}
        {showOgrenciForm && (
          <div className="ogrenci-form-card">
            <h3>Yeni Öğrenci Ekle</h3>
            <form className="ogrenci-form" onSubmit={handleOgrenciEkle}>
              <div className="form-row">
                <div className="form-group">
                  <label>Ad *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Öğrenci adı"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Soyad *</label>
                  <input
                    type="text"
                    name="surname"
                    value={formData.surname}
                    onChange={handleInputChange}
                    placeholder="Öğrenci soyadı"
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>T.C. Kimlik No *</label>
                  <input
                    type="text"
                    name="identityNumber"
                    value={formData.identityNumber}
                    onChange={handleInputChange}
                    placeholder="11 haneli T.C. Kimlik No"
                    required
                    minLength={11}
                    maxLength={11}
                  />
                </div>
                <div className="form-group">
                  <label>Doğum Tarihi *</label>
                  <input
                    type="date"
                    name="birthDate"
                    value={formData.birthDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Cinsiyet *</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="MALE">Erkek</option>
                    <option value="FEMALE">Kadın</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Kayıt Tarihi *</label>
                  <input
                    type="date"
                    name="enrollmentDate"
                    value={formData.enrollmentDate}
                    onChange={handleInputChange}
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
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="email@example.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Telefon *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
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
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Adres bilgisi"
                    required
                  />
                </div>
              </div>
              <div className="form-actions">
              <button type="submit" className="btn btn-success">✅ Öğrenci Ekle</button>
              <button
                type="button"
                className="btn btn-warning"
                onClick={clearForm}
              >
                🧹 Formu Temizle
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowOgrenciForm(false)}
              >
                ❌ İptal
              </button>
            </div>
            </form>
          </div>
        )}

        {/* Öğrenci Düzenleme Formu */}
        {editingStudent && (
          <div className="ogrenci-form-card">
            <div className="form-header">
              <h3>Öğrenci Bilgilerini Düzenle (ID: {editingStudent.studentID})</h3>
              <button
                className="btn btn-secondary"
                onClick={handleCancelEdit}
              >
                ❌ İptal
              </button>
            </div>
            <form className="ogrenci-form" onSubmit={(e) => { e.preventDefault(); handleUpdateStudent(); }}>
              <div className="form-row">
                <div className="form-group">
                  <label>Ad *</label>
                  <input
                    type="text"
                    name="name"
                    value={editFormData.name}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Soyad *</label>
                  <input
                    type="text"
                    name="surname"
                    value={editFormData.surname}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>T.C. Kimlik No *</label>
                  <input
                    type="text"
                    name="identityNumber"
                    value={editFormData.identityNumber}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Doğum Tarihi *</label>
                  <input
                    type="date"
                    name="birthDate"
                    value={editFormData.birthDate}
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Cinsiyet *</label>
                  <select
                    name="gender"
                    value={editFormData.gender}
                    onChange={handleEditInputChange}
                    required
                  >
                    <option value="MALE">Erkek</option>
                    <option value="FEMALE">Kadın</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Kayıt Tarihi *</label>
                  <input
                    type="date"
                    name="enrollmentDate"
                    value={editFormData.enrollmentDate}
                    onChange={handleEditInputChange}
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
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Telefon *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={editFormData.phone}
                    onChange={handleEditInputChange}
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
                    onChange={handleEditInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={actionLoading[editingStudent.studentID] === 'updating'}
                >
                  {actionLoading[editingStudent.studentID] === 'updating' ? '⏳ Güncelleniyor...' : '✅ Güncelle'}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCancelEdit}
                >
                  ❌ İptal
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Öğrenci Listesi */}
        <div className="ogrenci-list">
          <h3>Öğrenci Listesi</h3>
          {isLoading ? (
            <div className="loading-state">
              <p>⏳ Öğrenciler yükleniyor...</p>
            </div>
          ) : allOgrenciler.length === 0 ? (
            <div className="empty-state">
              <p>👨‍🎓 Henüz öğrenci eklenmemiş</p>
              <p>Yukarıdaki "Yeni Öğrenci Ekle" butonunu kullanarak ilk öğrencinizi ekleyebilirsiniz.</p>
            </div>
          ) : (
            <>
              <table className="table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Ad Soyad</th>
                    <th>T.C. Kimlik</th>
                    <th>Doğum Tarihi</th>
                    <th>Kayıt Tarihi</th>
                    <th>Email</th>
                    <th>Telefon</th>
                    <th>Adres</th>
                    <th>Durum</th>
                    <th>İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedOgrenciler.map(ogrenci => (
                    <tr key={ogrenci.studentID}>
                      <td>{ogrenci.studentID}</td>
                      <td>{ogrenci.name} {ogrenci.surname}</td>
                      <td>{ogrenci.identityNumber}</td>
                      <td>{ogrenci.birthDate}</td>
                      <td>{ogrenci.enrollmentDate}</td>
                      <td>{ogrenci.email}</td>
                      <td>{ogrenci.phone}</td>
                      <td>{ogrenci.address}</td>
                      <td>
                        <span className={`status-badge status-${ogrenci.status?.toLowerCase() || 'unknown'}`}>
                          {ogrenci.status === StudentStatus.AKTIF ? '✅ Aktif' :
                          ogrenci.status === StudentStatus.PASIF ? '⛔ Pasif' :
                          ogrenci.status === StudentStatus.ASKIDA ? '⏸️ Askıda' :
                          ogrenci.status === StudentStatus.BEKLEMEDE ? '⏳ Beklemede' :
                          ogrenci.status === StudentStatus.ONAYLANDI ? '✔️ Onaylandı' :
                          ogrenci.status === StudentStatus.REDDEDILDI ? '❌ Reddedildi' :
                          ogrenci.status === StudentStatus.SILINDI ? '🗑️ Silindi' :
                          '❓ Bilinmiyor'}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <button
                            className="btn btn-sm btn-info"
                            onClick={() => handleEditStudent(ogrenci)}
                            disabled={!!actionLoading[ogrenci.studentID]}
                            title="Öğrenciyi Düzenle"
                          >
                            ✏️ Düzenle
                          </button>
                          
                          {/* Aktif Yapma Butonu - PASIF, ASKIDA, BEKLEMEDE, REDDEDILDI durumlarında görünür */}
                          {(
                            ogrenci.status === StudentStatus.PASIF ||
                            ogrenci.status === StudentStatus.ASKIDA ||
                            ogrenci.status === StudentStatus.BEKLEMEDE ||
                            ogrenci.status === StudentStatus.REDDEDILDI
                          ) && (
                            <button
                              className="btn btn-sm btn-primary"
                              onClick={() => handleActivateStudent(ogrenci.studentID)}
                              disabled={!!actionLoading[ogrenci.studentID]}
                              title="Öğrenciyi Aktif Yap"
                            >
                              {actionLoading[ogrenci.studentID] === 'activating' ? '⏳ Aktif Ediliyor...' : '✅ Aktif Yap'}
                            </button>
                          )}

                          {/* Pasif Yapma Butonu - AKTIF ve ONAYLANDI durumlarında görünür */}
                          {(
                            ogrenci.status === StudentStatus.AKTIF ||
                            ogrenci.status === StudentStatus.ONAYLANDI
                          ) && (
                            <button
                              className="btn btn-sm btn-warning"
                              onClick={() => handleDeactivateStudent(ogrenci.studentID)}
                              disabled={!!actionLoading[ogrenci.studentID]}
                              title="Öğrenciyi Pasif Yap"
                            >
                              {actionLoading[ogrenci.studentID] === 'deactivating' ? '⏳ Pasif Ediliyor...' : '❌ Pasif Yap'}
                            </button>
                          )}
                          
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleOgrenciSil(ogrenci.studentID)}
                            disabled={!!actionLoading[ogrenci.studentID]}
                            title="Öğrenciyi Sil"
                          >
                            {actionLoading[ogrenci.studentID] === 'deleting' ? '⏳ Siliniyor...' : '🗑️ Sil'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {/* Frontend Pagination Component */}
              <SimplePagination
                currentPage={currentPage}
                totalItems={allOgrenciler.length}
                pageSize={pageSize}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default OgrenciYonetimi;