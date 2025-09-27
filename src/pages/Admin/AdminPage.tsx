
import { useState, useRef } from "react";
import "./Adminpage.css";
import EgitmenYonetimi from "../../components/organisms/EgitmenYonetimi";
import OgrenciYonetimi from "../../components/organisms/OgrenciYonetimi";
import EmailSender from "../../components/molecules/EmailSender";
// Rol listesi için type tanımı
interface UserRole {
  id: number;
  userId: number;
  rolename: string; // API'den gelen yapıya uygun olarak güncellendi
}

const AdminPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');

  // Roller ekleme için state ve ref
  const [roleUserId, setRoleUserId] = useState("");
  const [roleName, setRoleName] = useState("");
  const [roleMessage, setRoleMessage] = useState("");
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingRole, setEditingRole] = useState<UserRole | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editRoleUserId, setEditRoleUserId] = useState("");
  const [editRoleName, setEditRoleName] = useState("");
  const roleFormRef = useRef<HTMLFormElement>(null);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    if (section === 'roller') {
      fetchRoles();
    }
  };

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:9090/dev/v1/userrole/get-role-list");
      if (response.ok) {
        const data = await response.json();
        // API'den gelen veriyi kontrol et ve bir dizi olduğundan emin ol
        if (Array.isArray(data)) {
          setRoles(data);
        } else if (data && typeof data === 'object') {
          // Eğer data bir obje ise ve içinde bir dizi varsa onu bul
          const rolesArray = Object.values(data).find(Array.isArray) || [];
          setRoles(rolesArray);
        } else {
          setRoles([]);
          console.error("API'den beklenmeyen veri formatı:", data);
        }
      } else {
        console.error("Roller yüklenirken bir hata oluştu");
        setRoles([]);
      }
    } catch (error) {
      console.error("API hatası:", error);
      setRoles([]);
    }
    setLoading(false);
  };

  const handleUpdateRole = async (roleId: number) => {
    try {
      const response = await fetch(`http://localhost:9090/dev/v1/userrole/update-role/${roleId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: Number(editRoleUserId),
          rolename: editRoleName
        }),
      });
      if (response.ok) {
        setRoleMessage("Rol başarıyla güncellendi.");
        setShowEditModal(false);
        setEditingRole(null);
        setEditRoleUserId("");
        setEditRoleName("");
        fetchRoles();
      } else {
        const data = await response.json();
        setRoleMessage(data.message || "Güncelleme sırasında bir hata oluştu.");
      }
    } catch (error) {
      console.error("API hatası:", error);
      setRoleMessage("Sunucuya bağlanılamadı.");
    }
  };

  const handleAddRole = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRoleMessage("");
    try {
      const response = await fetch("http://localhost:9090/dev/v1/user/add-role", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: Number(roleUserId),
          roleName: roleName || "USER",
        }),
      });
      if (response.ok) {
        setRoleMessage("Rol başarıyla eklendi.");
        setRoleUserId("");
        setRoleName("");
        roleFormRef.current?.reset();
        // Rol eklendikten sonra listeyi güncelle
        fetchRoles();
      } else {
        const data = await response.json();
        setRoleMessage(data.message || "Bir hata oluştu.");
      }
    } catch (error) {
      console.error("API hatası:", error);
      setRoleMessage("Sunucuya bağlanılamadı.");
    }
  };

  return (
    <>
      {/* Mobil menü butonu */}
      <button className="mobile-menu-btn" onClick={toggleSidebar}>
        ☰
      </button>

      <div className="admin-container">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? "mobile-open" : ""}`}>
          <div className="logo">
            <h2>Admin Panel</h2>
          </div>
          <nav>
            <ul className="nav-menu">
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeSection === 'dashboard' ? 'active' : ''}`}
                  onClick={() => handleSectionChange('dashboard')}
                >
                  <span className="nav-icon">📊</span>
                  Dashboard
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeSection === 'kullanicilar' ? 'active' : ''}`}
                  onClick={() => handleSectionChange('kullanicilar')}
                >
                  <span className="nav-icon">👥</span>
                  Kullanıcılar
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeSection === 'egitmenler' ? 'active' : ''}`}
                  onClick={() => handleSectionChange('egitmenler')}
                >
                  <span className="nav-icon">👨‍🏫</span>
                  Eğitmenler
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeSection === 'ogrenciler' ? 'active' : ''}`}
                  onClick={() => handleSectionChange('ogrenciler')}
                >
                  <span className="nav-icon">🎓</span>
                  Öğrenci Yönetimi
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeSection === 'urunler' ? 'active' : ''}`}
                  onClick={() => handleSectionChange('urunler')}
                >
                  <span className="nav-icon">📦</span>
                  Ürünler
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeSection === 'raporlar' ? 'active' : ''}`}
                  onClick={() => handleSectionChange('raporlar')}
                >
                  <span className="nav-icon">📈</span>
                  Raporlar
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeSection === 'roller' ? 'active' : ''}`}
                  onClick={() => handleSectionChange('roller')}
                >
                  <span className="nav-icon">👬🏾</span>
                  Roller
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeSection === 'mail' ? 'active' : ''}`}
                  onClick={() => handleSectionChange('mail')}
                >
                  📧 Mail Gönder
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeSection === 'ayarlar' ? 'active' : ''}`}
                  onClick={() => handleSectionChange('ayarlar')}
                >
                  <span className="nav-icon">⚙️</span>
                  Ayarlar
                </button>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Ana içerik */}
        <main className="main-content">
          {/* Header */}
          <header className="header">
            <h1>
              {activeSection === 'dashboard' && 'Dashboard'}
              {activeSection === 'kullanicilar' && 'Kullanıcı Yönetimi'}
              {activeSection === 'egitmenler' && 'Eğitmen Yönetimi'}
              {activeSection === 'urunler' && 'Ürün Yönetimi'}
              {activeSection === 'roller' && 'Rol Yönetimi'}
              {activeSection === 'raporlar' && 'Raporlar'}
              {activeSection === 'ogrenciler' && 'Öğrenci Yönetimi'}
              {activeSection === 'mail' && 'Mail Gönder'}
              {activeSection === 'ayarlar' && 'Ayarlar'}
            </h1>
            <div className="user-info">
              <span>Hoş geldiniz, Admin</span>
              <div className="user-avatar">A</div>
            </div>
          </header>

          {/* Dashboard Content */}
          {activeSection === 'dashboard' && (
            <>
              {/* İstatistik Kartları */}
              <section className="stats-grid">
                <div className="stat-card">
                  <h3>Kullanıcılar</h3>
                  <div className="stat-value">1.250</div>
                  <div className="stat-change">+5% bu ay</div>
                </div>
                <div className="stat-card">
                  <h3>Eğitmenler</h3>
                  <div className="stat-value">0</div>
                  <div className="stat-change">Toplam eğitmen</div>
                </div>

                <div className="stat-card">
                  <h3>Ürünler</h3>
                  <div className="stat-value">320</div>
                  <div className="stat-change">+12 yeni</div>
                </div>
                <div className="stat-card">
                  <h3>Satışlar</h3>
                  <div className="stat-value">₺45.000</div>
                  <div className="stat-change">+10% artış</div>
                </div>
              </section>


              {/* Grafik ve İstatistik alanı */}
              <section className="content-section">
                <div className="section-title">İstatistik ve Analizler</div>
                <div className="chart-placeholder">
                  <div className="chart-info">
                    <h3>Platform Metrikleri</h3>
                    <p>Sistem performansı ve kullanım istatistikleri burada görüntülenecek.</p>
                  </div>
                </div>
              </section>




              {/* Tablo */}
              <section className="content-section">
                <div className="section-title">Son Kullanıcılar</div>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Ad Soyad</th>
                      <th>Email</th>
                      <th>Durum</th>
                      <th>İşlem</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Ahmet Yılmaz</td>
                      <td>ahmet@example.com</td>
                      <td>
                        <span className="status-badge status-active">Aktif</span>
                      </td>
                      <td>
                        <button className="btn btn-success">Düzenle</button>{" "}
                        <button className="btn btn-danger">Sil</button>
                      </td>
                    </tr>
                    <tr>
                      <td>Elif Demir</td>
                      <td>elif@example.com</td>
                      <td>
                        <span className="status-badge status-inactive">Pasif</span>
                      </td>
                      <td>
                        <button className="btn btn-success">Düzenle</button>{" "}
                        <button className="btn btn-danger">Sil</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </section>
            </>
          )}

          {/* Eğitmen Yönetimi Content */}
          {activeSection === 'egitmenler' && <EgitmenYonetimi />}

          {/* OgrenciYonetimi Content */}
          {activeSection === 'ogrenciler' && <OgrenciYonetimi />}

          {activeSection === 'mail' && <EmailSender />}

          {/* Roller Yönetimi Content */}
          {activeSection === 'roller' && (
            <section className="content-section">
              <div className="section-title">Rol Yönetimi</div>
              <div className="role-management">
                <form ref={roleFormRef} onSubmit={handleAddRole} style={{ maxWidth: 400, margin: '20px 0' }}>
                  <div style={{ marginBottom: 12 }}>
                    <label htmlFor="roleUserId">Kullanıcı ID:</label>
                    <input
                      id="roleUserId"
                      type="number"
                      value={roleUserId}
                      onChange={e => setRoleUserId(e.target.value)}
                      required
                      style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ccc', marginTop: 4 }}
                    />
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <label htmlFor="roleName">Rol Adı:</label>
                    <input
                      id="roleName"
                      type="text"
                      value={roleName}
                      onChange={e => setRoleName(e.target.value)}
                      placeholder="Varsayılan: USER"
                      style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ccc', marginTop: 4 }}
                    />
                  </div>
                  <button type="submit" className="btn btn-success">Rol Ekle</button>
                  {roleMessage && (
                    <div style={{ marginTop: 10, color: roleMessage.includes('başarı') ? 'green' : 'red' }}>{roleMessage}</div>
                  )}
                </form>

                <div className="roles-list" style={{ marginTop: 20 }}>
                  <h3>Mevcut Roller</h3>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Kullanıcı ID</th>
                        <th>Rol</th>
                        <th>İşlemler</th>
                      </tr>
                    </thead>
                    <tbody>
                      {loading ? (
                        <tr>
                          <td colSpan={3} style={{ textAlign: 'center', padding: '20px' }}>
                            Yükleniyor...
                          </td>
                        </tr>
                      ) : roles.length === 0 ? (
                        <tr>
                          <td colSpan={3} style={{ textAlign: 'center', padding: '20px' }}>
                            Henüz rol bulunmamaktadır.
                          </td>
                        </tr>
                      ) : (
                        roles.map((role) => (
                          <tr key={role.id}>
                            <td>{role.userId}</td>
                            <td>{role.rolename}</td>
                            <td>
                              <>
                                <button
                                  className="btn btn-primary me-2"
                                  onClick={() => {
                                    setEditingRole(role);
                                    setEditRoleUserId(String(role.userId));
                                    setEditRoleName(role.rolename);
                                    setShowEditModal(true);
                                  }}
                                >
                                  Düzenle
                                </button>
                                <button
                                  className="btn btn-danger"
                                  onClick={async () => {
                                    try {
                                      const response = await fetch(`http://localhost:9090/dev/v1/userrole/delete-role/${role.id}`, {
                                        method: 'DELETE'
                                      });
                                      if (response.ok) {
                                        setRoleMessage("Rol başarıyla silindi.");
                                        fetchRoles(); // Listeyi güncelle
                                      } else {
                                        setRoleMessage("Rol silinirken bir hata oluştu.");
                                      }
                                    } catch (error) {
                                      console.error("API hatası:", error);
                                      setRoleMessage("Sunucuya bağlanılamadı.");
                                    }
                                  }}
                                >
                                  Sil
                                </button>
                              </>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Düzenleme Modal */}
              {showEditModal && editingRole && (
                <div className="modal-overlay" style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(0, 0, 0, 0.5)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  zIndex: 1000
                }}>
                  <div className="modal-content" style={{
                    backgroundColor: 'white',
                    padding: '20px',
                    borderRadius: '8px',
                    width: '400px'
                  }}>
                    <h3>Rol Düzenle</h3>
                    <div style={{ marginBottom: '12px' }}>
                      <label htmlFor="editRoleUserId">Kullanıcı ID:</label>
                      <input
                        id="editRoleUserId"
                        type="number"
                        value={editRoleUserId}
                        onChange={(e) => setEditRoleUserId(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          marginTop: '4px',
                          borderRadius: '4px',
                          border: '1px solid #ccc'
                        }}
                      />
                    </div>
                    <div style={{ marginBottom: '12px' }}>
                      <label htmlFor="editRoleName">Rol Adı:</label>
                      <input
                        id="editRoleName"
                        type="text"
                        value={editRoleName}
                        onChange={(e) => setEditRoleName(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          marginTop: '4px',
                          borderRadius: '4px',
                          border: '1px solid #ccc'
                        }}
                      />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                      <button
                        className="btn btn-secondary"
                        onClick={() => {
                          setShowEditModal(false);
                          setEditingRole(null);
                        }}
                      >
                        İptal
                      </button>
                      <button
                        className="btn btn-primary"
                        onClick={() => handleUpdateRole(editingRole.id)}
                      >
                        Güncelle
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Diğer Bölümler */}
          {activeSection === 'kullanicilar' && (
            <section className="content-section">
              <div className="section-title">Kullanıcı Yönetimi</div>
              <p>Kullanıcı yönetimi paneli burada geliştirilecek...</p>
            </section>
          )}

          {activeSection === 'urunler' && (
            <section className="content-section">
              <div className="section-title">Ürün Yönetimi</div>
              <p>Ürün yönetimi paneli burada geliştirilecek...</p>
            </section>
          )}

          {activeSection === 'raporlar' && (
            <section className="content-section">
              <div className="section-title">Raporlar</div>
              <p>Raporlar paneli burada geliştirilecek...</p>
            </section>
          )}

          {activeSection === 'ayarlar' && (
            <section className="content-section">
              <div className="section-title">Ayarlar</div>
              <p>Ayarlar paneli burada geliştirilecek...</p>
            </section>
          )}
        </main>
      </div>
    </>
  );
};

export default AdminPage;
