import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import HomeSavedMembers from './HomeSavedMembers';



const Navigation_SavedMembers = () => {
  const Stack2 = createStackNavigator();
  return (
    <Stack2.Navigator>
      <Stack2.Screen name="HomeSavedMembers" component={HomeSavedMembers} options={{ headerShown: false, animation: 'slide_from_right' }} />
      {/* <Stack2.Screen name="NewsDetail" component={NewsDetail} options={{headerShown:false}}/> */}
    </Stack2.Navigator>
  )
}

export default Navigation_SavedMembers
