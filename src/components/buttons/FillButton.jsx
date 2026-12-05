import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { COLORS } from '../../constants/color';
import { moderateScaleSize } from '../../utils/responsive';
import TYPOGRAPHY from '../../constants/typography';

const FillButton = ({ title, onPress, style }) => {
  return (
    <TouchableOpacity
      style={[styles.btn, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

export default FillButton;

const styles = StyleSheet.create({
  btn: {
    width: '85%',
    backgroundColor: COLORS.primaryColor,
    paddingVertical: moderateScaleSize(20),
    borderRadius: moderateScaleSize(30),
    alignItems: 'center',
  },
  text: {
    ...TYPOGRAPHY.h5,
    color: COLORS.secondaryColor,
  },
});
