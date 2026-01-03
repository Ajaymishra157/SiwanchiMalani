import { View, Text } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreenAboutUs from './HomeScreenAboutUs';


const NavigationAboutUs = () => {
  const Stack1 = createStackNavigator();

  return (
    <Stack1.Navigator>
      <Stack1.Screen name="HomeScreenAboutUs" component={HomeScreenAboutUs} options={{ headerShown: false, animation: 'slide_from_right' }} />
    </Stack1.Navigator>
  )
}

export default NavigationAboutUs