import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import OnBoardingItem from '../../components/ui/OnboardingItem';
import FillButton from '../../components/buttons/FillButton';
import { moderateScaleSize } from '../../utils/responsive';
import { useNavigation } from '@react-navigation/native';
const ThankYouPage = () => {
  const navigation = useNavigation();
  const item = {
    title: 'Thank You For Shopping',
    image: require('../../assets/images/slide1.png'),
  };
  return (
    <View style={styles.container}>
      <OnBoardingItem item={item} />
      <View style={styles.buttonContainer}>
        <FillButton
          title="Continue Shopping"
          onPress={() => {
            navigation.navigate('MainLayout', {
              screens: 'Home',
            });
          }}
        />
      </View>
    </View>
  );
};

export default ThankYouPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  buttonContainer: {
    paddingVertical: moderateScaleSize(10),
    height: '30%',
    alignItems: 'center',
  },
});
