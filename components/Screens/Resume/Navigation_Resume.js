import { View, Text } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import Home_Resume from './Home_Resume';


const Navigation_Resume = () => {
  const Stack1 = createStackNavigator();
  return (
    <Stack1.Navigator>
      <Stack1.Screen name="Home_Resume" component={Home_Resume} options={{ headerShown: false, animation: 'slide_from_right' }} />

    </Stack1.Navigator>
  )
}

export default Navigation_Resume