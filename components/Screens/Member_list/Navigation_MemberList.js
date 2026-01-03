import { View, Text } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
// import {createNativeStackNavigator} from '@react-navigation/native-stack';

import AllMemberList from './AllMemberList';
import MemberDetail from './MemberDetail';

const Navigation_MemberList = () => {
  const Stack1 = createStackNavigator();
  return (
    <Stack1.Navigator>
      <Stack1.Screen name="AllMemberList" component={AllMemberList} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack1.Screen name="MemberDetail" component={MemberDetail} options={{ headerShown: false, animation: 'slide_from_right' }} />

    </Stack1.Navigator>
  )
}

export default Navigation_MemberList