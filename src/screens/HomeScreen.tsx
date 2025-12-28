// src/screens/HomeScreen.tsx
import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Modal,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

type ListingType = 'sahiplendirme' | 'ciftlestirme' | 'kayip';

interface PetCard {
  id: string;
  image: string;
  city: string;
  age: string;
  type: ListingType;
}

const { width } = Dimensions.get('window');

const HomeScreen: React.FC = () => {
  const [selectedType, setSelectedType] = useState<ListingType>('sahiplendirme');
  const [filterModalVisible, setFilterModalVisible] = useState(false);

  // Örnek veri - gerçek uygulamada API'den gelecek
  const petListings: PetCard[] = [
    {
      id: '1',
      image: 'https://example.com/pet1.jpg',
      city: 'İstanbul',
      age: '2 yaş',
      type: 'sahiplendirme',
    },
    // Diğer ilanlar buraya eklenecek
  ];

  const filteredListings = petListings.filter(pet => pet.type === selectedType);

  const renderPetCard = (pet: PetCard) => (
    <View key={pet.id} style={styles.card}>
      <Image
        source={pet.image ? { uri: pet.image } : require('../assets/images/kopek_2.png')}
        style={styles.petImage}
      />
      <View style={styles.cardInfo}>
        <Text style={styles.cityText}>{pet.city}</Text>
        <Text style={styles.ageText}>{pet.age}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>İlanlar</Text>
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={() => setFilterModalVisible(true)}
        >
          <Ionicons name="options" size={24} color="#8A4FFF" />
        </TouchableOpacity>
      </View>
      
      <View style={styles.tabContainer}>
        <View style={styles.tabsWrapper}>
          <TouchableOpacity
            style={styles.tab}
            onPress={() => setSelectedType('sahiplendirme')}
          >
            <Text style={[
              styles.tabText, 
              selectedType === 'sahiplendirme' && styles.activeTabText
            ]}>
              Sahiplendirme
            </Text>
            {selectedType === 'sahiplendirme' && <View style={styles.activeTabIndicator} />}
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.tab}
            onPress={() => setSelectedType('ciftlestirme')}
          >
            <Text style={[
              styles.tabText, 
              selectedType === 'ciftlestirme' && styles.activeTabText
            ]}>
              Çiftleştirme
            </Text>
            {selectedType === 'ciftlestirme' && <View style={styles.activeTabIndicator} />}
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.tab}
            onPress={() => setSelectedType('kayip')}
          >
            <Text style={[
              styles.tabText, 
              selectedType === 'kayip' && styles.activeTabText
            ]}>
              Kayıp
            </Text>
            {selectedType === 'kayip' && <View style={styles.activeTabIndicator} />}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.listingsContainer}>
        {filteredListings.map(renderPetCard)}
      </ScrollView>
      
      {/* Filtre Modalı */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={filterModalVisible}
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filtreler</Text>
              <TouchableOpacity onPress={() => setFilterModalVisible(false)}>
                <Text style={styles.closeButton}>Kapat</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.filterOptions}>
              <View style={styles.filterSection}>
                <Text style={styles.filterSectionTitle}>Konum</Text>
                <View style={styles.filterItem}>
                  <Text style={styles.filterItemLabel}>İl</Text>
                  {/* İl seçimi */}
                </View>
                <View style={styles.filterItem}>
                  <Text style={styles.filterItemLabel}>İlçe</Text>
                  {/* İlçe seçimi */}
                </View>
                <View style={styles.filterItem}>
                  <Text style={styles.filterItemLabel}>Mahalle</Text>
                  {/* Mahalle seçimi */}
                </View>
              </View>
              
              <View style={styles.filterSection}>
                <Text style={styles.filterSectionTitle}>Hayvan Bilgileri</Text>
                <View style={styles.filterItem}>
                  <Text style={styles.filterItemLabel}>Yaş</Text>
                  {/* Yaş seçimi */}
                </View>
                <View style={styles.filterItem}>
                  <Text style={styles.filterItemLabel}>Irk</Text>
                  {/* Irk seçimi */}
                </View>
                <View style={styles.filterItem}>
                  <Text style={styles.filterItemLabel}>Tür</Text>
                  {/* Tür seçimi */}
                </View>
                <View style={styles.filterItem}>
                  <Text style={styles.filterItemLabel}>Cinsiyet</Text>
                  {/* Cinsiyet seçimi */}
                </View>
              </View>
            </ScrollView>
            
            <View style={styles.filterActions}>
              <TouchableOpacity 
                style={styles.resetButton}
                onPress={() => {
                  // Filtreleri sıfırla
                  setFilterModalVisible(false);
                }}
              >
                <Text style={styles.resetButtonText}>Sıfırla</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.applyButton}
                onPress={() => {
                  // Filtreleri uygula
                  setFilterModalVisible(false);
                }}
              >
                <Text style={styles.applyButtonText}>Uygula</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E6FF',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8A4FFF',
  },
  filterButton: {
    padding: 8,
  },
  filterIcon: {
    width: 24,
    height: 24,
    tintColor: '#8A4FFF',
  },
  tabContainer: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  tabsWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  tab: {
    paddingVertical: 16,
    width: width / 3,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B3FA0',
    opacity: 0.7,
  },
  activeTabText: {
    color: '#8A4FFF',
    fontWeight: 'bold',
    opacity: 1,
  },
  activeTabIndicator: {
    position: 'absolute',
    bottom: 0,
    height: 3,
    width: '50%',
    backgroundColor: '#8A4FFF',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  listingsContainer: {
    flex: 1,
    padding: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  petImage: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  cardInfo: {
    padding: 12,
  },
  cityText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  ageText: {
    fontSize: 14,
    color: '#666666',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: '60%',
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8A4FFF',
  },
  closeButton: {
    color: '#6B3FA0',
    fontSize: 16,
  },
  filterOptions: {
    padding: 16,
    maxHeight: 400,
  },
  filterSection: {
    marginBottom: 20,
  },
  filterSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },
  filterItem: {
    marginBottom: 12,
  },
  filterItemLabel: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 6,
  },
  filterActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  resetButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#8A4FFF',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    flex: 1,
  },
  resetButtonText: {
    color: '#8A4FFF',
    fontSize: 16,
    fontWeight: '500',
  },
  applyButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#8A4FFF',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
});
