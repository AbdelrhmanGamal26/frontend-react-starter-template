import axios, { AxiosError } from 'axios';
import type { AxiosInstance, AxiosResponse } from 'axios';
import { toast } from 'sonner';

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_FSE_BASE_API_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

const onResponse = (response: AxiosResponse) => response.data;

const onResponseError = async (error: AxiosError) => {
  // Request was cancelled
  if (axios.isCancel(error)) return;

  if (error.response?.status === 401) {
    toast.error('Unauthorized - maybe redirect to login?');
  } else {
    const data = error.response?.data as { message?: string; error?: string } | undefined;
    const errorMessage = data?.message || data?.error || 'Something went wrong!, please try again.';

    toast.error(errorMessage);
  }

  return Promise.reject(error);
};

api.interceptors.response.use(onResponse, onResponseError);

export default api;
