import { View, Text, ActivityIndicator } from 'react-native'
import React, { useState, useEffect } from 'react'
import Home_Select_Gender from './Home_Select_Gender'
import { createStackNavigator } from '@react-navigation/stack';
import Form_Filter from './Form_Filter';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Filter_List from './Filter_List';

const Navigation_Matrimonial = () => {
  const Stack1 = createStackNavigator();

  const [member_id, setuserId] = useState(null);
  const [Home, setHome] = useState(null);

  const insertmatrimonialfilter = async () => {
    const url = 'https://trust.webmastersinfotech.in/trust/api/matrimonial/check_If_User_Exist.php';
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ "member_id": member_id }),
    });
    const result = await response.json();
    console.log("result aya hai", result);
    if (result.code == "200") {
      setHome("Filter_List");
    }
    else if (result.code == "201") {
      setHome("Home_Select_Gender");

    }
  }


  useEffect(() => {
    const fetchData = async () => {
      const storedUserId = await AsyncStorage.getItem('userId');
      setuserId(storedUserId);
    };
    fetchData()

    if (member_id) {
      insertmatrimonialfilter()
    }

  }, [member_id])

  if (Home) {



    return (
      <Stack1.Navigator initialRouteName={Home}>
        <Stack1.Screen name="Home_Select_Gender" component={Home_Select_Gender} options={{ headerShown: false }} />
        <Stack1.Screen name="Form_Filter" component={Form_Filter} options={{ headerShown: false }} />
        <Stack1.Screen name="Filter_List" component={Filter_List} options={{ headerShown: false }} />
      </Stack1.Navigator>
    )
  }
  else {
    return (
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <ActivityIndicator size="large" color="#fe0000" />
      </View>
    )
  }
}



export default Navigation_Matrimonial