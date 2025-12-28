import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { COLORS, FONTS } from '../../constants/theme';

const SocialLoginButtons = () => {
  const handleGoogleLogin = () => {
    // Google ile giriş işlevselliği henüz uygulanmadı
    Alert.alert(
      'Bilgi',
      'Google ile giriş özelliği yakında eklenecektir.',
      [{ text: 'Tamam', onPress: () => {} }]
    );
  };

  const handleFacebookLogin = () => {
    // Facebook ile giriş işlevselliği henüz uygulanmadı
    Alert.alert(
      'Bilgi',
      'Facebook ile giriş özelliği yakında eklenecektir.',
      [{ text: 'Tamam', onPress: () => {} }]
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.socialButton}
        onPress={handleGoogleLogin}
        testID="google-login-button">
        <Icon name="google" size={18} color="#DB4437" />
        <Text style={styles.socialButtonText}>Google</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.socialButton}
        onPress={handleFacebookLogin}
        testID="facebook-login-button">
        <Icon name="facebook" size={18} color="#4267B2" />
        <Text style={styles.socialButtonText}>Facebook</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 42,
    backgroundColor: '#FFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDD',
    paddingHorizontal: 15,
    width: '48%',
  },
  socialButtonText: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.textPrimary,
    marginLeft: 8,
  },
});

export default SocialLoginButtons; 