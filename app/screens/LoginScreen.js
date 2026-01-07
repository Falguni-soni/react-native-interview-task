import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StatusBar,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { moderateScale } from 'react-native-size-matters';

import { COLORS } from '../theme/color';
import CustomInput from '../components/CustomInput';
import { api } from '../apiHelper/api';
import { loginSuccess } from '../redux/reducer/AuthReducer';

const LoginScreen = () => {
  const dispatch = useDispatch();

  const [email, setEmail] = useState('testpracticaluser001@mailinator.com');
  const [password, setPassword] = useState('Test@123');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Email and password are required');
      return;
    }

    try {
      setLoading(true);

      const response = await api({
        endpoint: 'login',
        data: { email, password },
      });

      const token = response?.data?.token;

      if (token) {
        dispatch(
          loginSuccess({
            token,
            user: response?.data?.user,
          }),
        );
      } else {
        Alert.alert('Login failed', 'Invalid Email or password');
      }
    } catch (error) {
      Alert.alert('Login failed', error?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <View>
        <Image
          source={require('../assets/images/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <View style={styles.content}>
          {/* Email */}
          <Text style={styles.label}>Email</Text>
          <View style={styles.inputSpacing}>
            <CustomInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              keyboardType="email-address"
            />
          </View>

          {/* Password */}
          <Text style={[styles.label, styles.topSpacing]}>Password</Text>
          <View style={styles.inputSpacing}>
            <CustomInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              secureTextEntry
            />
          </View>

          <TouchableOpacity>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <TouchableOpacity
            onPress={handleLogin}
            disabled={loading}
            style={styles.signInButton}
          >
            <Text style={styles.signInText}>
              {loading ? 'Signing In...' : 'Sign In'}
            </Text>
          </TouchableOpacity>

          {/* Sign Up */}
          <Text style={styles.signupText}>
            Not a member?
            <Text style={styles.signupLink}> Sign Up Here</Text>
          </Text>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.line} />
            <Text style={styles.dividerText}>or Sign In with:</Text>
            <View style={styles.line} />
          </View>

          {/* Social Icons */}
          <View style={styles.socialContainer}>
            <Image
              source={require('../assets/images/googleLogo.png')}
              style={styles.socialIcon}
            />
            <Image
              source={require('../assets/images/appleLogo.png')}
              style={[styles.socialIcon, styles.socialSpacing]}
            />
            <Image
              source={require('../assets/images/facebookLogo.png')}
              style={[styles.socialIcon, styles.socialSpacing]}
            />
          </View>

          {/* Guest */}
          <TouchableOpacity style={styles.guestContainer}>
            <Text style={styles.guestText}>Enter as Guest</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  logo: {
    width: Dimensions.get('screen').width,
    height: moderateScale(280),
  },
  content: {
    paddingHorizontal: moderateScale(24),
  },
  label: {
    color: '#333333',
    fontSize: moderateScale(15),
    fontWeight: '400',
  },
  inputSpacing: {
    marginTop: moderateScale(10),
  },
  topSpacing: {
    marginTop: moderateScale(10),
  },
  forgotText: {
    color: '#828282',
    fontWeight: '400',
    fontSize: moderateScale(12),
    alignSelf: 'flex-end',
    paddingTop: 2,
  },
  signInButton: {
    backgroundColor: COLORS.green,
    height: moderateScale(35),
    width: moderateScale(95),
    borderRadius: 4,
    alignSelf: 'flex-end',
    marginTop: moderateScale(18),
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInText: {
    color: COLORS.white,
    fontWeight: '500',
    fontSize: moderateScale(16),
  },
  signupText: {
    color: COLORS.black,
    fontSize: moderateScale(12),
    fontWeight: '400',
    alignSelf: 'flex-end',
    marginTop: moderateScale(10),
  },
  signupLink: {
    textDecorationLine: 'underline',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: moderateScale(40),
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#4F4F4F',
  },
  dividerText: {
    marginHorizontal: 10,
    fontSize: moderateScale(12),
    color: '#4F4F4F',
    fontWeight: '400',
  },
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialIcon: {
    height: moderateScale(44),
    width: moderateScale(44),
  },
  socialSpacing: {
    marginLeft: moderateScale(10),
  },
  guestContainer: {
    alignSelf: 'flex-end',
    marginTop: moderateScale(25),
  },
  guestText: {
    color: '#828282',
    fontWeight: '400',
    fontSize: moderateScale(12),
  },
});
