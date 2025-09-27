import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import './Login.css'; // CSS dosyasını içe aktarın

const setUserInfo = (userId: string, token: string) => {
  localStorage.setItem('userId', userId);
  localStorage.setItem('token', token);
};

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const showAlert = (message: string) => {
    alert(message);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = (document.getElementById('email') as HTMLInputElement).value;
    const password = (document.getElementById('password') as HTMLInputElement).value;

    try {
      const response = await fetch('https://localhost:8443/dev/v1/user/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const result = await response.json();
      if (result.code === 200) {
        console.log("Gelen login response:", result.data);
        const token = result.data.token || result.data.accessToken;
        const userId = result.data.userId || result.data.id; // Backend'den gelen doğru anahtarı kullan
        localStorage.setItem('token', token);
        localStorage.setItem('userId', userId);
        Swal.fire({
          title: 'Giriş Başarılı!',
          text: 'Ana sayfaya yönlendiriliyorsunuz.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        }).then(() => {
          navigate('/');
        });
      } else {
        Swal.fire('Hata!', result.message || 'Giriş başarısız.', 'error');
      }
    } catch (error) {
      Swal.fire('Hata!', 'Sunucuya bağlanırken bir hata oluştu.', 'error');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>Hoş Geldiniz</h1>
          <p>Hesabınıza giriş yapın</p>
        </div>

        <form id="loginForm" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">E-posta</label>
            <input type="email" id="email" name="email" placeholder="ornek@email.com" required />
          </div>

          <div className="form-group">
            <label htmlFor="password">Şifre</label>
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              placeholder="Şifrenizi girin"
              required
            />
            <span
              className="password-toggle"
              style={{ cursor: 'pointer' }}
              onClick={togglePassword}
              role="button"
              tabIndex={0}
              aria-label="Şifreyi göster/gizle"
            >
              👁️
            </span>
          </div>

          <div className="checkbox-group">
            <input type="checkbox" id="remember" name="remember" />
            <label htmlFor="remember">Beni hatırla</label>
          </div>

          <div className="forgot-password" style={{ display: 'flex', gap: '20px' }}>
            <Link to="/forgot-password">
              Şifremi unuttum
            </Link>
            <Link to="/refresh-password">
              Şifre yenile
            </Link>
          </div>

          <button type="submit" className="login-btn">Giriş Yap</button>
        </form>

        <div className="divider">
          <span>veya</span>
        </div>

        <div className="social-login">
          <button
            className="social-btn"
            type="button"
            onClick={() => showAlert('Google ile giriş...')}
          >
            📧 Google
          </button>
          <button
            className="social-btn"
            type="button"
            onClick={() => showAlert('Facebook ile giriş...')}
          >
            📘 Facebook
          </button>
        </div>

        <div className="signup-link">
          Hesabınız yok mu?{' '}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigate('/register');
            }}
          >
            Kayıt Ol
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;
