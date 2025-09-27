import React, { useState } from 'react';
import { Send, Plus, X, Mail, AlertCircle, CheckCircle, Users, Eye, EyeOff, Sparkles, Zap } from 'lucide-react';
import Notification from '../atoms/Notification';
import './EmailSender.css';
import '../atoms/Notification.css';

interface EmailFormData {
  to: string[];
  cc: string[];
  bcc: string[];
  subject: string;
  content: string;
  isHtml: boolean;
  priority: number;
}

interface ValidationErrors {
  to?: string;
  subject?: string;
  content?: string;
  general?: string;
}

const EmailSender = () => {
  const [formData, setFormData] = useState<EmailFormData>({
    to: [''],
    cc: [],
    bcc: [],
    subject: '',
    content: '',
    isHtml: true,
    priority: 2
  });

  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{type: 'success' | 'error' | '', text: string, isVisible: boolean}>({
    type: '', 
    text: '', 
    isVisible: false
  });
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});

  // Show notification helper
  const showNotification = (type: 'success' | 'error', text: string) => {
    setNotification({ type, text, isVisible: true });
  };

  // Close notification helper
  const closeNotification = () => {
    setNotification(prev => ({ ...prev, isVisible: false }));
  };

  // Email validation helper
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  // Form validation
  const validateForm = (): boolean => {
    const errors: ValidationErrors = {};
    
    // Validate TO field
    const validToEmails = formData.to.filter(email => email.trim() !== '');
    if (validToEmails.length === 0) {
      errors.to = 'En az bir alıcı e-posta adresi gereklidir';
    } else {
      const invalidToEmails = validToEmails.filter(email => !isValidEmail(email));
      if (invalidToEmails.length > 0) {
        errors.to = 'Geçersiz e-posta adresleri var';
      }
    }

    // Validate CC emails
    const validCcEmails = formData.cc.filter(email => email.trim() !== '');
    if (validCcEmails.length > 0) {
      const invalidCcEmails = validCcEmails.filter(email => !isValidEmail(email));
      if (invalidCcEmails.length > 0) {
        errors.general = 'CC alanında geçersiz e-posta adresleri var';
      }
    }

    // Validate BCC emails
    const validBccEmails = formData.bcc.filter(email => email.trim() !== '');
    if (validBccEmails.length > 0) {
      const invalidBccEmails = validBccEmails.filter(email => !isValidEmail(email));
      if (invalidBccEmails.length > 0) {
        errors.general = 'BCC alanında geçersiz e-posta adresleri var';
      }
    }

    // Validate subject
    if (!formData.subject.trim()) {
      errors.subject = 'Konu alanı boş bırakılamaz';
    }

    // Validate content
    if (!formData.content.trim()) {
      errors.content = 'İçerik alanı boş bırakılamaz';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const addEmailField = (field: keyof Pick<EmailFormData, 'to' | 'cc' | 'bcc'>) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
    // Clear validation errors when adding new field
    setValidationErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const removeEmailField = (field: keyof Pick<EmailFormData, 'to' | 'cc' | 'bcc'>, index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const updateEmailField = (field: keyof Pick<EmailFormData, 'to' | 'cc' | 'bcc'>, index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((email, i) => i === index ? value : email)
    }));
    // Clear validation errors when user starts typing
    setValidationErrors(prev => ({ ...prev, [field]: undefined, general: undefined }));
  };

  const handleInputChange = (field: keyof EmailFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear validation errors when user starts typing
    setValidationErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async () => {
    // Clear previous notifications and errors
    closeNotification();
    setValidationErrors({});

    // Validate form
    if (!validateForm()) {
      showNotification('error', 'Lütfen form hatalarını düzeltin');
      return;
    }

    setIsLoading(true);

    try {
      // Prepare data for API
      const cleanData = {
        to: formData.to.filter(email => email.trim() !== ''),
        cc: formData.cc.filter(email => email.trim() !== ''),
        bcc: formData.bcc.filter(email => email.trim() !== ''),
        subject: formData.subject.trim(),
        content: formData.content.trim(),
        isHtml: formData.isHtml,
        priority: formData.priority
      };

      console.log('Gönderilen veri:', cleanData);

      // Make API call
      const response = await fetch('https://localhost:8443/dev/v1/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cleanData),
      });

      if (response.ok) {
        const result = await response.json();
        showNotification('success', '🎉 E-posta başarıyla gönderildi!');
        
        // Reset form
        setFormData({
          to: [''],
          cc: [],
          bcc: [],
          subject: '',
          content: '',
          isHtml: true,
          priority: 2
        });
      } else {
        // Handle different error status codes
        let errorMessage = '❌ E-posta gönderilemedi. Tekrar deneyiniz.';
        
        if (response.status === 400) {
          try {
            const errorData = await response.json();
            if (errorData.message) {
              errorMessage = `❌ ${errorData.message}`;
            }
            if (errorData.errors) {
              // Handle field-specific errors from backend
              const backendErrors: ValidationErrors = {};
              errorData.errors.forEach((error: any) => {
                if (error.field === 'to') backendErrors.to = error.message;
                if (error.field === 'subject') backendErrors.subject = error.message;
                if (error.field === 'content') backendErrors.content = error.message;
                if (!error.field) backendErrors.general = error.message;
              });
              setValidationErrors(backendErrors);
            }
          } catch {
            // If JSON parsing fails, use default message
          }
        } else if (response.status === 401) {
          errorMessage = '❌ Yetkilendirme hatası. Lütfen giriş yapın.';
        } else if (response.status === 403) {
          errorMessage = '❌ Bu işlem için yetkiniz bulunmuyor.';
        } else if (response.status === 429) {
          errorMessage = '❌ Çok fazla istek gönderdiniz. Lütfen bekleyin.';
        } else if (response.status >= 500) {
          errorMessage = '❌ Sunucu hatası. Lütfen daha sonra tekrar deneyin.';
        }
        
        showNotification('error', errorMessage);
      }
    } catch (error) {
      console.error('API Error:', error);
      
      if (error instanceof TypeError && error.message.includes('fetch')) {
        showNotification('error', '❌ Sunucuya bağlanılamadı. İnternet bağlantınızı kontrol edin.');
      } else {
        showNotification('error', '❌ Beklenmeyen bir hata oluştu. Tekrar deneyiniz.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const priorityOptions = [
    { value: 1, label: 'Yüksek', icon: '🔴', color: 'high' },
    { value: 2, label: 'Normal', icon: '🟡', color: 'normal' },
    { value: 3, label: 'Düşük', icon: '🟢', color: 'low' }
  ];

  const renderEmailFields = (field: keyof Pick<EmailFormData, 'to' | 'cc' | 'bcc'>, label: string, icon: React.ReactNode, required = false) => (
    <div className="email-field-group">
      <div className="field-header">
        <label className="field-label">
          {icon}
          <span>{label}</span>
          {required && <span className="required">*</span>}
        </label>
        <button
          type="button"
          onClick={() => addEmailField(field)}
          className="add-button"
        >
          <Plus size={14} />
          <span>Ekle</span>
        </button>
      </div>
      
      <div className="email-inputs">
        {formData[field].map((email, index) => (
          <div key={index} className="email-input-row">
            <div className="input-wrapper">
              <Mail className="input-icon" size={16} />
              <input
                type="email"
                value={email}
                onChange={(e) => updateEmailField(field, index, e.target.value)}
                placeholder="ornek@email.com"
                className={`email-input ${validationErrors[field] ? 'error' : ''}`}
                required={field === 'to' && index === 0}
              />
            </div>
            {(formData[field].length > 1 || field !== 'to') && (
              <button
                type="button"
                onClick={() => removeEmailField(field, index)}
                className="remove-button"
              >
                <X size={16} />
              </button>
            )}
          </div>
        ))}
      </div>
      
      {validationErrors[field] && (
        <div className="field-error">
          <AlertCircle size={16} />
          <span>{validationErrors[field]}</span>
        </div>
      )}
    </div>
  );

  const isFormValid = () => {
    const hasValidTo = formData.to.some(email => email.trim() !== '');
    const hasSubject = formData.subject.trim() !== '';
    const hasContent = formData.content.trim() !== '';
    return hasValidTo && hasSubject && hasContent;
  };

  return (
    <div className="email-sender">
      {/* Notification Component */}
      <Notification 
        type={notification.type as 'success' | 'error'}
        message={notification.text}
        isVisible={notification.isVisible}
        onClose={closeNotification}
      />

      {/* Background Animation */}
      <div className="background-animation">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>

      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="header-icon">
            <Mail size={32} />
            <Sparkles className="sparkle" size={16} />
          </div>
          <h1 className="header-title">E-posta Gönder</h1>
          <p className="header-subtitle">Modern ve profesyonel e-posta gönderim platformu</p>
        </header>

        {/* General Validation Error */}
        {validationErrors.general && (
          <div className="alert alert-error">
            <div className="alert-icon">
              <AlertCircle size={20} />
            </div>
            <span className="alert-text">❌ {validationErrors.general}</span>
          </div>
        )}

        {/* Main Form */}
        <div className="form-card">
          <div className="form-header">
            <div className="form-header-bg"></div>
            <div className="form-header-content">
              <Send size={24} />
              <div>
                <h2>Yeni E-posta Oluştur</h2>
                <p>Tüm bilgileri doldurun ve e-postanızı gönderin</p>
              </div>
            </div>
          </div>

          <div className="form-body">
            {/* Recipients Section */}
            <section className="section">
              <div className="section-title">
                <Users size={20} />
                <span>Alıcılar</span>
              </div>

              {/* TO Field */}
              {renderEmailFields('to', 'Alıcılar (TO)', <Users size={16} />, true)}

              <div className="divider"></div>

              {/* CC & BCC Row */}
              <div className="cc-bcc-row">
                <div className="cc-section">
                  <div className="optional-header">
                    <div className="optional-label">
                      <Eye size={16} />
                      <span>CC (Kopya)</span>
                      <span className="optional-badge">İsteğe bağlı</span>
                    </div>
                    {formData.cc.length === 0 && (
                      <button
                        type="button"
                        onClick={() => addEmailField('cc')}
                        className="optional-add-button cc-button"
                      >
                        <Plus size={12} />
                        <span>CC Ekle</span>
                      </button>
                    )}
                  </div>
                  {formData.cc.length > 0 && renderEmailFields('cc', '', <></>, false)}
                </div>

                <div className="bcc-section">
                  <div className="optional-header">
                    <div className="optional-label">
                      <EyeOff size={16} />
                      <span>BCC (Gizli)</span>
                      <span className="optional-badge">İsteğe bağlı</span>
                    </div>
                    {formData.bcc.length === 0 && (
                      <button
                        type="button"
                        onClick={() => addEmailField('bcc')}
                        className="optional-add-button bcc-button"
                      >
                        <Plus size={12} />
                        <span>BCC Ekle</span>
                      </button>
                    )}
                  </div>
                  {formData.bcc.length > 0 && renderEmailFields('bcc', '', <></>, false)}
                </div>
              </div>
            </section>

            <div className="divider"></div>

            {/* Subject Section */}
            <section className="section">
              <div className="section-title">
                <Mail size={20} />
                <span>Konu</span>
              </div>
              <div className="input-wrapper">
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  placeholder="E-posta konusunu yazınız..."
                  className={`subject-input ${validationErrors.subject ? 'error' : ''}`}
                  required
                />
              </div>
              {validationErrors.subject && (
                <div className="field-error">
                  <AlertCircle size={16} />
                  <span>{validationErrors.subject}</span>
                </div>
              )}
            </section>

            <div className="divider"></div>

            {/* Options Section */}
            <section className="section">
              <div className="section-title">
                <Zap size={20} />
                <span>Seçenekler</span>
              </div>

              <div className="options-grid">
                {/* Priority */}
                <div className="option-group">
                  <label className="option-label">Öncelik Seviyesi</label>
                  <div className="priority-options">
                    {priorityOptions.map(option => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setFormData(prev => ({...prev, priority: option.value}))}
                        className={`priority-button ${formData.priority === option.value ? `active ${option.color}` : ''}`}
                      >
                        <span className="priority-icon">{option.icon}</span>
                        <span className="priority-text">{option.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* HTML Toggle */}
                <div className="option-group">
                  <label className="option-label">Format Ayarları</label>
                  <div className="toggle-container">
                    <div
                      className="toggle-wrapper"
                      onClick={() => setFormData(prev => ({...prev, isHtml: !prev.isHtml}))}
                    >
                      <div className={`toggle ${formData.isHtml ? 'active' : ''}`}>
                        <div className="toggle-slider"></div>
                      </div>
                      <div className="toggle-label">
                        <span>HTML formatında gönder</span>
                        <small>Zengin içerik desteği için</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div className="divider"></div>

            {/* Content Section */}
            <section className="section">
              <div className="section-title">
                <Sparkles size={20} />
                <span>İçerik</span>
              </div>
              <div className="content-wrapper">
                <textarea
                  value={formData.content}
                  onChange={(e) => handleInputChange('content', e.target.value)}
                  placeholder={formData.isHtml ? 
                    "HTML içeriğinizi buraya yazın...\n\nÖrnek:\n<h1>Başlık</h1>\n<p>Bu bir <strong>örnek</strong> e-postadır.</p>" :
                    "E-posta içeriğinizi buraya yazın..."
                  }
                  className={`content-textarea ${validationErrors.content ? 'error' : ''}`}
                  rows={10}
                  required
                />
                <div className="content-badge">
                  {formData.isHtml ? '🎨 HTML' : '📝 Metin'}
                </div>
              </div>
              {validationErrors.content && (
                <div className="field-error">
                  <AlertCircle size={16} />
                  <span>{validationErrors.content}</span>
                </div>
              )}
            </section>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isLoading || !isFormValid()}
              className={`submit-button ${isLoading || !isFormValid() ? 'disabled' : 'active'}`}
            >
              {isLoading ? (
                <>
                  <div className="spinner"></div>
                  <span>Gönderiliyor...</span>
                </>
              ) : (
                <>
                  <Send size={20} />
                  <span>E-posta Gönder</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Info Section */}
        <div className="info-section">
          <div className="info-header">
            <AlertCircle size={24} />
            <h3>Bilgilendirme</h3>
          </div>
          <div className="info-grid">
            <div className="info-item">
              <div className="info-icon to-icon">
                <Users size={16} />
              </div>
              <div className="info-content">
                <strong>TO (Alıcı)</strong>
                <span>Ana alıcılar - herkese görünür</span>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon cc-icon">
                <Eye size={16} />
              </div>
              <div className="info-content">
                <strong>CC (Kopya)</strong>
                <span>Bilgilendirme - herkese görünür</span>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon bcc-icon">
                <EyeOff size={16} />
              </div>
              <div className="info-content">
                <strong>BCC (Gizli)</strong>
                <span>Gizli alıcılar - kimse göremez</span>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon html-icon">
                <Sparkles size={16} />
              </div>
              <div className="info-content">
                <strong>HTML Format</strong>
                <span>Zengin içerik ve stil desteği</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailSender;