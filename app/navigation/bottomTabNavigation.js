import React from 'react';
import { Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { moderateScale } from 'react-native-size-matters';
import SearchScreen from '../screens/SearchScreen';
import EventScreen from '../screens/EventScreen';
import FavouriteScreen from '../screens/FavouriteScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export const BottomTabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontSize: moderateScale(10),
          marginBottom: 4,
        },
        tabBarStyle: {
          height: 70,
          paddingTop: 8,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            Search: require('../assets/images/search.png'),
            Events: require('../assets/images/event.png'),
            Favourites: require('../assets/images/favourite.png'),
            Profile: require('../assets/images/profile.png'),
          };

          return (
            <Image
              source={icons[route.name]}
              style={{
                width: 22,
                height: 22,
                tintColor: focused ? '#1A1A1A' : '#9CA3AF',
              }}
              resizeMode="contain"
            />
          );
        },
        tabBarActiveTintColor: '#000',
        tabBarInactiveTintColor: '#6B7280',
      })}
    >
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Events" component={EventScreen} />
      <Tab.Screen name="Favourites" component={FavouriteScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};
