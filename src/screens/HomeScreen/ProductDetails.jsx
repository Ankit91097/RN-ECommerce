import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import Header from '../../components/common/Header';
import {
  horizontalScaleSize,
  moderateScaleSize,
  verticalScaleSize,
} from '../../utils/responsive';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useNavigation, useRoute } from '@react-navigation/native';
import TYPOGRAPHY from '../../constants/typography';
import { COLORS } from '../../constants/color';
import BlankButton from '../../components/buttons/BlankButton';
import FillButton from '../../components/buttons/FillButton';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { addItemToCart } from '../../redux/reducers/CartSlice';

const ProductDetails = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [quantityCount, setQuantityCount] = useState(1);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const route = useRoute();
  const { product } = route.params;

  const AddToCartHandler = async product => {
    const storedCartItems = await AsyncStorage.getItem('cartItem');

    const allCartItem = storedCartItems ? JSON.parse(storedCartItems) : [];
    console.log('All Cart', allCartItem);

    const existingProduct = allCartItem?.find(item => {
      return product.id === item.id;
    });

    let updatedCart;

    if (existingProduct) {
      updatedCart = allCartItem.map(item => {
        if (item.id === product.id) {
          return {
            ...item,
            quantityCount: item.quantityCount + quantityCount,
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
        quantityCount: quantityCount,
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
    <View style={styles.container}>
      <Header title="Product Details" />
      <ScrollView
        style={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imageContainer}>
          <Image
            style={styles.productImage}
            source={{
              uri: product.image,
            }}
          />
        </View>
        <View style={styles.productContent}>
          <View style={styles.titleContainer}>
            <View style={styles.productTitleContainer}>
              <Text style={styles.productTitle}>{product.title}</Text>
              <View style={styles.reviewContainer}>
                <Ionicons name="star" size={20} color="gold" />
                <Text style={styles.reviewRating}>{product.rating.rate}</Text>
                <Text style={styles.reviewCount}>
                  [{product.rating.count} reviews]
                </Text>
              </View>
            </View>
            <View style={styles.productPriceContainer}>
              <Text style={styles.productPrice}>Price</Text>
              <Text style={styles.productPriceValue}>$ {product.price}</Text>
            </View>
          </View>
          <View style={styles.selectColorContainer}>
            <Text style={styles.selectColorText}>Select Color</Text>
            <View style={styles.selectColor}>
              <Image
                style={styles.selectColorImage}
                source={{ uri: product.image }}
              />
            </View>
          </View>
          <View style={styles.selectColorContainer}>
            <Text style={styles.selectColorText}>Select Size</Text>
            <View style={styles.selectColor}>
              <Text style={styles.selectSizeValue}>L</Text>
            </View>
          </View>
          <View style={styles.selectColorContainer}>
            <Text style={styles.selectColorText}>Quality Count</Text>
            <View style={styles.quantityButtonWrapper}>
              <TouchableOpacity
                style={[
                  styles.quantityDecreaseButton,
                  {
                    backgroundColor:
                      quantityCount <= 1
                        ? COLORS.lightGrey
                        : COLORS.primaryColor,
                  },
                ]}
                disabled={quantityCount <= 1}
                onPress={() => setQuantityCount(prev => prev - 1)}
              >
                <Text
                  style={[
                    styles.quantityButton,
                    {
                      color:
                        quantityCount <= 1
                          ? COLORS.textColor
                          : COLORS.secondaryColor,
                    },
                  ]}
                >
                  -
                </Text>
              </TouchableOpacity>
              <Text style={styles.quantityButton}>{quantityCount}</Text>
              <TouchableOpacity
                style={styles.quantityIncreaseButton}
                onPress={() => setQuantityCount(prev => prev + 1)}
              >
                <Text
                  style={[
                    styles.quantityButton,
                    { color: COLORS.secondaryColor },
                  ]}
                >
                  +
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.selectColorContainer}>
            <Text style={styles.selectColorText}>Description</Text>
            <Text
              numberOfLines={showFullDescription ? undefined : 2}
              style={styles.productDescription}
            >
              {product.description}
            </Text>

            <TouchableOpacity
              onPress={() => setShowFullDescription(prev => !prev)}
            >
              <Text style={styles.readMoreText}>
                {showFullDescription ? 'Read Less' : 'Read More'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <View style={styles.buttonContainer}>
        <BlankButton
          title="Add To Cart"
          onPress={() => AddToCartHandler(product)}
          style={styles.actionButton}
        />
        <FillButton
          title="Buy Now"
          onPress={() => { navigation.navigate('ThankYouPage')}}
          style={styles.actionButton}
        />
      </View>
    </View>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
  },
  imageContainer: {
    width: '100%',
  },
  productImage: {
    height: verticalScaleSize(250),
    width: '100%',
    resizeMode: 'contain',
  },
  productContent: {
    flex: 1,
    paddingHorizontal: horizontalScaleSize(20),
    paddingVertical: verticalScaleSize(10),
  },
  titleContainer: {
    flexDirection: 'row',
    gap: moderateScaleSize(20),
  },
  productTitle: {
    ...TYPOGRAPHY.h5,
  },
  productTitleContainer: {
    width: '70%',
    gap: moderateScaleSize(5),
  },
  reviewContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: moderateScaleSize(5),
  },
  reviewRating: {
    ...TYPOGRAPHY.h7,
  },
  reviewCount: {
    ...TYPOGRAPHY.h8,
    color: COLORS.inputColor,
  },
  productPriceContainer: {
    width: '30%',
  },
  productPrice: {
    ...TYPOGRAPHY.h6,
    color: COLORS.inputColor,
  },
  productPriceValue: {
    ...TYPOGRAPHY.h5,
    color: COLORS.primaryColor,
  },
  selectColorContainer: {
    marginTop: horizontalScaleSize(10),
    gap: moderateScaleSize(5),
  },
  selectColorText: {
    ...TYPOGRAPHY.h6,
  },
  selectColor: {
    height: verticalScaleSize(45),
    width: horizontalScaleSize(50),
    borderRadius: moderateScaleSize(10),
    overflow: 'hidden',
    padding: moderateScaleSize(5),
    borderWidth: moderateScaleSize(3),
    borderColor: COLORS.primaryColor,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectColorImage: {
    height: '100%',
    width: '100%',
    objectFit: 'contain',
  },
  selectSizeValue: {
    ...TYPOGRAPHY.h2,
    color: COLORS.primaryColor,
  },
  quantityButtonWrapper: {
    flexDirection: 'row',
    gap: moderateScaleSize(10),
  },
  quantityDecreaseButton: {
    paddingHorizontal: horizontalScaleSize(8),
    borderRadius: moderateScaleSize(10),
  },
  quantityIncreaseButton: {
    paddingHorizontal: horizontalScaleSize(8),
    backgroundColor: COLORS.primaryColor,
    borderRadius: moderateScaleSize(10),
  },
  quantityButton: {
    ...TYPOGRAPHY.h4,
  },
  productDescription: {
    ...TYPOGRAPHY.paragraph,
    color: COLORS.inputColor,
  },
  readMoreText: {
    ...TYPOGRAPHY.h7,
    color: COLORS.primaryColor,
    fontWeight: 'bold',
    marginTop: verticalScaleSize(5),
  },
  buttonContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: moderateScaleSize(10),
    paddingHorizontal: horizontalScaleSize(15),
    paddingVertical: verticalScaleSize(10),
  },
  actionButton: {
    flex: 1,
    width: undefined,
  },
});
