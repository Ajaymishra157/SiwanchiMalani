import { View, Text } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import HomeProfle from './HomeProfle';
import EditProfile from './EditProfile';





const Navigation_Profile = () => {
  const Stack2 = createStackNavigator();
  return (
    <Stack2.Navigator>
      <Stack2.Screen name="HomeProfle" component={HomeProfle} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack2.Screen name="EditProfile" component={EditProfile} options={{ headerShown: false, animation: 'slide_from_right' }} />



    </Stack2.Navigator>
  )
}

export default Navigation_Profile