import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

/* Örnek görseller */
const dummyPosts = [
  {id: '1', uri: 'https://picsum.photos/id/1/400/400'},
  {id: '2', uri: 'https://picsum.photos/id/2/400/400'},
  {id: '3', uri: 'https://picsum.photos/id/3/400/400'},
  {id: '4', uri: 'https://picsum.photos/id/4/400/400'},
  {id: '5', uri: 'https://picsum.photos/id/5/400/400'},
  {id: '6', uri: 'https://picsum.photos/id/6/400/400'},
  {id: '7', uri: 'https://picsum.photos/id/7/400/400'},
  {id: '8', uri: 'https://picsum.photos/id/8/400/400'},
  {id: '9', uri: 'https://picsum.photos/id/9/400/400'},
];

const screenWidth = Dimensions.get('window').width;

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const renderPost = ({item}: any) => {
    return <Image source={{uri: item.uri}} style={styles.postImage} />;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* ScrollView ile sarıyoruz ki içerik taşarsa kaydırma olsun */}
      <ScrollView>
        {/* ÜST KISIM */}
        <View style={styles.topContainer}>
          <Image
            source={{uri: 'https://picsum.photos/id/1005/400/400'}}
            style={styles.profileImage}
          />
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>48</Text>
              <Text style={styles.statLabel}>Gönderi</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>524</Text>
              <Text style={styles.statLabel}>Takipçi</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>312</Text>
              <Text style={styles.statLabel}>Takip</Text>
            </View>
          </View>
        </View>

        {/* KULLANICI ADI & BIO & BUTON */}
        <View style={styles.userInfoContainer}>
          <Text style={styles.username}>John Doe</Text>
          <Text style={styles.bio}>
            UI/UX Designer | Traveler | Coffee Lover
          </Text>
          <TouchableOpacity 
            style={styles.editProfileButton}
            onPress={() => navigation.navigate('EditProfile')}
          >
            <Text style={styles.editProfileText}>Profili Düzenle</Text>
          </TouchableOpacity>
        </View>

        {/* GÖNDERİ GRIDİ */}
        <FlatList
          data={dummyPosts}
          renderItem={renderPost}
          keyExtractor={item => item.id}
          numColumns={3}
          scrollEnabled={false}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const imageSize = screenWidth / 3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E6FF',
  },
  topContainer: {
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  profileImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginRight: 16,
    backgroundColor: '#EEE0FF',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 1,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6B3FA0',
  },
  statLabel: {
    fontSize: 14,
    color: '#8A4FFF',
  },
  userInfoContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8A4FFF',
    marginBottom: 4,
  },
  bio: {
    fontSize: 14,
    color: '#6B3FA0',
    marginBottom: 8,
  },
  editProfileButton: {
    borderWidth: 1,
    borderColor: '#8A4FFF',
    borderRadius: 8,
    paddingVertical: 6,
    alignItems: 'center',
  },
  editProfileText: {
    color: '#8A4FFF',
    fontWeight: '600',
  },
  postImage: {
    width: imageSize,
    height: imageSize,
  },
});
