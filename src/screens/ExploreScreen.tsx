import React, {useState} from 'react';
import {
  SafeAreaView,
  View,
  TextInput,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const dummyExploreImages = [
  {id: '101', uri: 'https://picsum.photos/id/101/400/400'},
  {id: '102', uri: 'https://picsum.photos/id/102/400/400'},
  {id: '103', uri: 'https://picsum.photos/id/103/400/400'},
  {id: '104', uri: 'https://picsum.photos/id/104/400/400'},
  {id: '105', uri: 'https://picsum.photos/id/105/400/400'},
  {id: '106', uri: 'https://picsum.photos/id/106/400/400'},
  {id: '107', uri: 'https://picsum.photos/id/107/400/400'},
  {id: '108', uri: 'https://picsum.photos/id/108/400/400'},
  {id: '109', uri: 'https://picsum.photos/id/109/400/400'},
  {id: '110', uri: 'https://picsum.photos/id/110/400/400'},
  {id: '111', uri: 'https://picsum.photos/id/111/400/400'},
  {id: '112', uri: 'https://picsum.photos/id/112/400/400'},
];

const screenWidth = Dimensions.get('window').width;
const imageSize = screenWidth / 3;

const ExploreScreen: React.FC = () => {
  const [searchText, setSearchText] = useState('');

  const renderItem = ({item}: any) => (
    <Image source={{uri: item.uri}} style={styles.exploreImage} />
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* ARAMA KUTUSU */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={20}
          color="#6B3FA0"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Ara"
          placeholderTextColor="#A67FDF"
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* GÖRSEL GRID */}
      <FlatList
        data={dummyExploreImages}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={3}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default ExploreScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E6FF',
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#EEE0FF',
    margin: 8,
    borderRadius: 8,
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  searchIcon: {
    marginRight: 4,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 8,
    color: '#6B3FA0',
  },
  exploreImage: {
    width: imageSize,
    height: imageSize,
  },
});
