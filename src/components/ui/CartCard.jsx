import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import Ionicons from '@react-native-vector-icons/ionicons';
import {
  horizontalScaleSize,
  moderateScaleSize,
  verticalScaleSize,
} from '../../utils/responsive';
import TYPOGRAPHY from '../../constants/typography';
import { COLORS } from '../../constants/color';

const CartCard = ({
  item,
  increaseQuantityHandler,
  decreaseQuantityHandler,
}) => {
  return (
    <View style={styles.cartCard}>
      <Image
        style={styles.cartImage}
        source={{
          uri: item.image,
        }}
      />
      <View style={styles.cartContentContainer}>
        <Text style={styles.productName}>{item.title}</Text>
        <Text style={styles.productQuantity}>
          Quantity: {item.quantityCount}
        </Text>
        <Text style={styles.productPrice}>$ {item.price}</Text>
      </View>
      <View style={styles.cartButton}>
        <TouchableOpacity
          onPress={() => increaseQuantityHandler(item.id)}
          style={styles.addButton}
        >
          <Ionicons name="add" size={30} color={COLORS.secondaryColor} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => decreaseQuantityHandler(item.id)}
          style={styles.subButton}
        >
          <MaterialDesignIcons
            name="minus"
            size={30}
            color={COLORS.textColor}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CartCard;

const styles = StyleSheet.create({
  cartCard: {
    paddingHorizontal: horizontalScaleSize(10),
    paddingVertical: verticalScaleSize(10),
    flexDirection: 'row',
    gap: moderateScaleSize(10),
    backgroundColor: 'green',
    borderRadius: moderateScaleSize(10),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
    backgroundColor: '#F5F5F5',
    overflow: 'hidden',
  },
  cartImage: {
    height: verticalScaleSize(50),
    width: horizontalScaleSize(50),
    resizeMode: 'contain',
  },
  cartContentContainer: {
    width: '60%',
  },
  productName: {
    ...TYPOGRAPHY.h6,
  },
  productQuantity: {
    ...TYPOGRAPHY.h8,
  },
  productPrice: {
    ...TYPOGRAPHY.h6,
  },
  cartButton: {
    justifyContent: 'space-between',
  },
  addButton: {
    paddingHorizontal: horizontalScaleSize(2),
    backgroundColor: COLORS.primaryColor,
    borderRadius: moderateScaleSize(5),
  },
  subButton: {
    paddingHorizontal: horizontalScaleSize(2),
    backgroundColor: COLORS.lightGrey,
    borderRadius: moderateScaleSize(5),
  },
});
