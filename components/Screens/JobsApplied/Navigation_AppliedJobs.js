import { View, Text } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import HomeAppliedJobs from './HomeAppliedJobs';
import Job_Detail from './Job_Detail';


const Navigation_AppliedJobs = () => {
  const Stack2 = createStackNavigator();
  return (
    <Stack2.Navigator>
      <Stack2.Screen name="HomeAppliedJobs" component={HomeAppliedJobs} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack2.Screen name="Job_Detail" component={Job_Detail} options={{ headerShown: false, animation: 'slide_from_right' }} />


    </Stack2.Navigator>
  )
}

export default Navigation_AppliedJobs