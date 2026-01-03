import { View, Text } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import MyJobList from './MyJobList';
import Job_Detail from './Job_Detail';
import UpdateJob from './UpdateJob';



const Navigation_MyJobs = () => {
  const Stack1 = createStackNavigator();
  return (
    <Stack1.Navigator screenOptions={{ animation: 'slide_from_right' }}>
      <Stack1.Screen name="MyJobList" component={MyJobList} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack1.Screen name="Job_Detail" component={Job_Detail} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack1.Screen name="UpdateJob" component={UpdateJob} options={{ headerShown: false, animation: 'slide_from_right' }} />
    </Stack1.Navigator>
  )
}

export default Navigation_MyJobs