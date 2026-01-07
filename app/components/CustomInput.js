import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { COLORS } from '../theme/color';
import { FontAwesome } from '@react-native-vector-icons/fontawesome';

const CustomInput = ({
  value,
  onChangeText,
  placeholder = 'email@email.com',
  keyboardType = 'default',
  secureTextEntry = false,
}) => {
  const [isSecure, setIsSecure] = useState(secureTextEntry);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        keyboardType={keyboardType}
        secureTextEntry={isSecure}
      />

      {secureTextEntry && (
        <TouchableOpacity
          onPress={() => setIsSecure(prev => !prev)}
          style={styles.iconContainer}
          activeOpacity={0.7}
        >
          <FontAwesome
            name={isSecure ? 'eye-slash' : 'eye'}
            size={18}
            color="#9CA3AF"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 4,
    paddingHorizontal: moderateScale(16),
    height: moderateScale(35),
    elevation: 2,
  },
  input: {
    flex: 1,
    fontSize: moderateScale(14),
    color: COLORS.black,
  },
  iconContainer: {
    marginLeft: moderateScale(10),
  },
});
