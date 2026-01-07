import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Header from '../components/CustomHeader';
import { COLORS } from '../theme/color';

const SearchScreen = () => {
  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.centerContainer}>
        <Text style={styles.text}>Welcome</Text>
      </View>
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: moderateScale(15),
    fontWeight: '600',
    color: COLORS.black,
  },
});
