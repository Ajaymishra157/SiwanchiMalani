import { View, Text } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import Home_CategoryList from './Home_CategoryList';
import ImageListing from './ImageListing';

const NavigationGallery = () => {
  const Stack1 = createStackNavigator();
  return (
    <Stack1.Navigator>
      <Stack1.Screen name="Home_CategoryList" component={Home_CategoryList} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack1.Screen name="ImageListing" component={ImageListing} options={{ headerShown: false, animation: 'slide_from_right' }} />


    </Stack1.Navigator>
  )
}

export default NavigationGallery