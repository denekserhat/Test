import React, {useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Post types
const POST_TYPES = [
  {id: 1, label: 'Post', icon: 'post'},
  {id: 2, label: 'Sahiplendirme', icon: 'paw'},
  {id: 3, label: 'Çiftleştirme', icon: 'heart'},
  {id: 4, label: 'Kayıp', icon: 'map-marker-question'},
];

const ShareScreen: React.FC = () => {
  const [selectedType, setSelectedType] = useState<number | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [description, setDescription] = useState('');

  const handleSelectImage = () => {
    // This is a placeholder - need to install react-native-image-picker
    Alert.alert(
      'Fotoğraf Seç',
      'Fotoğraf seçmek veya çekmek için bir yöntem seçin',
      [
        {
          text: 'Galeriden Seç',
          onPress: () => {
            // Placeholder - would use image picker library
            console.log('Galeriden seçim yapılacak');
            // Simulating image selection
            setImage('https://via.placeholder.com/150');
          },
        },
        {
          text: 'Kamera',
          onPress: () => {
            // Placeholder - would use image picker library
            console.log('Kamera açılacak');
            // Simulating image capture
            setImage('https://via.placeholder.com/150');
          },
        },
        {
          text: 'İptal',
          style: 'cancel',
        },
      ],
    );
  };

  const handleShare = () => {
    if (!selectedType) {
      Alert.alert('Hata', 'Lütfen paylaşım türünü seçin');
      return;
    }

    if (!image) {
      Alert.alert('Hata', 'Lütfen bir fotoğraf seçin veya çekin');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Hata', 'Lütfen bir açıklama girin');
      return;
    }

    // Here you would implement the actual share functionality
    Alert.alert('Başarılı', 'Paylaşımınız başarıyla yayımlandı');
    
    // Reset form
    setSelectedType(null);
    setImage(null);
    setDescription('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Paylaş</Text>
        
        <View style={styles.typeContainer}>
          <Text style={styles.sectionTitle}>Paylaşım Türü</Text>
          <View style={styles.typesRow}>
            {POST_TYPES.map(type => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.typeButton,
                  selectedType === type.id && styles.selectedTypeButton,
                ]}
                onPress={() => setSelectedType(type.id)}>
                <Icon
                  name={type.icon}
                  size={24}
                  color={selectedType === type.id ? '#fff' : '#8A4FFF'}
                />
                <Text
                  style={[
                    styles.typeText,
                    selectedType === type.id && styles.selectedTypeText,
                  ]}>
                  {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.imageSection}>
          <Text style={styles.sectionTitle}>Fotoğraf</Text>
          {image ? (
            <View style={styles.imageContainer}>
              <Image source={{uri: image}} style={styles.image} />
              <TouchableOpacity
                style={styles.changeImageButton}
                onPress={handleSelectImage}>
                <Text style={styles.changeImageText}>Değiştir</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.imagePickerButton}
              onPress={handleSelectImage}>
              <Icon name="camera" size={32} color="#8A4FFF" />
              <Text style={styles.imagePickerText}>
                Fotoğraf seç veya çek
              </Text>
            </TouchableOpacity>
          )}
        </View>
        
        <View style={styles.descriptionSection}>
          <Text style={styles.sectionTitle}>Açıklama</Text>
          <TextInput
            style={styles.descriptionInput}
            placeholder="Paylaşımınız hakkında bilgi verin..."
            placeholderTextColor="#9B85C6"
            multiline
            value={description}
            onChangeText={setDescription}
          />
        </View>
        
        <TouchableOpacity
          style={styles.shareButton}
          onPress={handleShare}>
          <Text style={styles.shareButtonText}>Paylaş</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ShareScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E6FF',
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8A4FFF',
    marginBottom: 24,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6B3FA0',
    marginBottom: 12,
  },
  typeContainer: {
    marginBottom: 24,
  },
  typesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  typeButton: {
    width: '48%',
    backgroundColor: '#F0E0FF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#F0E0FF',
  },
  selectedTypeButton: {
    backgroundColor: '#8A4FFF',
    borderColor: '#6B3FA0',
  },
  typeText: {
    color: '#8A4FFF',
    marginTop: 8,
    fontWeight: 'bold',
  },
  selectedTypeText: {
    color: '#FFFFFF',
  },
  imageSection: {
    marginBottom: 24,
  },
  imagePickerButton: {
    backgroundColor: '#F0E0FF',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E0D0FF',
    borderStyle: 'dashed',
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePickerText: {
    color: '#8A4FFF',
    marginTop: 12,
    fontSize: 16,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  changeImageButton: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    backgroundColor: 'rgba(138, 79, 255, 0.8)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  changeImageText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  descriptionSection: {
    marginBottom: 32,
  },
  descriptionInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0D0FF',
    padding: 16,
    minHeight: 120,
    fontSize: 16,
    color: '#6B3FA0',
    textAlignVertical: 'top',
  },
  shareButton: {
    backgroundColor: '#8A4FFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  shareButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
