import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import TabNavigator from '../routes/TabNavigator';

const MainLayout = () => {
  return (
    <View style={styles.container}>
      <TabNavigator />
    </View>
  );
};

export default MainLayout;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
