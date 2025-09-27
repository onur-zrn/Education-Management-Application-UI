import React, { useState } from 'react'
import Swal from 'sweetalert2';
import { useNavigate, useSearchParams } from 'react-router-dom';

function RefreshPassword() {
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');

    const handlePasswordReset = () => {
        if (!password || !confirmPassword) {
            Swal.fire("Uyarı", "Lütfen tüm alanları doldurun.", "warning");
            return;
        }

        if (password !== confirmPassword) {
            Swal.fire("Uyarı", "Şifreler eşleşmiyor!", "warning");
            return;
        }

        if (!token) {
            Swal.fire("Uyarı", "Geçersiz şifre sıfırlama linki!", "warning");
            return;
        }

        fetch('https://localhost:8443/dev/v1/user/reset-password', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                token: token,
                newPassword: password
            })
        })
        .then(res => res.json())
        .then(response => {
            if (response.code === 200) {
                Swal.fire({
                    title: 'Başarılı!',
                    text: 'Şifreniz başarıyla güncellendi.',
                    icon: 'success'
                    
                }).then(() => {
                    navigate('/login'); 
                });
            } else {
                Swal.fire('HATA!', response.message, 'error');
            }
        })
        .catch(error => {
            console.error('Şifre sıfırlama hatası:', error);
            Swal.fire('HATA!', 'Sunucuya bağlanırken bir hata oluştu.', 'error');
        });
    }

    return (
        <div className="auth-container">
            <div className="auth-box">
               
                <span className="ik-logo">Şifre Yenile</span>        
                <div className="form-wrapper">
                    <input
                        type="password"
                        placeholder="Yeni Şifre"
                        className="form-control"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                </div>               
                <div className="form-wrapper">
                    <input
                        type="password"
                        placeholder="Şifreyi Tekrar Girin"
                        className="form-control"
                        value={confirmPassword}
                        onChange={e => setConfirmPassword(e.target.value)}
                    />
                </div>               
                <button 
                    type="button" 
                    onClick={handlePasswordReset} 
                    className="auth-btn"
                >
                    Şifreyi Yenile
                </button>
            </div>
        </div>
    )
}

export default RefreshPassword