import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS } from '../../constants/color';
import { moderateScaleSize } from '../../utils/responsive';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import TYPOGRAPHY, { FONT_SIZE } from '../../constants/typography';

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <MaterialDesignIcons
          name="flower-tulip"
          color={COLORS.secondaryColor}
          size={FONT_SIZE.xxxl}
        />
        <Text style={styles.textStyle}>marty</Text>
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerContainer: {
    height: '10%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScaleSize(5),
  },
  textStyle: {
    ...TYPOGRAPHY.h1,
    color: COLORS.secondaryColor,
  },
});
