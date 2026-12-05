import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import MaterialIcons from '@react-native-vector-icons/material-icons';
import {
  horizontalScaleSize,
  moderateScaleSize,
  verticalScaleSize,
} from '../../utils/responsive';
import TYPOGRAPHY from '../../constants/typography';
import { useNavigation } from '@react-navigation/native';

const Header = ({ title }) => {
  const navigation = useNavigation();
  return (
    <View style={styles.headingContainer}>
      <TouchableOpacity
        onPress={() => {
          console.log('Click');
          if (navigation.canGoBack()) {
            navigation.goBack();
          } else {
            console.log('No previous screen available');
          }
        }}
        style={styles.backIcon}
      >
        <MaterialIcons name="keyboard-arrow-left" size={30} color="black" />
      </TouchableOpacity>
      <Text pointerEvents="none" style={styles.headerText}>
        {title}
      </Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  headingContainer: {
    flexDirection: 'row',
    paddingVertical: verticalScaleSize(10),
    paddingHorizontal: horizontalScaleSize(20),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  backIcon: {
    width: moderateScaleSize(40),
    height: moderateScaleSize(40),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: moderateScaleSize(10),
    position: 'absolute',
    left: 20,
    zIndex:1
  },
  headerText: {
    ...TYPOGRAPHY.h5,
    textAlign: 'center',
  },
});
