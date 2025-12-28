// src/screens/PostDetailScreen.tsx
import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const PostDetailScreen: React.FC = () => {
  // Normalde bu veriler, navigasyon parametresinden veya bir API isteğinden gelecektir.
  const dummyPost = {
    id: '123',
    user: {
      name: 'John Doe',
      avatar: 'https://picsum.photos/id/1005/100/100',
    },
    image: 'https://picsum.photos/id/1018/600/600',
    caption: 'Harika bir gün! #sunset #beautiful',
    likesCount: 250,
    postedAt: '2 saat önce',
  };

  const handleGoToComments = () => {
    // Yorumlar ekranına geçiş yapmak istersen
    // navigation.navigate('Comments', { postId: dummyPost.id });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Kullanıcı Bilgisi */}
        <View style={styles.headerContainer}>
          <Image source={{uri: dummyPost.user.avatar}} style={styles.avatar} />
          <Text style={styles.username}>{dummyPost.user.name}</Text>
        </View>

        {/* Gönderi Görseli */}
        <Image source={{uri: dummyPost.image}} style={styles.postImage} />

        {/* Alt Bilgiler */}
        <View style={styles.footerContainer}>
          <Text style={styles.caption}>{dummyPost.caption}</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoText}>{dummyPost.likesCount} beğeni</Text>
            <Text style={styles.dot}>•</Text>
            <Text style={styles.infoText}>{dummyPost.postedAt}</Text>
          </View>

          {/* Yorumlar Butonu */}
          <TouchableOpacity
            style={styles.commentButton}
            onPress={handleGoToComments}>
            <Ionicons name="chatbubble-outline" size={20} color="#6B3FA0" />
            <Text style={styles.commentButtonText}>Yorumları Gör</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PostDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E6FF',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EEE0FF',
    marginRight: 8,
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8A4FFF',
  },
  postImage: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#EEE0FF',
  },
  footerContainer: {
    padding: 10,
  },
  caption: {
    fontSize: 14,
    color: '#6B3FA0',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 12,
    color: '#8A4FFF',
  },
  dot: {
    marginHorizontal: 6,
    color: '#8A4FFF',
  },
  commentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEE0FF',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  commentButtonText: {
    marginLeft: 6,
    color: '#8A4FFF',
    fontWeight: '600',
  },
});
