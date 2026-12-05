import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import InputField from '../../components/common/InputField';
import TYPOGRAPHY from '../../constants/typography';
import { moderateScaleSize, verticalScaleSize } from '../../utils/responsive';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import Ionicons from '@react-native-vector-icons/ionicons';
import FillButton from '../../components/buttons/FillButton';
import { COLORS } from '../../constants/color';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { loginUser } from '../../redux/reducers/authSlice';

const Login = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  });

  const onChangeText = (key, value) => {
    setLoginData(prev => ({ ...prev, [key]: value }));
  };

  const loginHandler = async () => {
    const email = loginData.email.trim();
    const password = loginData.password;

    if (!email || !password) {
      Alert.alert('Validation', 'Please fill the fields');
      return;
    }

    try {
      await dispatch(loginUser(loginData)).unwrap();
      setLoginData({
        email: '',
        password: '',
      });

      navigation.navigate('MainLayout');
    } catch (error) {
      console.log('err', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Log In</Text>
      <View style={styles.innerContainer}>
        <View style={styles.inputContainer}>
          <InputField
            name="email"
            data={loginData?.email}
            setData={onChangeText}
            labelName="E-Mail"
            iconName="email-outline"
            iconSize={30}
            placeholder="Your Email Address"
            IconComponent={MaterialDesignIcons}
            onChangeText={onChangeText}
          />
          <InputField
            name="password"
            data={loginData?.password}
            setData={onChangeText}
            labelName="Password"
            iconName="lock-closed-outline"
            iconSize={30}
            placeholder="Enter Your Password"
            IconComponent={Ionicons}
            onChangeText={onChangeText}
          />
          <FillButton title="Log In" onPress={loginHandler} />
        </View>
        <View style={styles.navigationLink}>
          <Text style={styles.navigationText}>Don't Have An Account ?</Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('Signup');
            }}
          >
            <Text style={styles.navigatingLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: verticalScaleSize(15),
  },
  innerContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputContainer: {
    width: '100%',
    alignItems: 'center',
    gap: moderateScaleSize(10),
  },
  heading: {
    ...TYPOGRAPHY.h4,
  },
  navigationLink: {
    flexDirection: 'row',
    gap: moderateScaleSize(10),
  },
  navigationText: {
    ...TYPOGRAPHY.h6,
  },
  navigatingLink: {
    ...TYPOGRAPHY.h6,
    color: COLORS.primaryColor,
  },
});
