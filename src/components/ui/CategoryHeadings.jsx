import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { COLORS } from '../../constants/color';
import TYPOGRAPHY from '../../constants/typography';
import {
  horizontalScaleSize,
  moderateScaleSize,
  verticalScaleSize,
} from '../../utils/responsive';

const CategoryHeadings = ({ title, selected, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.categoryHeader, selected && styles.selectedCategory]}
    >
      <Text
        style={[
          styles.categoryHeaderHeadings,
          selected && styles.selectedCategoryText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default CategoryHeadings;

const styles = StyleSheet.create({
  categoryHeader: {
    backgroundColor: COLORS.secondaryColor,
    paddingHorizontal: horizontalScaleSize(20),
    paddingVertical: verticalScaleSize(5),
    borderRadius: moderateScaleSize(20),
    marginRight:moderateScaleSize(5)
  },

  selectedCategory: {
    backgroundColor: COLORS.textColor,
  },

  categoryHeaderHeadings: {
    ...TYPOGRAPHY.h7,
    color: COLORS.textColor,
  },

  selectedCategoryText: {
    color: COLORS.secondaryColor,
  },
});
