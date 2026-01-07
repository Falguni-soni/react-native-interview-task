import React from 'react';
import { View, Button, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';

import Header from '../components/CustomHeader';
import { logout } from '../redux/reducer/AuthReducer';

const ProfileScreen = () => {
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    dispatch({ type: 'USER_LOGOUT' });
  };

  return (
    <View style={styles.container}>
      <Header />

      <View style={styles.centerContainer}>
        <Button title="logout" onPress={handleLogout} />
      </View>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
