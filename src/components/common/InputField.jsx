import { StyleSheet, Text, TextInput, View } from 'react-native';
import React from 'react';
import { moderateScaleSize } from '../../utils/responsive';
import TYPOGRAPHY from '../../constants/typography';
import { COLORS } from '../../constants/color';

const InputField = ({
  labelName,
  iconName,
  iconSize,
  placeholder,
  IconComponent,
  name,
  data,
  onChangeText,
}) => {
  return (
    <View style={styles.inputContainer}>
      <Text style={styles.labelText}>{labelName}</Text>
      <View style={styles.inputWrapper}>
        <IconComponent name={iconName} size={iconSize} />
        <TextInput
          value={data}
          placeholderTextColor={COLORS.inputColor}
          style={styles.inputStyle}
          placeholder={placeholder}
          onChangeText={text => onChangeText(name, text)}
        />
      </View>
    </View>
  );
};

export default InputField;

const styles = StyleSheet.create({
  inputContainer: {
    width: '85%',
    gap: moderateScaleSize(5),
  },
  labelText: {
    ...TYPOGRAPHY.h6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: moderateScaleSize(2),
    borderRadius: moderateScaleSize(50),
    borderColor: COLORS.inputColor,
    paddingHorizontal: moderateScaleSize(15),
  },

  inputStyle: {
    flex: 1,
    paddingVertical: moderateScaleSize(18),
    paddingLeft: moderateScaleSize(10),
    fontSize: moderateScaleSize(15),
    color: COLORS.textColor,
  },
});
