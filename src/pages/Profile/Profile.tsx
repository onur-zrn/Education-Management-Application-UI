import React, { useEffect, useRef, useState } from 'react';
import './Profile.css';

const userId = (localStorage.getItem("userId") || "").trim();
const token = (localStorage.getItem("token") || "").trim();
const PROFILE_IMAGE_POST_URL = `https://localhost:8443/dev/v1/user/profile-image`;
const PROFILE_IMAGE_GET_URL = `https://localhost:8443/dev/v1/user/profile-image`;

function Profile() {
  if (!userId) {
    return <div>Kullanıcı bulunamadı. Lütfen tekrar giriş yapın.</div>;
  }
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [profileInfo, setProfileInfo] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Profil resmini getir
  const fetchProfileImage = async () => {
    try {
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const response = await fetch(PROFILE_IMAGE_GET_URL, {
        method: 'GET',
        headers,
      });
      if (response.ok) {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setProfileImage(url);
        localStorage.setItem("profileImageUrl", url);
      } else {
        setProfileImage(null);
        localStorage.removeItem("profileImageUrl");
      }
    } catch (error) {
      setProfileImage(null);
      localStorage.removeItem("profileImageUrl");
    }
  };

  // Profil bilgilerini getir
  const fetchProfileInfo = async () => {
    if (!token) return;
    try {
      const response = await fetch(`https://localhost:8443/dev/v1/user/get-profile?token=${token}`);
      if (response.ok) {
        const result = await response.json();
        setProfileInfo(result.data);
      } else {
        setProfileInfo(null);
      }
    } catch (error) {
      setProfileInfo(null);
    }
  };

  useEffect(() => {
    fetchProfileImage();
    fetchProfileInfo();
    return () => {
      if (profileImage) URL.revokeObjectURL(profileImage);
      if (preview) URL.revokeObjectURL(preview);
    };
    // eslint-disable-next-line
  }, []);

  // Dosya seçildiğinde
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  // Profil resmini yükle
  const handleUpload = async () => {
    if (!selectedFile) return;
    setLoading(true);

    // Konsola gönderilen bilgiler yazdırılıyor
    console.log("Gönderilen dosya:", selectedFile);
    console.log("Gönderilen userId:", userId);
    console.log("Gönderilen token:", token);

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('userId', userId);

    const headers: Record<string, string> = {};
    if (token) headers["Authorization"] = `Bearer ${token}`;

    try {
      const response = await fetch(PROFILE_IMAGE_POST_URL, {
        method: 'POST',
        body: formData,
        headers,
      });
      if (response.ok) {
        setSelectedFile(null);
        setPreview(null);
        fetchProfileImage();
        alert('Profil fotoğrafı başarılı şekilde yüklendi'); // Başarı bildirimi
      } else {
        const errorText = await response.text();
        alert('Yükleme başarısız!\n' + errorText);
      }
    } catch (error) {
      alert('Yükleme başarısız!\n' + error);
    }
    setLoading(false);
  };

  // Profil resmini sil
  const handleDelete = async () => {
    setLoading(true);
    try {
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const response = await fetch(PROFILE_IMAGE_GET_URL, {
        method: 'DELETE',
        headers,
      });
      if (response.ok) {
        setProfileImage(null);
        setPreview(null);
        setSelectedFile(null);
        localStorage.removeItem("profileImageUrl"); // Silme başarılıysa localStorage'dan sil
        alert('Profil fotoğrafı başarıyla silindi');
      } else {
        alert('Silme başarısız!');
      }
    } catch (error) {
      alert('Silme başarısız!');
    }
    setLoading(false);
  };

  // Profil kutusuna tıklayınca dosya seçici açılsın
  const handleBoxClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleEditClick = () => {
    setEditData(profileInfo);
    setEditMode(true);
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleEditSave = async () => {
    if (!token || !editData) return;
    try {
      // Token'ı body'ye ekle
      const dataToSend = { ...editData, token };

      const response = await fetch('https://localhost:8443/dev/v1/user/edit-profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(dataToSend)
      });
      if (response.ok) {
        alert('Profil bilgileri güncellendi!');
        setEditMode(false);
        fetchProfileInfo();
      } else {
        alert('Güncelleme başarısız!');
      }
    } catch (error) {
      alert('Güncelleme başarısız!');
    }
  };

  return (
    <div className="container mt-5">
      <h2>Profil</h2>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: '40px',
          border: '1px solid #ddd',
          padding: '24px',
          borderRadius: '12px',
          background: '#fafafa'
        }}
      >
        {/* Profil resmi ve butonlar */}
        <div>
          <div className="mb-3">
            <div
              className="profile-image-box"
              onClick={handleBoxClick}
              title="Profil fotoğrafı yüklemek için tıklayın"
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Önizleme"
                  className="profile-image"
                />
              ) : profileImage ? (
                <img
                  src={profileImage}
                  alt="Profil"
                  className="profile-image"
                />
              ) : (
                <span>Fotoğraf Yükle</span>
              )}
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
            </div>
          </div>
          <div className="mb-3">
            <button
              className="btn btn-primary ms-2"
              style={{ marginRight: '170px', width: '80px', height: '80px' }}
              onClick={handleUpload}
              disabled={!selectedFile || loading}
            >
              Yükle
            </button>
            <button style={{ marginLeft: '100px', width: '80px', height: '80px' }}
              className="btn btn-danger ms-2"
              onClick={handleDelete}
              disabled={loading || (!profileImage && !preview)}
            >
              Sil
            </button>
          </div>
        </div>
        {/* Profil bilgileri aynı div içinde */}
        {profileInfo && (
          <div className="profile-info-box mb-3">
            {editMode ? (
              <>
                <div>
                  <strong>Ad:</strong>
                  <input
                    type="text"
                    name="name"
                    value={editData.name}
                    onChange={handleEditChange}
                    className="form-control"
                  />
                </div>
                <div>
                  <strong>Soyad:</strong>
                  <input
                    type="text"
                    name="surname"
                    value={editData.surname}
                    onChange={handleEditChange}
                    className="form-control"
                  />
                </div>
                <div>
                  <strong>E-posta:</strong>
                  <input
                    type="email"
                    name="email"
                    value={editData.email}
                    onChange={handleEditChange}
                    className="form-control"
                  />
                </div>
                <div>
                  <strong>Telefon:</strong>
                  <input
                    type="text"
                    name="phone"
                    value={editData.phone}
                    onChange={handleEditChange}
                    className="form-control"
                  />
                </div>
                <div>
                  <strong>Adres:</strong>
                  <input
                    type="text"
                    name="address"
                    value={editData.address}
                    onChange={handleEditChange}
                    className="form-control"
                  />
                </div>
                <button className="btn btn-success mt-2" onClick={handleEditSave}>Kaydet</button>
                <button className="btn btn-secondary mt-2 ms-2" onClick={() => setEditMode(false)}>İptal</button>
              </>
            ) : (
              <>
                <div><strong>Ad:</strong> <span>{profileInfo.name}</span></div>
                <div><strong>Soyad:</strong> <span>{profileInfo.surname}</span></div>
                <div><strong>E-posta:</strong> <span>{profileInfo.email}</span></div>
                <div><strong>Telefon:</strong> <span>{profileInfo.phone}</span></div>
                <div><strong>Adres:</strong> <span>{profileInfo.address}</span></div>
                <div><strong>Durum:</strong> <span>{profileInfo.status}</span></div>
                <div><strong>E-posta Doğrulandı mı?:</strong> <span>{profileInfo.emailVerified ? "Evet" : "Hayır"}</span></div>
                <button className="btn btn-warning mt-2" onClick={handleEditClick}>Düzenle</button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;

// Kullanıcı giriş yaptıktan sonra çağrılacak fonksiyon
export const setUserInfo = (gelenUserId: string, gelenToken: string) => {
  // Login işlemi başarılı olduğunda:
  localStorage.setItem("userId", gelenUserId);
  localStorage.setItem("token", gelenToken);
};

