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
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../../redux/reducers/authSlice';

const Signup = () => {
  const { error } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [signUpData, setSignUpData] = useState({
    name: '',
    email: '',
    password: '',
    reTypePassword: '',
  });

  const onChangeText = (key, value) => {
    setSignUpData(prev => ({ ...prev, [key]: value }));
  };

  const registerHandler = async () => {
    const name = signUpData.name;
    const email = signUpData.email;
    const password = signUpData.password;
    const reTypePassword = signUpData.reTypePassword;

    if (!name || !email || !password || !reTypePassword) {
      Alert.alert('Validation', 'Please fill all the fields');
      return;
    }

    if (password.trim() !== reTypePassword.trim()) {
      Alert.alert('Do not match the password');
    }
    try {
      await dispatch(registerUser(signUpData));
      setSignUpData({
        name: '',
        email: '',
        password: '',
        reTypePassword: '',
      });

      navigation.navigate('MainLayout');
    } catch (error) {
      console.log('err', error);
    }
  };

  <p>{error}</p>;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Sign Up</Text>
      <View style={styles.innerContainer}>
        <View style={styles.inputContainer}>
          <InputField
            name="name"
            data={signUpData?.name}
            setData={onChangeText}
            labelName="Name"
            iconName="account-outline"
            iconSize={30}
            placeholder="Enter Your Name"
            IconComponent={MaterialDesignIcons}
            onChangeText={onChangeText}
          />
          <InputField
            name="email"
            data={signUpData?.email}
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
            data={signUpData?.password}
            setData={onChangeText}
            labelName="Password"
            iconName="lock-closed-outline"
            iconSize={30}
            placeholder="Enter Your Password"
            IconComponent={Ionicons}
            onChangeText={onChangeText}
          />
          <InputField
            name="reTypePassword"
            data={signUpData?.reTypePassword}
            setData={onChangeText}
            labelName="Password"
            iconName="lock-closed-outline"
            iconSize={30}
            placeholder="Re-Type Your Password"
            IconComponent={Ionicons}
            onChangeText={onChangeText}
          />
          <FillButton title="Sign Up" onPress={registerHandler} />
        </View>
        <View style={styles.navigationLink}>
          <Text style={styles.navigationText}>Don't Have An Account ?</Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('Login');
            }}
          >
            <Text style={styles.navigatingLink}>Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Signup;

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
