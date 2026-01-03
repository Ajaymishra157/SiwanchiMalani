import { View, Text } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen_Job from './HomeScreen_Job';
import Job_Detail from './Job_Detail';
import Job_user_type from './Job_user_type';


const Navigation_Job = () => {
  const Stack2 = createStackNavigator();
  return (
    <Stack2.Navigator >
      <Stack2.Screen name="Job_user_type" component={Job_user_type} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack2.Screen name="HomeScreen_Job" component={HomeScreen_Job} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack2.Screen name="Job_Detail" component={Job_Detail} options={{ headerShown: false, animation: 'slide_from_right' }} />


    </Stack2.Navigator>
  )
}

export default Navigation_Job