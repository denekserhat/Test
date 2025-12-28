import React, {useState, useEffect} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  TextInput,
} from 'react-native';

// Mesaj tipi tanımı
interface Message {
  id: string;
  sender: string;
  message: string;
  timestamp: string;
  avatar: string;
  unread: boolean;
}

// Test verileri
const TEST_MESSAGES: Message[] = [
  {
    id: '1',
    sender: 'Ahmet Yılmaz',
    message: 'Merhaba, nasılsın? Bugün hava çok güzel.',
    timestamp: '10:30',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    unread: true,
  },
  {
    id: '2',
    sender: 'Ayşe Kaya',
    message: 'Selam! Yeni uygulamayı denedin mi?',
    timestamp: '09:45',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    unread: true,
  },
  {
    id: '3',
    sender: 'Mehmet Demir',
    message: 'Toplantıyı 14:00\'a erteleyebilir miyiz?',
    timestamp: 'Dün',
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    unread: false,
  },
  {
    id: '4',
    sender: 'Zeynep Şahin',
    message: 'Proje için gönderdiğin dosyaları inceledim. Harika olmuş!',
    timestamp: 'Dün',
    avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
    unread: false,
  },
  {
    id: '5',
    sender: 'Can Öztürk',
    message: 'Bu hafta sonu pikniğe gidelim mi?',
    timestamp: 'Pazartesi',
    avatar: 'https://randomuser.me/api/portraits/men/5.jpg',
    unread: false,
  },
];

// Mesaj öğesi props tanımı
interface MessageItemProps {
  item: Message;
  onPress: (id: string) => void;
}

// Mesaj öğesi bileşeni
const MessageItem: React.FC<MessageItemProps> = ({item, onPress}) => {
  return (
    <TouchableOpacity style={styles.messageItem} onPress={() => onPress(item.id)}>
      <View style={styles.avatarContainer}>
        <Image source={{uri: item.avatar}} style={styles.avatar} />
        {item.unread && <View style={styles.unreadBadge} />}
      </View>
      <View style={styles.messageContent}>
        <View style={styles.messageHeader}>
          <Text style={styles.senderName}>{item.sender}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
        <Text style={styles.messageText} numberOfLines={1} ellipsizeMode="tail">
          {item.message}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const MessagesScreen: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchText, setSearchText] = useState<string>('');

  // Verileri yükleme simülasyonu
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        // Gerçek bir API çağrısı burada yapılacak
        // API çağrısını simüle etmek için setTimeout kullanıyoruz
        setTimeout(() => {
          setMessages(TEST_MESSAGES);
          setFilteredMessages(TEST_MESSAGES);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Mesajlar yüklenirken bir hata oluştu.');
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  // Arama işlevselliği
  useEffect(() => {
    if (searchText.trim() === '') {
      setFilteredMessages(messages);
    } else {
      const lowercasedQuery = searchText.toLowerCase();
      const filtered = messages.filter(
        message =>
          message.sender.toLowerCase().includes(lowercasedQuery) ||
          message.message.toLowerCase().includes(lowercasedQuery),
      );
      setFilteredMessages(filtered);
    }
  }, [searchText, messages]);

  const handleMessagePress = (messageId: string) => {
    // Mesaj seçme işlemi
    console.log(`Mesaj seçildi: ${messageId}`);
  };

  const handleNewMessage = () => {
    // Yeni mesaj oluşturma işlemi
    console.log('Yeni mesaj oluştur');
    // Burada yeni mesaj oluşturma ekranına yönlendirme yapılabilir
  };

  // Hata durumu gösterimi
  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => {
              setLoading(true);
              setError(null);
              // Verileri tekrar yükleme
              setTimeout(() => {
                setMessages(TEST_MESSAGES);
                setFilteredMessages(TEST_MESSAGES);
                setLoading(false);
              }, 1000);
            }}>
            <Text style={styles.retryButtonText}>Tekrar Dene</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mesajlar</Text>
      </View>
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Image 
            source={{uri: 'https://img.icons8.com/ios/50/000000/search--v1.png'}} 
            style={styles.searchIcon} 
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Kişi veya mesaj ara..."
            placeholderTextColor="#9B79D0"
            value={searchText}
            onChangeText={setSearchText}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Image 
                source={{uri: 'https://img.icons8.com/ios/50/000000/delete-sign--v1.png'}} 
                style={styles.clearIcon} 
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
      
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#8A4FFF" />
          <Text style={styles.loadingText}>Mesajlar yükleniyor...</Text>
        </View>
      ) : filteredMessages.length > 0 ? (
        <FlatList
          data={filteredMessages}
          keyExtractor={(item) => item.id}
          renderItem={({item}) => (
            <MessageItem
              item={item}
              onPress={handleMessagePress}
            />
          )}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          {searchText.length > 0 ? (
            <Text style={styles.emptyText}>
              "{searchText}" ile ilgili sonuç bulunamadı.
            </Text>
          ) : (
            <Text style={styles.emptyText}>Henüz mesajınız bulunmuyor.</Text>
          )}
        </View>
      )}

      <TouchableOpacity 
        style={styles.newMessageButton} 
        onPress={handleNewMessage}
        activeOpacity={0.7}
      >
        <Text style={styles.newMessageButtonText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default MessagesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E6FF',
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0C6FF',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8A4FFF',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E0C6FF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingHorizontal: 12,
    height: 46,
    shadowColor: '#8A4FFF',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  searchIcon: {
    width: 20,
    height: 20,
    tintColor: '#8A4FFF',
    marginRight: 8,
  },
  clearIcon: {
    width: 20,
    height: 20,
    tintColor: '#9B79D0',
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
    padding: 0,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B3FA0',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  listContainer: {
    padding: 12,
  },
  messageItem: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    marginBottom: 8,
    shadowColor: '#8A4FFF',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E0C6FF',
  },
  unreadBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#8A4FFF',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  messageContent: {
    flex: 1,
    justifyContent: 'center',
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  senderName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
  timestamp: {
    fontSize: 12,
    color: '#6B3FA0',
  },
  messageText: {
    fontSize: 14,
    color: '#666666',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6B3FA0',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#FF4F4F',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#8A4FFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B3FA0',
    textAlign: 'center',
  },
  newMessageButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#8A4FFF',
    justifyContent: 'center',
    alignItems: 'center',
    //shadowColor: '#000',
    //shadowColor: '#6B3FA030',
    shadowColor: '#666666',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  newMessageButtonText: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
}); 