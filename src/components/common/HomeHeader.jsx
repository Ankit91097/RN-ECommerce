import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { moderateScaleSize } from '../../utils/responsive';
import TYPOGRAPHY from '../../constants/typography';
import { useSelector } from 'react-redux';

const HomeHeader = () => {
  const { user } = useSelector(state => state.auth);
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Image
          source={{
            uri: 'https://imgs.search.brave.com/p_L4wZgId2oLirVrK-1mUkG5rVplsj8pZhDf48jhj9U/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE3/OTU2MzU0NjM3NDIt/YzlkODA2M2IyYjcx/P2ZtPWpwZyZxPTYw/Jnc9MzAwMCZhdXRv/PWZvcm1hdCZmaXQ9/Y3JvcCZpeGxpYj1y/Yi00LjEuMCZpeGlk/PU5Id3hNakEzZkRB/PQ',
          }}
          style={styles.profileImage}
          resizeMode="cover"
        />
        <View style={styles.contentContainer}>
          <View>
            <Text>Welcome</Text>
            <Text style={styles.contentContainerHeading}>{user.name}</Text>
          </View>
          <View style={styles.iconContainer}>
            <Ionicons name="search-outline" size={30} color="grey" />
            <Ionicons name="notifications" size={30} color="grey" />
          </View>
        </View>
      </View>
    </View>
  );
};

export default HomeHeader;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: moderateScaleSize(10),
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  contentContainer: {
    width: '80%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contentContainerHeading: {
    ...TYPOGRAPHY.h6,
  },
  iconContainer: {
    flexDirection: 'row',
    gap: moderateScaleSize(20),
  },
});
