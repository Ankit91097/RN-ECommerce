import React from 'react';

import {
  Image,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import {
  horizontalScaleSize,
  moderateScaleSize,
  verticalScaleSize,
} from '../../utils/responsive';

import TYPOGRAPHY from '../../constants/typography';
import { COLORS } from '../../constants/color';

const OnboardingItem = ({ item }) => {
  const { width } = useWindowDimensions();

  return (
    <View style={[styles.container, { width }]}>
      <Image
        source={item.image}
        style={[styles.image, { width: width * 0.7 }]}
        resizeMode="contain"
      />

      <Text style={styles.title}>{item.title}</Text>
    </View>
  );
};

export default OnboardingItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: horizontalScaleSize(30),
  },

  image: {
    height: verticalScaleSize(250),
  },

  title: {
    ...TYPOGRAPHY.h4,
    color: COLORS.textColor,
    lineHeight: moderateScaleSize(30),
    width: '65%',
    textAlign:'center'
  },
});
