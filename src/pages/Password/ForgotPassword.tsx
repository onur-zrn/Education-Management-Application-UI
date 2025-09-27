import React, { useState } from 'react'
import Swal from 'sweetalert2';

function ForgotPassword() {
    const [email, setEmail] = useState('');
    
    function sendmail() {
        if (!email) {
            Swal.fire("Uyarı", "Email adresi boş olamaz.", "warning");
            return;
        }
        
        fetch(`https://localhost:8443/dev/v1/user/forgot-password?email=${encodeURIComponent(email)}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email })
        })
        .then(res => res.json())
        .then(response => {
            if (response.code === 200) {
                Swal.fire({
                    title: 'Başarılı!',
                    text: 'Lütfen e-posta adresinizi kontrol edin.',
                    icon: 'success'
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
                
                <span className="ik-logo">Email Doğrulama</span>        
                <div className="form-wrapper">
                    <input
                        type="text"
                        placeholder="Email"
                        className="form-control"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                </div>               
                <button type="button" onClick={sendmail} className="auth-btn">Gönder</button>
            </div>
        </div>
    )
}

export default ForgotPassword