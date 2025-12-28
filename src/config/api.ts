/**
 * API yapılandırma sabitleri
 */
const API_BASE_URL = 'http://192.168.0.11:8080';

export const API_ENDPOINTS = {
  BASE_URL: API_BASE_URL,
  AUTH_REGISTER: `${API_BASE_URL}/api/auth/register`,
  AUTH_VERIFY: `${API_BASE_URL}/api/auth/verify`,
  AUTH_LOGIN: `${API_BASE_URL}/api/auth/login`,
  AUTH_FORGOT_PASSWORD: `${API_BASE_URL}/api/auth/forgot-password`,
  AUTH_RESET_PASSWORD: `${API_BASE_URL}/api/auth/reset-password`,
};

export const API_CONFIG = {
  TIMEOUT: 10000,
  RETRY_COUNT: 3,
};
