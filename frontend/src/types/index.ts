export enum UserRole {
  ADMIN = 'ADMIN',
  CITY_MANAGER = 'CITY_MANAGER',
  GARBAGE_COLLECTOR = 'GARBAGE_COLLECTOR',
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
}

export enum DustbinStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  MAINTENANCE = 'MAINTENANCE',
  FULL = 'FULL',
}

export enum NotificationStatus {
  PENDING = 'PENDING',
  READ = 'READ',
  RESOLVED = 'RESOLVED',
}

export enum AreaStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum DeviceStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  OFFLINE = 'OFFLINE',
  MAINTENANCE = 'MAINTENANCE',
}

export interface User {
  id: number;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  areaId?: number;
  status: UserStatus;
}

export interface AuthResponse {
  token: string;
  email: string;
  name: string;
  role: UserRole;
  userId: number;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  phone?: string;
  role: UserRole;
  areaId?: number;
}

export interface Dustbin {
  id: number;
  location: string;
  coordinates?: string;
  areaId: number;
  areaName?: string;
  deviceId?: number;
  deviceIdString?: string;
  capacity: number;
  currentLevel: number;
  levelPercentage: number;
  status: DustbinStatus;
  lastUpdated: string;
  createdAt: string;
}

export interface Area {
  id: number;
  name: string;
  coordinates?: string;
  collectorId?: number;
  collectorName?: string;
  collectorEmail?: string;
  status: AreaStatus;
  createdAt: string;
  dustbinCount?: number;
}

export interface Notification {
  id: number;
  dustbinId: number;
  dustbinLocation: string;
  collectorId: number;
  collectorName: string;
  level: number;
  status: NotificationStatus;
  createdAt: string;
  resolvedAt?: string;
}

export interface CollectionLog {
  id: number;
  dustbinId: number;
  dustbinLocation: string;
  collectorId: number;
  collectorName: string;
  collectedAt: string;
  notes?: string;
  createdAt: string;
}

export interface IotDevice {
  id: number;
  deviceId: string;
  apiKey: string;
  status: DeviceStatus;
  lastSeen?: string;
  createdAt: string;
}


