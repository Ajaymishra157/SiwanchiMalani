import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import Add_News from './Add_News';
import Mynews_list from './Mynews_list';
import Update_news from './Update_news';
import MyNews_detail from './MyNews_detail';

const Navigation_MyNews = () => {
  const Stack2 = createStackNavigator();
  return (
    <Stack2.Navigator>
      <Stack2.Screen name="Mynews_list" component={Mynews_list} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack2.Screen name="Add_News" component={Add_News} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack2.Screen name="Update_news" component={Update_news} options={{ headerShown: false, animation: 'slide_from_right' }} />
      <Stack2.Screen name="MyNews_detail" component={MyNews_detail} options={{ headerShown: false, animation: 'slide_from_right' }} />
    </Stack2.Navigator>
  )
}

export default Navigation_MyNews