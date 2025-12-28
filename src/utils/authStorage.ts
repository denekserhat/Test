import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTH_TOKEN_KEY = 'auth_token';

// Token kaydetme işlemi
export const saveAuthToken = async (token: string): Promise<boolean> => {
  if (!token) {
    console.warn('Kaydedilecek token değeri boş');
    return false;
  }
  
  try {
    await AsyncStorage.setItem(AUTH_TOKEN_KEY, token);
    // Doğrulama - başarıyla kaydedildiğinden emin olmak için tekrar okuyun
    const savedToken = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
    return savedToken === token;
  } catch (error) {
    console.error('Token kaydedilemedi:', error);
    return false;
  }
};

export const getAuthToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(AUTH_TOKEN_KEY);
  } catch (error) {
    console.error('Token alınamadı:', error);
    return null;
  }
};

export const removeAuthToken = async (): Promise<boolean> => {
  try {
    await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
    // Silme işleminin başarılı olduğunu doğrulayın
    const token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
    return token === null;
  } catch (error) {
    console.error('Token silinemedi:', error);
    return false;
  }
};

export const isAuthenticated = async (): Promise<boolean> => {
  const token = await getAuthToken();
  return !!token;
}; 