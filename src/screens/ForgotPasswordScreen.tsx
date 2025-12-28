import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { authService } from '../services/authService';

type ForgotPasswordScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ForgotPassword'>;

const ForgotPasswordScreen = () => {
  const navigation = useNavigation<ForgotPasswordScreenNavigationProp>();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleForgotPassword = async () => {
    if (!email) {
      Alert.alert('Hata', 'Lütfen email adresinizi giriniz.');
      return;
    }

    try {
      setIsLoading(true);
      await authService.forgotPassword({ email });
      
      Alert.alert(
        'Başarılı',
        'Şifre sıfırlama bağlantısı email adresinize gönderildi.',
        [
          {
            text: 'Tamam',
            onPress: () => navigation.navigate('ResetPassword', { email })
          }
        ]
      );
    } catch (error) {
      console.error('Şifre sıfırlama hatası:', error);
      Alert.alert(
        'Hata',
        'Şifre sıfırlama işlemi sırasında bir hata oluştu. Lütfen tekrar deneyiniz.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.headerText}>Şifremi Unuttum</Text>
        
        <View style={styles.formContainer}>
          <Text style={styles.descriptionText}>
            Lütfen hesabınıza bağlı email adresinizi giriniz. Şifre sıfırlama bağlantısı bu adrese gönderilecektir.
          </Text>
          
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={COLORS.placeholder}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
          
          <TouchableOpacity 
            style={styles.button} 
            onPress={handleForgotPassword}
            disabled={isLoading}>
            {isLoading ? (
              <ActivityIndicator color="#FFF" size="small" />
            ) : (
              <Text style={styles.buttonText}>Şifre Sıfırlama Bağlantısı Gönder</Text>
            )}
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>Giriş Ekranına Dön</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const COLORS = {
  primary: '#6200EE',
  background: '#F5F5F5',
  textPrimary: '#333333',
  placeholder: '#AAAAAA',
};

const FONTS = {
  header: 'Helvetica-Bold',
  regular: 'Helvetica',
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    padding: 20,
    justifyContent: 'center',
  },
  formContainer: {
    width: '100%',
  },
  headerText: {
    fontFamily: FONTS.header,
    fontSize: 28,
    color: COLORS.primary,
    marginBottom: 20,
    alignSelf: 'center',
  },
  descriptionText: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 50,
    backgroundColor: '#FFF',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#DDD',
    fontFamily: FONTS.regular,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  button: {
    height: 50,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    fontFamily: FONTS.header,
    fontSize: 16,
    color: '#FFF',
  },
  backButton: {
    alignSelf: 'center',
  },
  backButtonText: {
    color: COLORS.primary,
    fontFamily: FONTS.regular,
    fontSize: 14,
  },
});

export default ForgotPasswordScreen; 