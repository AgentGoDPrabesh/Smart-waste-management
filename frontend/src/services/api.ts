import axios from 'axios';
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  Dustbin,
  Area,
  Notification,
  CollectionLog,
  IotDevice,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:9090/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);
    return response.data;
  },
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    return response.data;
  },
};

export const dustbinApi = {
  getAll: async (areaId?: number, collectorId?: number): Promise<Dustbin[]> => {
    const params = new URLSearchParams();
    if (areaId) params.append('areaId', areaId.toString());
    if (collectorId) params.append('collectorId', collectorId.toString());
    const response = await apiClient.get<Dustbin[]>(`/dustbins?${params.toString()}`);
    return response.data;
  },
  getById: async (id: number): Promise<Dustbin> => {
    const response = await apiClient.get<Dustbin>(`/dustbins/${id}`);
    return response.data;
  },
  create: async (data: Partial<Dustbin>): Promise<Dustbin> => {
    const response = await apiClient.post<Dustbin>('/dustbins', data);
    return response.data;
  },
  update: async (id: number, data: Partial<Dustbin>): Promise<Dustbin> => {
    const response = await apiClient.put<Dustbin>(`/dustbins/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/dustbins/${id}`);
  },
};

export const areaApi = {
  getAll: async (): Promise<Area[]> => {
    const response = await apiClient.get<Area[]>('/areas');
    return response.data;
  },
  getById: async (id: number): Promise<Area> => {
    const response = await apiClient.get<Area>(`/areas/${id}`);
    return response.data;
  },
  create: async (data: Partial<Area>): Promise<Area> => {
    const response = await apiClient.post<Area>('/areas', data);
    return response.data;
  },
  update: async (id: number, data: Partial<Area>): Promise<Area> => {
    const response = await apiClient.put<Area>(`/areas/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/areas/${id}`);
  },
};

export const notificationApi = {
  getAll: async (collectorId?: number): Promise<Notification[]> => {
    const params = collectorId ? `?collectorId=${collectorId}` : '';
    const response = await apiClient.get<Notification[]>(`/notifications${params}`);
    return response.data;
  },
  getPending: async (collectorId?: number): Promise<Notification[]> => {
    const params = collectorId ? `?collectorId=${collectorId}` : '';
    const response = await apiClient.get<Notification[]>(`/notifications/pending${params}`);
    return response.data;
  },
  markAsRead: async (id: number): Promise<Notification> => {
    const response = await apiClient.put<Notification>(`/notifications/${id}/read`);
    return response.data;
  },
  markAsResolved: async (id: number): Promise<Notification> => {
    const response = await apiClient.put<Notification>(`/notifications/${id}/resolve`);
    return response.data;
  },
};

export const collectionLogApi = {
  getAll: async (collectorId?: number, startDate?: string, endDate?: string): Promise<CollectionLog[]> => {
    const params = new URLSearchParams();
    if (collectorId) params.append('collectorId', collectorId.toString());
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    const response = await apiClient.get<CollectionLog[]>(`/collection-logs?${params.toString()}`);
    return response.data;
  },
  create: async (dustbinId: number, collectorId: number, notes?: string): Promise<CollectionLog> => {
    const response = await apiClient.post<CollectionLog>('/collection-logs', {
      dustbinId,
      collectorId,
      notes,
    });
    return response.data;
  },
};

export const iotApi = {
  registerDevice: async (deviceId: string): Promise<{ deviceId: string; apiKey: string }> => {
    const response = await apiClient.post<{ deviceId: string; apiKey: string }>('/iot/register', { deviceId });
    return response.data;
  },
  getAllDevices: async (): Promise<IotDevice[]> => {
    const response = await apiClient.get<IotDevice[]>('/iot/devices');
    return response.data;
  },
  getDeviceById: async (id: number): Promise<IotDevice> => {
    const response = await apiClient.get<IotDevice>(`/iot/devices/${id}`);
    return response.data;
  },
  updateDeviceStatus: async (id: number, status: string): Promise<IotDevice> => {
    const response = await apiClient.put<IotDevice>(`/iot/devices/${id}/status`, { status });
    return response.data;
  },
};


