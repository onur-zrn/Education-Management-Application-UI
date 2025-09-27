import React, { useState } from "react";
import './register.css';
import Swal from 'sweetalert2';

const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [avatar, setAvatar] = useState('');
  const [password, setPassword] = useState('');
  const [rePassword, setRePassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const isValidEmail = (email: string) => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return emailRegex.test(email);
  };

  const register = () => {
    if (!name || !surname || !phone || !email || !password || !rePassword ) {
      Swal.fire("Uyarı", "Lütfen tüm zorunlu alanları doldurun.", "warning");
      return;
    }

    if (!isValidEmail(email)) {
      Swal.fire("Hata", "Geçersiz e-posta adresi.", "error");
      return;
    }

    if (password !== rePassword) {
      Swal.fire("Hata", "Şifreler eşleşmiyor.", "error");
      return;
    }

    fetch('https://localhost:8443/dev/v1/user/doregister', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        surname,
        phone,
        email,
        address,
        avatar,
        password,
        rePassword
      })
    })
    .then(res => res.json())
    .then(response => {
      if (response.code === 200) {
        Swal.fire({
          title: 'Kayıt Başarılı!',
          text: 'Giriş sayfasına yönlendiriliyorsunuz.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        }).then(() => {
          window.location.href = "/login";
        });
      } else {
        Swal.fire('Hata!', response.message || "Bir hata oluştu.", 'error');
      }
    })
    .catch(error => {
      console.error('Kayıt hatası:', error);
      Swal.fire('Hata!', 'Sunucuya bağlanırken bir hata oluştu.', 'error');
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <span className="ik-logo">KAYIT OL</span>
        <div className="form-double-column">
          <div className="form-column">
            <div className="form-wrapper">
              <input type="text" placeholder="Ad" className="form-control" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div className="form-wrapper">
              <input type="text" placeholder="Soyad" className="form-control" value={surname} onChange={e => setSurname(e.target.value)} />
            </div>
            <div className="form-wrapper">
              <input type="text" placeholder="Telefon" className="form-control" value={phone} onChange={e => setPhone(e.target.value)} />
            </div>
            <div className="form-wrapper">
              <input type="text" placeholder="Email" className="form-control" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
          </div>
          <div className="form-column">
            <div className="form-wrapper">
              <input type="text" placeholder="Adres (isteğe bağlı)" className="form-control" value={address} onChange={e => setAddress(e.target.value)} />
            </div>
            <div className="form-wrapper">
              <input type="text" placeholder="Avatar URL (isteğe bağlı)" className="form-control" value={avatar} onChange={e => setAvatar(e.target.value)} />
            </div>
            <div className="form-wrapper password-wrapper" style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Şifre"
                className="form-control"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              <span
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "18px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  cursor: "pointer"
                }}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>
            <div className="form-wrapper password-wrapper" style={{ position: "relative" }}>
              <input
                type={showRePassword ? "text" : "password"}
                placeholder="Şifre Tekrar"
                className="form-control"
                value={rePassword}
                onChange={e => setRePassword(e.target.value)}
              />
              <span
                className="password-toggle"
                onClick={() => setShowRePassword(!showRePassword)}
                style={{
                  position: "absolute",
                  right: "18px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  cursor: "pointer"
                }}
              >
                {showRePassword ? "🙈" : "👁️"}
              </span>
            </div>
          </div>
        </div>
        <button type="button" onClick={register} className="auth-btn">Kayıt Ol</button>
        <p>Zaten hesabınız var mı? <a href="/login">Giriş Yap</a></p>
      </div>
    </div>
  );
};

export default Register;
