import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import NewsCategoryList from './NewsCategoryList';
import NewsList from './NewsList';
import NewsDetail from './NewsDetail';



const Navigation_News = () => {
  const Stack2 = createStackNavigator();
  return (
    <Stack2.Navigator>
      <Stack2.Screen name="NewsCategoryList" component={NewsCategoryList} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack2.Screen name="NewsList" component={NewsList} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack2.Screen name="NewsDetail" component={NewsDetail} options={{ headerShown: false, animation: 'slide_from_right' }} />
    </Stack2.Navigator>
  )
}

export default Navigation_News