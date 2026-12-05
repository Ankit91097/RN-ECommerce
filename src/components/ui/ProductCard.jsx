import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import {
  horizontalScaleSize,
  moderateScaleSize,
  verticalScaleSize,
} from '../../utils/responsive';
import TYPOGRAPHY from '../../constants/typography';
import { COLORS } from '../../constants/color';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { addItemToCart } from '../../redux/reducers/CartSlice';

const ProductCard = ({ product }) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const AddToCartHandler = async product => {
    const storedCartItems = await AsyncStorage.getItem('cartItem');

    const allCartItem = storedCartItems ? JSON.parse(storedCartItems) : [];

    const existingProduct = allCartItem?.find(item => {
      return product.id === item.id;
    });

    let updatedCart;

    if (existingProduct) {
      updatedCart = allCartItem.map(item => {
        if (item.id === product.id) {
          return {
            ...item,
            quantityCount: item.quantityCount + 1,
          };
        }

        return item;
      });
    } else {
      const item = {
        id: product.id,
        title: product.title,
        price: product.price,
        description: product.description,
        category: product.category,
        image: product.image,
        rate: product.rating.rate,
        count: product.rating.count,
        quantityCount: 1,
      };

      updatedCart = [...allCartItem, item];
    }

    await AsyncStorage.setItem('cartItem', JSON.stringify(updatedCart));

    dispatch(addItemToCart(updatedCart));

    navigation.navigate('MainLayout', {
      screen: 'Cart',
    });
  };

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={() =>
        navigation.navigate('ProductDetails', {
          product,
        })
      }
      style={styles.productCard}
    >
      <Image
        style={styles.productImage}
        source={{
          uri: product.image,
        }}
      />
      <View style={styles.productContent}>
        <Text style={styles.productName} numberOfLines={1} ellipsizeMode="tail">
          {product.title}
        </Text>
        <View style={styles.productRatingContainer}>
          <Ionicons name="star" size={20} color="gold" />
          <Text>{product.rating.rate}</Text>
        </View>
        <View style={styles.productPriceContainer}>
          <Text style={styles.productPrice}>$ {product.price}</Text>
          <View style={styles.productAddButton}>
            <TouchableOpacity onPress={() => AddToCartHandler(product)}>
              <Ionicons name="add" size={20} color={COLORS.secondaryColor} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  productCard: {
    height: verticalScaleSize(160),
    width: horizontalScaleSize(140),
    borderRadius: moderateScaleSize(20),
    flexDirection: 'column',
    alignItems: 'center',
    gap: moderateScaleSize(5),
    paddingVertical: moderateScaleSize(10),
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
  productImage: {
    width: '70%',
    height: '60%',
    borderRadius: moderateScaleSize(10),
    overflow: 'hidden',
    objectFit: 'contain',
  },
  productContent: {
    backgroundColor: 'white',
    height: '45%',
    width: '100%',
    paddingVertical: verticalScaleSize(3),
    paddingHorizontal: horizontalScaleSize(10),
    flexDirection: 'column',
    justifyContent: 'center',
  },
  productName: {
    ...TYPOGRAPHY.paragraph,
  },
  productRatingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScaleSize(5),
  },
  productPriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  productPrice: {
    ...TYPOGRAPHY.h6,
  },
  productAddButton: {
    backgroundColor: COLORS.primaryColor,
    borderRadius: moderateScaleSize(20),
    padding: moderateScaleSize(2),
  },
});
