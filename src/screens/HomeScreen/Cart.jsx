import { FlatList, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import Header from '../../components/common/Header';
import {
  horizontalScaleSize,
  moderateScaleSize,
  verticalScaleSize,
} from '../../utils/responsive';
import CartCard from '../../components/ui/CartCard';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from 'react-redux';
import { addItemToCart } from '../../redux/reducers/CartSlice';
import { COLORS } from '../../constants/color';
import FillButton from '../../components/buttons/FillButton';
import { useNavigation } from '@react-navigation/native';

const Cart = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { cart } = useSelector(state => state.cart);

  const getAllCartItem = async () => {
    try {
      const storedCartItems = await AsyncStorage.getItem('cartItem');

      const allItem = storedCartItems ? JSON.parse(storedCartItems) : [];

      const validItems = allItem.filter(
        item => item !== null && item.id !== undefined,
      );

      dispatch(addItemToCart(validItems));

      await AsyncStorage.setItem('cartItem', JSON.stringify(validItems));
    } catch (error) {
      console.log('Get cart items error:', error);
    }
  };

  const increaseQuantityHandler = async id => {
    const storedCartItems = await AsyncStorage.getItem('cartItem');
    const allCart = JSON.parse(storedCartItems) || [];

    const existingProduct = allCart.find(cartItem => cartItem.id === id);

    if (existingProduct) {
      const updatedCart = allCart.map(item => {
        if (item.id === id) {
          return {
            ...item,
            quantityCount: item.quantityCount + 1,
          };
        }
        return item;
      });
      await AsyncStorage.setItem('cartItem', JSON.stringify(updatedCart));
      dispatch(addItemToCart(updatedCart));
    }
  };

  const decreaseQuantityHandler = async id => {
    const storedCartItems = await AsyncStorage.getItem('cartItem');
    const allCart = JSON.parse(storedCartItems) || [];

    const existingProduct = allCart.find(cartItem => cartItem.id === id);

    if (existingProduct.quantityCount > 1) {
      const updatedCart = allCart.map(item => {
        if (item.id === id) {
          return {
            ...item,
            quantityCount: item.quantityCount - 1,
          };
        }
        return item;
      });
      await AsyncStorage.setItem('cartItem', JSON.stringify(updatedCart));
      dispatch(addItemToCart(updatedCart));
    } else {
      const filteredProducts = allCart.filter(item => {
        return item.id !== id;
      });

      await AsyncStorage.setItem('cartItem', JSON.stringify(filteredProducts));
      dispatch(addItemToCart(filteredProducts));
    }
  };

  const paymentHandler = async () => {
    await AsyncStorage.removeItem('cartItem');
    navigation.navigate('ThankYouPage');
  };

  const totalAmount = cart?.reduce((total, item) => {
    return total + item.price * item.quantityCount;
  }, 0);

  useEffect(() => {
    getAllCartItem();
  }, []);

  return (
    <View style={styles.container}>
      <Header title="My Cart" />
      <View style={styles.cartContainer}>
        <FlatList
          data={cart}
          renderItem={({ item }) => (
            <CartCard
              item={item}
              increaseQuantityHandler={increaseQuantityHandler}
              decreaseQuantityHandler={decreaseQuantityHandler}
            />
          )}
          keyExtractor={item => item.id}
          ItemSeparatorComponent={() => (
            <View style={{ height: moderateScaleSize(10) }} />
          )}
        />
      </View>
      {cart.length > 0 && (
        <>
          <View style={styles.orderContainer}>
            <Text style={styles.orderTitle}>Order Details</Text>

            <View style={styles.orderContent}>
              <View style={styles.orderRow}>
                <Text style={styles.orderLabel}>Total Items</Text>
                <Text style={styles.orderValue}>{cart.length}</Text>
              </View>

              <View style={styles.orderRow}>
                <Text style={styles.orderLabel}>Shipping Charges</Text>
                <Text style={styles.orderValue}>0.00</Text>
              </View>

              <View style={styles.orderRow}>
                <Text style={styles.orderLabel}>Total Tax</Text>
                <Text style={styles.orderValue}>15%</Text>
              </View>

              <View style={styles.grandTotalRow}>
                <Text style={styles.grandTotalLabel}>Grand Total</Text>
                <Text style={styles.grandTotalValue}>$ {totalAmount}</Text>
              </View>
            </View>
          </View>
          <View style={styles.buttonContainer}>
            <FillButton
              title="Proceed to Payment"
              onPress={() => paymentHandler()}
            />
          </View>
        </>
      )}
    </View>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal:horizontalScaleSize(15)
  },
  cartContainer: {
    height: '50%',
    width: '100%',
    gap: moderateScaleSize(10),
    paddingHorizontal: horizontalScaleSize(5),
    paddingVertical: verticalScaleSize(10),
  },
  orderContainer: {
    width: '100%',
    backgroundColor: '#EDF5FD',
    borderRadius: moderateScaleSize(12),
    borderWidth: 1.5,
    borderStyle: 'dotted',
    borderColor: COLORS.primaryColor,
    paddingHorizontal: horizontalScaleSize(18),
    paddingVertical: verticalScaleSize(15),
  },

  orderTitle: {
    fontSize: moderateScaleSize(16),
    fontWeight: '700',
    color: COLORS.textColor,
    textAlign: 'center',
    marginBottom: verticalScaleSize(20),
  },

  orderContent: {
    gap: verticalScaleSize(10),
  },

  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  orderLabel: {
    fontSize: moderateScaleSize(12),
    color: COLORS.inputColor,
    fontWeight: '500',
  },

  orderValue: {
    fontSize: moderateScaleSize(12),
    color: COLORS.inputColor,
    fontWeight: '600',
  },

  grandTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: verticalScaleSize(2),
  },

  grandTotalLabel: {
    fontSize: moderateScaleSize(15),
    fontWeight: '700',
    color: COLORS.primaryColor,
  },

  grandTotalValue: {
    fontSize: moderateScaleSize(16),
    fontWeight: '800',
    color: COLORS.primaryColor,
  },
  buttonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
