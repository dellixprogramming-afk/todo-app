import { axiosInstance } from './axiosInstance';
import { AuthResponse, LoginCredentials, RegisterCredentials, User } from '../types';

export const register = async (data: RegisterCredentials): Promise<User> => {
  const response = await axiosInstance.post<User>('/register', data);
  return response.data;
};

export const login = async (data: LoginCredentials): Promise<AuthResponse> => {
  const response = await axiosInstance.post<AuthResponse>('/login', data);
  return response.data;
};

export const verifyProtected = async (): Promise<{ message: string; user_id: number }> => {
  const response = await axiosInstance.get('/protected');
  return response.data;
};
