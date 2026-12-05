import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { COLORS } from '../../constants/color';
import { moderateScaleSize } from '../../utils/responsive';
import TYPOGRAPHY from '../../constants/typography';

const BlankButton = ({ title, onPress, style }) => {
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

export default BlankButton;

const styles = StyleSheet.create({
  btn: {
    width: '85%',
    backgroundColor: COLORS.secondaryColor,
    paddingVertical: moderateScaleSize(20),
    borderRadius: moderateScaleSize(30),
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.primaryColor,
  },
  text: {
    ...TYPOGRAPHY.h5,
    color: COLORS.primaryColor,
  },
});
