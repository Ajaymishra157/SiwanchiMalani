import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen_Emergency from './HomeScreen_Emergency';
import MemberDetail from '../Member_list/MemberDetail';

const Navigation_Emergency = () => {
  const Stack1 = createStackNavigator();
  return (
    <Stack1.Navigator>
      <Stack1.Screen name="HomeScreen_Emergency" component={HomeScreen_Emergency} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack1.Screen name="MemberDetail" component={MemberDetail} options={{ headerShown: false, animation: 'slide_from_right' }} />
    </Stack1.Navigator>
  )
}

export default Navigation_Emergency