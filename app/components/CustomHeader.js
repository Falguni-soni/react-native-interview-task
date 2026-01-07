import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { COLORS } from '../theme/color';
import { useSelector } from 'react-redux';

const Header = () => {
  const userData = useSelector(state => state.user.user);

  return (
    <>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.white} />
      <View style={styles.container}>
        <Text style={styles.title}>Hello {userData?.usr_username}!</Text>
        <Text style={styles.subtitle}>Are you ready to dance?</Text>
      </View>
    </>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: moderateScale(20),
    paddingTop: moderateScale(16),
    paddingBottom: moderateScale(12),
    backgroundColor: COLORS.white,
  },
  title: {
    fontSize: moderateScale(24),
    fontWeight: '600',
    color: '#0F0F0F',
  },
  subtitle: {
    fontWeight: '400',
    fontSize: moderateScale(16),
    color: '#9CA3AF',
  },
});
