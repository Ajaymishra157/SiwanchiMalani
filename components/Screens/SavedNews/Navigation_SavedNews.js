import React from 'react'
import { View, Text } from 'react-native'
import { createStackNavigator } from '@react-navigation/stack';
import HomeSavedNews from './HomeSavedNews';
import NewsDetail from './NewsDetail';



const Navigation_SavedNews = () => {
  const Stack2 = createStackNavigator();
  return (
    <Stack2.Navigator>
      <Stack2.Screen name="HomeSavedNews" component={HomeSavedNews} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack2.Screen name="NewsDetail" component={NewsDetail} options={{ headerShown: false, animation: 'slide_from_right' }} />
    </Stack2.Navigator>
  )
}

export default Navigation_SavedNews
