import { API_ENDPOINTS, API_CONFIG } from '../config/api';
import { saveAuthToken, getAuthToken, removeAuthToken } from '../utils/authStorage';

// ============ TİP TANIMLARI ============
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  code: string;
  newPassword: string;
}

export interface VerifyEmailRequest {
  email: string;
  code: string;
}

export interface AuthUser {
  id: number;
  email: string;
  name: string;
}

export interface AuthResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
}

export interface LoginResponse extends AuthResponse<{ token: string; user?: AuthUser }> {}

// ============ AUTH SERVİSİ SINIFI ============
class AuthService {
  /**
   * Generic HTTP istek fonksiyonu
   */
  private async request<T>(
    endpoint: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    payload?: any
  ): Promise<T> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(
        () => controller.abort(),
        API_CONFIG.TIMEOUT
      );

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      };

      // Token varsa Authorization header'ına ekle
      const token = await getAuthToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const config: RequestInit = {
        method,
        headers,
        signal: controller.signal,
      };

      if (payload && (method === 'POST' || method === 'PUT')) {
        config.body = JSON.stringify(payload);
      }

      const response = await fetch(`${API_ENDPOINTS.BASE_URL}${endpoint}`, config);
      clearTimeout(timeoutId);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `API Hatası: ${response.status}`);
      }

      return data as T;
    } catch (error: any) {
      console.error(`[AuthService] ${endpoint} isteği başarısız:`, error.message);
      throw error;
    }
  }

  /**
   * Kullanıcı girişi
   */
  async login(payload: LoginRequest): Promise<LoginResponse> {
    try {
      const response = await this.request<LoginResponse>(
        '/auth/login',
        'POST',
        payload
      );

      // Token kaydedilmesi
      if (response.data?.token) {
        await saveAuthToken(response.data.token);
      }

      return {
        success: true,
        message: response.message || 'Giriş başarılı',
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.message || 'Giriş sırasında hata oluştu',
      };
    }
  }

  /**
   * Kullanıcı kaydı
   */
  async register(payload: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await this.request<AuthResponse>(
        '/auth/register',
        'POST',
        payload
      );

      return {
        success: true,
        message: response.message || 'Kayıt başarılı',
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.message || 'Kayıt sırasında hata oluştu',
      };
    }
  }

  /**
   * Email doğrulaması kodu gönder
   */
  async sendEmailConfirmation(email: string): Promise<AuthResponse> {
    try {
      const response = await this.request<AuthResponse>(
        '/auth/send-confirmation',
        'POST',
        { email }
      );

      return {
        success: true,
        message: response.message || 'Doğrulama kodu gönderildi',
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.message || 'Doğrulama kodu gönderilemedi',
      };
    }
  }

  /**
   * Email adresini doğrula
   */
  async confirmEmail(payload: VerifyEmailRequest): Promise<AuthResponse> {
    try {
      const response = await this.request<AuthResponse>(
        '/auth/confirm-email',
        'POST',
        payload
      );

      return {
        success: true,
        message: response.message || 'Email doğrulandı',
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.message || 'Email doğrulaması başarısız',
      };
    }
  }

  /**
   * Şifre sıfırlama işlemi başlat
   */
  async forgotPassword(payload: ForgotPasswordRequest): Promise<AuthResponse> {
    try {
      const response = await this.request<AuthResponse>(
        '/auth/forgot-password',
        'POST',
        payload
      );

      return {
        success: true,
        message: response.message || 'Şifre sıfırlama bağlantısı gönderildi',
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.message || 'Şifre sıfırlama işlemi başarısız',
      };
    }
  }

  /**
   * Şifreyi yeni şifreyle değiştir
   */
  async resetPassword(payload: ResetPasswordRequest): Promise<AuthResponse> {
    try {
      const response = await this.request<AuthResponse>(
        '/auth/reset-password',
        'POST',
        payload
      );

      return {
        success: true,
        message: response.message || 'Şifre başarıyla değiştirildi',
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.message || 'Şifre değiştirilemedi',
      };
    }
  }

  /**
   * Oturumdan çık
   */
  async logout(): Promise<void> {
    await removeAuthToken();
  }

  /**
   * Token geçerliliğini kontrol et
   */
  async validateToken(): Promise<boolean> {
    const token = await getAuthToken();
    return !!token;
  }
}

// ============ SINGLETON EXPORT ============
export const authService = new AuthService();
