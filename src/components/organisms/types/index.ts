// Eğitmen Yönetimi için type tanımları

export interface Egitmen {
  id: number;
  name: string;
  surname: string;
  email: string;
  phone: string;
  address: string;
  avatar: string;
  branch?: string;
  birthDate?: string; // LocalDateTime format: YYYY-MM-DDTHH:mm:ss
  status?: string; // Backend'den geliyor ama kullanmıyoruz
}

export interface Education {
  id: number;
  educationName: string;
  categoryTitle: string;
  subTitle: string;
  price: number;
}

export interface TeacherEducation {
  educationName: string;
  price: number;
}

export interface ApiResponse<T> {
  message: string;
  code: number;
  data: T;
}

export interface TeacherFormData {
  name: string;
  surname: string;
  email: string;
  phone: string;
  address: string;
  avatar: string;
  password: string;
  rePassword: string;
  branch: string;
  birthDate: string;
}

export interface EditTeacherFormData {
  name: string;
  surname: string;
  email: string;
  phone: string;
  address: string;
  avatar: string;
  branch: string;
  birthDate: string;
}

export type NotificationType = 'success' | 'error';

export interface Notification {
  message: string;
  type: NotificationType;
}