import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';

import { SplashScreen } from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import { BottomTabNavigation } from './bottomTabNavigation';

const Stack = createNativeStackNavigator();

export const MainStackNavigation = () => {
  const isLoggedIn = useSelector(state => state.user.isLoggedIn);
  const [showSplashScreen, setShowSplashScreen] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowSplashScreen(false);
    }, 4000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {showSplashScreen ? (
          <Stack.Screen name="SplashScreen" component={SplashScreen} />
        ) : isLoggedIn ? (
          <Stack.Screen name="BottomTab" component={BottomTabNavigation} />
        ) : (
          <Stack.Screen name="LoginScreen" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
