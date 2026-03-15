import { apiClient } from './client';
import EncryptedStorage from 'react-native-encrypted-storage';

export const authApi = {
  login: async (email: string, password: string):Promise<{accessToken: string, refreshToken: string, user: any}> => {
    const { data } = await apiClient.post('/auth/login', { email, password });
    await EncryptedStorage.setItem('access_token', data.accessToken);
    await EncryptedStorage.setItem('refresh_token', data.refreshToken);
    return data;
  },
  logout: async () => {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      // ignore
    }
    await EncryptedStorage.removeItem('access_token');
    await EncryptedStorage.removeItem('refresh_token');
  }
};
