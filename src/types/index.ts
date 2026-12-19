export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'user';
  company: string;
  bio: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  accessToken: string;
  user: UserProfile;
}

export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export interface NotificationItem {
  _id: string;
  title: string;
  message: string;
  type: NotificationType;
  recipientId: string;
  isRead: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
