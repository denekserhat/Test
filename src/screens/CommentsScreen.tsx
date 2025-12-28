// src/screens/CommentsScreen.tsx
import React, {useState} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';

interface Comment {
  id: string;
  userAvatar: string;
  username: string;
  text: string;
}

const dummyComments: Comment[] = [
  {
    id: '1',
    userAvatar: 'https://picsum.photos/id/1012/50/50',
    username: 'Jane',
    text: 'Harika fotoğraf!',
  },
  {
    id: '2',
    userAvatar: 'https://picsum.photos/id/1013/50/50',
    username: 'Mike',
    text: 'Gün batımı mı bu? Çok güzel çıkmış.',
  },
  {
    id: '3',
    userAvatar: 'https://picsum.photos/id/1014/50/50',
    username: 'Anna',
    text: 'Orada olmak isterdim!',
  },
];

const CommentsScreen: React.FC = () => {
  const [comments, setComments] = useState<Comment[]>(dummyComments);
  const [newComment, setNewComment] = useState('');

  const handleSendComment = () => {
    if (newComment.trim().length > 0) {
      const newC: Comment = {
        id: Date.now().toString(),
        userAvatar: 'https://picsum.photos/id/1015/50/50',
        username: 'You',
        text: newComment.trim(),
      };
      setComments([newC, ...comments]);
      setNewComment('');
    }
  };

  const renderComment = ({item}: {item: Comment}) => (
    <View style={styles.commentItem}>
      <Image source={{uri: item.userAvatar}} style={styles.commentAvatar} />
      <View style={styles.commentTextContainer}>
        <Text style={styles.username}>{item.username}</Text>
        <Text style={styles.commentText}>{item.text}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={comments}
        renderItem={renderComment}
        keyExtractor={item => item.id}
        style={styles.commentList}
        inverted // En yeni yorum üstte
      />

      {/* Yorum Yazma Alanı */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Yorum yaz..."
          placeholderTextColor="#A67FDF"
          value={newComment}
          onChangeText={setNewComment}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSendComment}>
          <Text style={styles.sendButtonText}>Gönder</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CommentsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E6FF',
  },
  commentList: {
    padding: 10,
  },
  commentItem: {
    flexDirection: 'row',
    marginVertical: 8,
  },
  commentAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EEE0FF',
    marginRight: 8,
  },
  commentTextContainer: {
    flex: 1,
  },
  username: {
    fontWeight: 'bold',
    color: '#8A4FFF',
    marginBottom: 2,
  },
  commentText: {
    color: '#6B3FA0',
  },
  inputContainer: {
    flexDirection: 'row',
    backgroundColor: '#EEE0FF',
    alignItems: 'center',
    padding: 8,
  },
  input: {
    flex: 1,
    color: '#6B3FA0',
    paddingHorizontal: 8,
  },
  sendButton: {
    backgroundColor: '#8A4FFF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginLeft: 8,
  },
  sendButtonText: {
    color: 'white',
    fontWeight: '600',
  },
});
