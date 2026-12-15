import axiosClient from './axiosClient.js';

export const authApi = {
  async login(credentials) {
    const { data } = await axiosClient.post('/auth/login', credentials);
    return data;
  },

  async me() {
    try {
      const { data } = await axiosClient.get('/users/me');
      return data;
    } catch (error) {
      // The NestJS backend in this workspace exposes the same identity at /auth/me.
      if (error?.response?.status !== 404) throw error;
      const { data } = await axiosClient.get('/auth/me');
      return data;
    }
  },
};
