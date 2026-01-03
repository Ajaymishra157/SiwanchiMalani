import { View, Text } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreenOurTeam from './HomeScreenOurTeam';
import MemberDetail from '../Member_list/MemberDetail';


const NavigationOurTeam = () => {
  const Stack2 = createStackNavigator();
  return (
    <Stack2.Navigator>
      <Stack2.Screen name="HomeScreenOurTeam" component={HomeScreenOurTeam} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack2.Screen name="MemberDetail" component={MemberDetail} options={{ headerShown: false, animation: 'slide_from_right' }} />

    </Stack2.Navigator>
  )
}

export default NavigationOurTeam