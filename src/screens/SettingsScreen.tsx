// src/screens/SettingsScreen.tsx
import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

const SettingsScreen: React.FC = () => {
  const handlePress = (label: string) => {
    Alert.alert(label, 'Ayarlar ekranı henüz aktif değil.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.settingItem}>
        <Text style={styles.settingTitle}>Hesap Ayarları</Text>
        <TouchableOpacity onPress={() => handlePress('Hesap Ayarları')}>
          <Text style={[styles.settingArrow, styles.exitArrow]} />
        </TouchableOpacity>
      </View>

      <View style={styles.settingItem}>
        <Text style={styles.settingTitle}>Bildirim Ayarları</Text>
        <TouchableOpacity onPress={() => handlePress('Bildirim Ayarları')}>
          <Text style={[styles.settingArrow, styles.exitArrow]} />
        </TouchableOpacity>
      </View>

      <View style={styles.settingItem}>
        <Text style={styles.settingTitle}>Gizlilik Ayarları</Text>
        <TouchableOpacity onPress={() => handlePress('Gizlilik Ayarları')}>
          <Text style={[styles.settingArrow, styles.exitArrow]} />
        </TouchableOpacity>
      </View>

      <View style={styles.settingItem}>
        <Text style={styles.settingTitle}>Yardım & Destek</Text>
        <TouchableOpacity onPress={() => handlePress('Yardım & Destek')}>
          <Text style={[styles.settingArrow, styles.exitArrow]} />
        </TouchableOpacity>
      </View>

      <View style={styles.settingItem}>
        <Text style={styles.settingTitle}>Çıkış Yap</Text>
        <TouchableOpacity onPress={() => handlePress('Çıkış Yap')}>
          <Text style={[styles.settingArrow, styles.exitArrow]} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E6FF',
    paddingHorizontal: 16,
  },
  settingItem: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#D8BFFF',
    paddingVertical: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 16,
    color: '#6B3FA0',
    fontWeight: '500',
  },
  settingArrow: {
    fontSize: 18,
    color: '#8A4FFF',
  },
  exitArrow: {
    color: '#DB4437',
  },
});
