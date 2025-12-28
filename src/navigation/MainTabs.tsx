// src/navigation/MainTabs.tsx
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Burada göstereceğimiz ekranları import edelim
import HomeScreen from '../screens/HomeScreen';
// Import the new screens - you'll need to create these
import ExploreScreen from '../screens/ExploreScreen';
import ShareScreen from '../screens/ShareScreen';
import MessagesScreen from '../screens/MessagesScreen';
import ProfileScreen from '../screens/ProfileScreen';

// Define the navigator param list
export type MainTabParamList = {
  Home: undefined;
  Explore: undefined;
  Share: undefined;
  Messages: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

const getTabBarIcon = (routeName: string) => {
  return ({ color, size }: { color: string; size: number }) => {
    let iconName = 'home-outline';
    switch (routeName) {
      case 'Home':
        iconName = 'home';
        break;
      case 'Explore':
        iconName = 'compass';
        break;
      case 'Share':
        iconName = 'add-circle';
        break;
      case 'Messages':
        iconName = 'chatbubbles';
        break;
      case 'Profile':
        iconName = 'person';
        break;
      default:
        iconName = 'home';
    }
    return <Ionicons name={iconName} size={size} color={color} />;
  };
};

const MainTabs = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: '#8A4FFF',
        tabBarInactiveTintColor: '#B399D4',
        tabBarStyle: {
          backgroundColor: '#F5E6FF',
        },
        tabBarIcon: getTabBarIcon(route.name),
      })}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{title: 'Home'}}
      />
      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
        options={{title: 'Keşfet'}}
      />
      <Tab.Screen
        name="Share"
        component={ShareScreen}
        options={{title: 'Paylaş'}}
      />
      <Tab.Screen
        name="Messages"
        component={MessagesScreen}
        options={{title: 'Mesajlar'}}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{title: 'Profil'}}
      />
    </Tab.Navigator>
  );
};

export default MainTabs;


