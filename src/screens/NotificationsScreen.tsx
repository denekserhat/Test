// src/screens/NotificationsScreen.tsx
import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
} from 'react-native';

interface NotificationItem {
  id: string;
  userAvatar: string;
  username: string;
  action: string;
  time: string;
}

const dummyNotifications: NotificationItem[] = [
  {
    id: '1',
    userAvatar: 'https://picsum.photos/id/1016/50/50',
    username: 'Mark',
    action: 'seni takip etmeye başladı',
    time: '2 saat önce',
  },
  {
    id: '2',
    userAvatar: 'https://picsum.photos/id/1017/50/50',
    username: 'Sarah',
    action: 'fotoğrafını beğendi',
    time: '3 saat önce',
  },
  {
    id: '3',
    userAvatar: 'https://picsum.photos/id/1018/50/50',
    username: 'Kevin',
    action: 'gönderine yorum yaptı: "Harika!"',
    time: '5 saat önce',
  },
];

const NotificationsScreen: React.FC = () => {
  const renderNotification = ({item}: {item: NotificationItem}) => (
    <View style={styles.notificationItem}>
      <Image source={{uri: item.userAvatar}} style={styles.avatar} />
      <View style={styles.textContainer}>
        <Text style={styles.mainText}>
          <Text style={styles.username}>{item.username}</Text> {item.action}
        </Text>
        <Text style={styles.timeText}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={dummyNotifications}
        renderItem={renderNotification}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

export default NotificationsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E6FF',
  },
  listContent: {
    padding: 10,
  },
  notificationItem: {
    flexDirection: 'row',
    marginVertical: 8,
    alignItems: 'center',
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#EEE0FF',
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  mainText: {
    color: '#6B3FA0',
    fontSize: 14,
  },
  username: {
    fontWeight: 'bold',
    color: '#8A4FFF',
  },
  timeText: {
    fontSize: 12,
    color: '#A67FDF',
  },
});
