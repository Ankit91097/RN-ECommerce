import { FlatList, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import TYPOGRAPHY from '../../constants/typography';
import {
  horizontalScaleSize,
  moderateScaleSize,
  verticalScaleSize,
} from '../../utils/responsive';
import CategoryHeadings from '../../components/ui/CategoryHeadings';
import { useDispatch, useSelector } from 'react-redux';
import { getAllProducts } from '../../redux/reducers/productSlice';
import ProductCard from '../../components/ui/ProductCard';
import HomeHeader from '../../components/common/HomeHeader';

const Home = () => {
  const { products, loading, error } = useSelector(state => state.products);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const dispatch = useDispatch();

  const uniqueCategory = React.useMemo(() => {
    return ['All', ...new Set(products?.map(product => product.category))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') {
      return products;
    }

    return products.filter(product => product.category === selectedCategory);
  }, [products, selectedCategory]);

  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);

  return (
    <View style={styles.container}>
      <HomeHeader />
      <View style={styles.categoryContainer}>
        <Text style={styles.categoryHeading}>Category</Text>
        <View style={styles.categoryHeaderContainer}>
          <FlatList
            data={uniqueCategory}
            renderItem={({ item }) => (
              <CategoryHeadings
                title={item}
                selected={selectedCategory === item}
                onPress={() => setSelectedCategory(item)}
              />
            )}
            keyExtractor={item => item}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
        </View>
        <View style={styles.productContainer}>
          <FlatList
            data={filteredProducts}
            renderItem={({ item }) => <ProductCard product={item} />}
            numColumns={2}
            keyExtractor={item => item.id}
            columnWrapperStyle={styles.productRow}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.productList}
          />
        </View>
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: horizontalScaleSize(15),
  },
  categoryContainer: {
    flex: 1,
  },
  categoryHeading: {
    ...TYPOGRAPHY.h5,
  },
  categoryHeaderContainer: {
    display: 'flex',
    flexDirection: 'row',
    gap: moderateScaleSize(10),
    marginTop: verticalScaleSize(5),
  },
  productContainer: {
    flex: 1,
    width: '100%',
    paddingVertical: verticalScaleSize(10),
    paddingHorizontal: horizontalScaleSize(10),
  },
  productList: {
    paddingVertical: moderateScaleSize(8),
    gap: moderateScaleSize(10),
  },
  productRow: {
    justifyContent: 'space-between',
    marginBottom: moderateScaleSize(5),
  },
});
