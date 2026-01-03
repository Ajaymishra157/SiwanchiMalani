import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeAdvanceSearch from './HomeAdvanceSearch';

const NavigationAdvanceSearch = () => {
  const Stack1 = createStackNavigator();
  return (
    <Stack1.Navigator>
      <Stack1.Screen name="HomeAdvanceSearch" component={HomeAdvanceSearch} options={{ headerShown: false, animation: 'slide_from_right' }} />
    </Stack1.Navigator>
  )
}

export default NavigationAdvanceSearch