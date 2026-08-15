export type UserRole = 'STUDENT' | 'SCHOOL_ADMIN' | 'SYSTEM_ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  schoolId?: string;
  registrationNumber?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiStatus {
  success: boolean;
  message?: string;
}
