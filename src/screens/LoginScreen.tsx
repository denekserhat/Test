// src/screens/LoginScreen.tsx
import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../App';
import {saveAuthToken} from '../utils/authStorage';
import {COLORS, FONTS} from '../constants/theme';
import LoginForm from '../components/auth/LoginForm';
import AnimatedBackground from '../components/animations/AnimatedBackground';
import SocialLoginButtons from '../components/auth/SocialLoginButtons';

type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Login'
>;

const LoginScreen = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const handleLogin = async (email: string, password: string) => {
    if (!email || !password) {
      Alert.alert('Hata', 'Lütfen email ve şifre alanlarını doldurunuz.');
      return;
    }

    try {
      setIsLoading(true);
      setLoginError(null);

      const response = await loginUser(email, password);

      if (!response.data || !response.data.token) {
        throw new Error('Token alınamadı');
      }

      await saveAuthToken(response.data.token);

      navigation.reset({
        index: 0,
        routes: [{name: 'MainTabs'}],
      });
    } catch (error) {
      let errorMessage = 'Bilinmeyen bir hata oluştu';

      if (error instanceof Error) {
        errorMessage = error.message;

        if (
          error.message.includes('abort') ||
          error.message.includes('network')
        ) {
          errorMessage =
            'Sunucuya bağlanılamadı. Lütfen internet bağlantınızı kontrol ediniz.';
        } else if (error.message.includes('Token')) {
          errorMessage = 'Oturum açma işlemi tamamlanamadı.';
        }
      }

      setLoginError(errorMessage);
      Alert.alert('Giriş Başarısız', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const navigateToForgotPassword = () => {
    navigation.navigate('ForgotPassword');
  };

  const navigateToRegister = () => {
    navigation.navigate('Register');
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <AnimatedBackground />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.formContainer}>
          <Text style={styles.headerText}>PuffyMate</Text>

          {loginError && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{loginError}</Text>
            </View>
          )}

          <LoginForm
            onSubmit={handleLogin}
            onForgotPassword={navigateToForgotPassword}
            isLoading={isLoading}
          />

          <View style={styles.orContainer}>
            <View style={styles.line} />
            <Text style={styles.orText}>veya</Text>
            <View style={styles.line} />
          </View>

          <SocialLoginButtons />

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Hesabınız yok mu?</Text>
            <TouchableOpacity onPress={navigateToRegister}>
              <Text style={styles.registerButtonText}>Kayıt Ol</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  keyboardAvoidingContainer: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    backgroundColor: 'transparent',
    padding: 20,
    justifyContent: 'center',
  },
  formContainer: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 12,
  },
  headerText: {
    fontFamily: FONTS.header,
    fontSize: 28,
    color: COLORS.primary,
    marginBottom: 30,
    alignSelf: 'center',
  },
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#DDD',
  },
  orText: {
    fontFamily: FONTS.regular,
    color: '#999',
    marginHorizontal: 10,
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerText: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  registerButtonText: {
    fontFamily: FONTS.header,
    fontSize: 14,
    color: COLORS.primary,
    marginLeft: 5,
  },
  errorContainer: {
    backgroundColor: 'rgba(255, 0, 0, 0.1)',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
  },
});

export default LoginScreen;
