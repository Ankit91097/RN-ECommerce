import { StyleSheet } from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import OnboardingScreen from '../screens/SplashScreen/OnboardingScreen';
import SplashScreen from '../screens/SplashScreen/SplashScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Login from '../screens/AuthScreen/Login';
import Signup from '../screens/AuthScreen/Signup';
import { ONBOARDING_KEY } from '../constants/string';
import { useSelector } from 'react-redux';
import MainLayout from '../screens/MainLayout';
import ProductDetails from '../screens/HomeScreen/ProductDetails';
import ThankYouPage from '../screens/HomeScreen/ThankYouPage';

const Stack = createNativeStackNavigator();

const StackNavigator = () => {
  const { isAuthenticated } = useSelector(state => state.auth);
  const [showSplash, setShowSplash] = useState(true);
  const [onBoarding, setOnBoarding] = useState(null);

  const OnBoardingCheck = async () => {
    try {
      const check = await AsyncStorage.getItem(ONBOARDING_KEY);
      setOnBoarding(check === 'true');
    } catch (error) {
      setOnBoarding(false);
    }
  };

  const handleOnboardingComplete = useCallback(() => {
    setOnBoarding(true);
  }, []);

  useEffect(() => {
    OnBoardingCheck();
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash || onBoarding === null) {
    return <SplashScreen />;
  }
  return (
    <SafeAreaView style={styles.container}>
      <Stack.Navigator>
        {!onBoarding && (
          <Stack.Screen
            options={{ headerShown: false }}
            name="OnBoardingScreen"
          >
            {props => (
              <OnboardingScreen
                {...props}
                onComplete={handleOnboardingComplete}
              />
            )}
          </Stack.Screen>
        )}
        {isAuthenticated ? (
          <>
            <Stack.Screen
              options={{ headerShown: false }}
              name="MainLayout"
              component={MainLayout}
            />
            <Stack.Screen
              options={{ headerShown: false }}
              name="ProductDetails"
              component={ProductDetails}
            />
            <Stack.Screen
              options={{ headerShown: false }}
              name="ThankYouPage"
              component={ThankYouPage}
            />
          </>
        ) : (
          <>
            <Stack.Screen
              options={{ headerShown: false }}
              name="Login"
              component={Login}
            />
            <Stack.Screen
              options={{ headerShown: false }}
              name="Signup"
              component={Signup}
            />
          </>
        )}
      </Stack.Navigator>
    </SafeAreaView>
  );
};

export default StackNavigator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
