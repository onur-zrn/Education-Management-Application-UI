# Eğitmen Yönetimi Component Yapısı

Bu klasör eğitmen yönetimi sisteminin modüler component yapısını içerir.

## 📁 Klasör Yapısı

```
organisms/
├── EgitmenYonetimi.tsx          # Ana koordinatör component
├── EgitmenYonetimi.css          # Ana stiller ve genel CSS
├── README.md                    # Bu dosya
├── types/
│   └── index.ts                 # TypeScript type tanımları
└── components/
    ├── TeacherForm/
    │   ├── TeacherForm.tsx      # Eğitmen ekleme/düzenleme formu
    │   └── TeacherForm.css      # Form stilleri
    ├── TeacherList/
    │   ├── TeacherList.tsx      # Eğitmen listesi tablosu
    │   └── TeacherList.css      # Tablo stilleri
    ├── TeacherEducationPanel/
    │   ├── TeacherEducationPanel.tsx  # Eğitmen eğitimleri modal paneli
    │   └── TeacherEducationPanel.css  # Modal stilleri
    └── EducationAssignmentPanel/
        ├── EducationAssignmentPanel.tsx  # Eğitim atama paneli
        └── EducationAssignmentPanel.css  # Atama paneli stilleri
```

## 🧩 Component'lar

### 1. **EgitmenYonetimi.tsx** (Ana Component)
- Tüm state management'ı yapar
- API çağrılarını koordine eder
- Alt component'lere props geçirir
- **Sorumluluklar:**
  - Eğitmen verilerini yönetme
  - Form state'lerini kontrol etme
  - API entegrasyonu
  - Notification sistemi

### 2. **TeacherForm** (Form Component)
- Eğitmen ekleme ve düzenleme formları
- Form validasyonu UI'ı
- **Props:**
  - `showAddForm`, `addFormData`, `editingTeacher`
  - Form handler fonksiyonları
  - Loading state'leri

### 3. **TeacherList** (Liste Component)
- Eğitmen listesi tablosu
- Action butonları (düzenle, sil, onayla, vb.)
- Responsive tablo tasarımı
- **Props:**
  - `teachers`, `actionLoading`
  - Event handler fonksiyonları

### 4. **TeacherEducationPanel** (Modal Component)
- Eğitmen eğitimlerini modal'da gösterir
- Eğitim çıkarma işlemleri
- ESC tuşu ve overlay click ile kapatma
- **Props:**
  - `selectedTeacher`, `teacherEducations`
  - Modal control fonksiyonları

### 5. **EducationAssignmentPanel** (Panel Component)
- Eğitim atama formu
- Dropdown seçimleri
- Durum bilgisi gösterimi
- **Props:**
  - `teachers`, `educations`, `selected*`
  - Assignment handler fonksiyonları

## 🎨 CSS Organizasyonu

### Ana CSS (EgitmenYonetimi.css)
- Global stiller (button, notification, layout)
- Utilities (margin, padding, text-align)
- Dark mode desteği

### Component-Specific CSS
- Her component kendi CSS dosyasına sahip
- BEM metodolojisi kullanılmış
- Responsive design
- Accessibility friendly

## 📋 Type Definitions (types/index.ts)

```typescript
// Ana tipler
export interface Egitmen { ... }
export interface Education { ... }
export interface TeacherEducation { ... }

// Form tipler
export interface TeacherFormData { ... }
export interface EditTeacherFormData { ... }

// API tipler
export interface ApiResponse<T> { ... }
export interface Notification { ... }
```

## 🔄 Data Flow

```
EgitmenYonetimi (State Management)
    ↓ props
┌─ TeacherForm (Forms)
├─ TeacherList (Display)
├─ EducationAssignmentPanel (Assignment)
└─ TeacherEducationPanel (Modal)
    ↑ events
EgitmenYonetimi (Event Handlers)
```

## 🚀 Özellikler

### ✅ Modüler Yapı
- Her component tek bir sorumluluğa sahip
- Yeniden kullanılabilir
- Test edilebilir

### ✅ Responsive Design
- Mobile-first yaklaşım
- Tüm ekran boyutlarında çalışır
- Touch-friendly interface

### ✅ Accessibility
- Keyboard navigation
- Screen reader uyumlu
- WCAG guidelines

### ✅ Performance
- Optimized re-renders
- Lazy loading hazır
- Memory leak prevention

## 🛠️ Geliştirme

### Yeni Component Eklemek
1. `components/` altında yeni klasör oluştur
2. Component ve CSS dosyalarını ekle
3. `EgitmenYonetimi.tsx`'da import et
4. Gerekli props'ları tanımla

### Stil Güncellemeleri
- Component-specific stiller → Kendi CSS dosyası
- Global stiller → Ana CSS dosyası
- Yeni utility class'lar → Ana CSS dosyası

### Type Güncellemeleri
- Yeni tipler → `types/index.ts`
- Existing type'lara prop ekleme → Aynı dosya
- Component-specific interface'ler → Component dosyası

## 🔗 API Endpoints

```typescript
// Eğitmen İşlemleri
GET    /dev/v1/teacher/get-all-teacher
POST   /dev/v1/teacher/add-teacher
PUT    /dev/v1/teacher/update-teacher/:id
PUT    /dev/v1/teacher/approve-teacher/:id
PUT    /dev/v1/teacher/reject-teacher/:id
DELETE /dev/v1/teacher/delete-teacher/:id

// Eğitim İşlemleri
GET    /dev/v1/education/all-education
GET    /dev/v1/teacher/get-educations-by-teacher/:id
POST   /dev/v1/teacher/assign-education-to-teacher/:teacherId/:educationId
DELETE /dev/v1/teacher/remove-education-to-teacher/:teacherId/:educationId
```

## 🎯 Future Improvements

- [ ] Virtualized scrolling için uzun listeler
- [ ] Drag & drop ile eğitim atama
- [ ] Bulk operations
- [ ] Export/Import functionality
- [ ] Advanced filtering ve sorting