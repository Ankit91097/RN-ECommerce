import React, { useState, useRef } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

import { ONBOARDING_KEY, onboardingData } from '../../constants/string';
import OnboardingItem from '../../components/ui/OnboardingItem';
import CustomButton from '../../components/buttons/FillButton';
import { COLORS } from '../../constants/color';
import { horizontalScaleSize, moderateScaleSize, verticalScaleSize } from '../../utils/responsive';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OnboardingScreen = ({ navigation, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const flatListRef = useRef(null);

  const viewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const finishOnboarding = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    } catch (error) {
      console.log('Error saving onboarding state:', error);
    }

    if (onComplete) {
      onComplete();
    } else {
      navigation.replace('Login');
    }
  };

  const handleNext = async () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      await finishOnboarding();
    }
  };

  const handleSkip = async () => {
    await finishOnboarding();
  };

  const isLastSlide = currentIndex === onboardingData.length - 1;

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        renderItem={({ item }) => <OnboardingItem item={item} />}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onViewableItemsChanged={viewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
      />

      <View style={styles.dotsContainer}>
        {onboardingData.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentIndex === index ? styles.activeDot : styles.inactiveDot,
            ]}
          />
        ))}
      </View>

      <View style={styles.footer}>
        <CustomButton
          title={isLastSlide ? 'Get Started' : 'Next'}
          onPress={handleNext}
        />

        <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondaryColor,
    paddingBottom: moderateScaleSize(40),
  },

  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: moderateScaleSize(30),
  },

  dot: {
    height: 8,
    borderRadius: moderateScaleSize(4),
    marginHorizontal: horizontalScaleSize(4),
  },

  activeDot: {
    width: horizontalScaleSize(20),
    backgroundColor: COLORS.primaryColor,
  },

  inactiveDot: {
    width: horizontalScaleSize(8),
    backgroundColor: '#D3D3D3',
  },

  footer: {
    alignItems: 'center',
  },

  skipButton: {
    marginTop: verticalScaleSize(15),
  },

  skipText: {
    color: '#1E74FD',
    fontSize: moderateScaleSize(14),
    fontWeight: '500',
  },
});
