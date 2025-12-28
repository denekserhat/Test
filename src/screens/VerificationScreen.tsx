// src/screens/VerificationScreen.tsx
import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../App';

type VerificationScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Verification'>;
  route: RouteProp<RootStackParamList, 'Verification'>;
};

const VerificationScreen = ({ navigation, route }: VerificationScreenProps) => {
  const [code, setCode] = useState('');
  const { email } = route.params;

  const handleVerification = async () => {
    if (code.length !== 6) {
      Alert.alert('Hata', 'Lütfen 6 haneli doğrulama kodunu giriniz!');
      return;
    }

    try {
      const response = await fetch('http://192.168.0.11:8080/api/auth/confirm-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          code: code,
        }),
      });

      if (!response.ok) {
        throw new Error('API hatası: ' + response.status);
      }

      Alert.alert('Başarılı', 'Email adresiniz başarıyla doğrulandı!');
      navigation.navigate('Login');
    } catch (error) {
      console.error(error);
      Alert.alert('Hata', 'Doğrulama sırasında bir hata oluştu!');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Email Doğrulama</Text>
      <Text style={styles.subText}>
        {email} adresine gönderilen 6 haneli doğrulama kodunu giriniz
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Doğrulama Kodu"
        placeholderTextColor={COLORS.placeholder}
        value={code}
        onChangeText={setCode}
        keyboardType="number-pad"
        maxLength={6}
      />
      <TouchableOpacity style={styles.button} onPress={handleVerification}>
        <Text style={styles.buttonText}>Doğrula</Text>
      </TouchableOpacity>
    </View>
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
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  headerText: {
    fontFamily: FONTS.header,
    fontSize: 28,
    color: COLORS.primary,
    marginBottom: 10,
    alignSelf: 'center',
  },
  subText: {
    fontFamily: FONTS.regular,
    fontSize: 16,
    color: COLORS.textPrimary,
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    height: 50,
    backgroundColor: '#FFF',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#DDD',
    fontFamily: FONTS.regular,
    fontSize: 16,
    color: COLORS.textPrimary,
    textAlign: 'center',
    letterSpacing: 8,
  },
  button: {
    height: 50,
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    fontFamily: FONTS.header,
    fontSize: 18,
    color: '#FFF',
  },
});

export default VerificationScreen;
