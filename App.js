import { View, Text, Image } from 'react-native'
import React, { useState, useEffect } from 'react'
import MyApp from './MyApp'
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LogoutHomeScreen from './components/Home/LogoutHomeScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Registration from './components/Screens/Login_and Registration/Registration';
import Registration2 from './components/Screens/Login_and Registration/Registration2';
import Navigation_MemberList from './components/Screens/Member_list/Navigation_MemberList';
import Navigation_Emergency from './components/Screens/Emergency/Navigation_Emergency';
import Navigation_News from './components/Screens/News/Navigation_News';
import NavigationAboutUs from './components/Screens/AboutUs/NavigationAboutUs';
import NavigationGallery from './components/Screens/Gallery/NavigationGallery';
import NavigationAdvanceSearch from './components/Screens/AdvanceSearch/NavigationAdvanceSearch';
import NavigationOurTeam from './components/Screens/OurTeam/NavigationOurTeam';
import Navigation_Job from './components/Screens/Job/Navigation_Job';
import Navigation_Matrimonial from './components/Screens/Matrimonial/Navigation_Matrimonial';
import Deeplinkingnavigator from './components/Deeplinkingnavigator';
import { Provider } from 'react-redux';
import { persistor, store } from './components/redux/store';
import { PersistGate } from 'redux-persist/integration/react';
import Navigation_Job_Post from './components/Screens/JobPost/Navigation_Job_Post';
import CustomBottomTabNavigator from './components/CustomBottomTabNavigator';


const App = () => {
  const Stack = createStackNavigator();
  const [userLoggedIn, setuserloggedin] = useState(null);
  // const logo = require("./assets/logoHead.png");
  const logo = require("./assets/logoAppNobg.png");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const value = await AsyncStorage.getItem('isUserLoggedIN');
        if (value) {
          setuserloggedin("MyApp");
        }
        else {
          setuserloggedin("LogoutHomeScreen");
        }
      } catch (error) {
        console.error('Error fetching login status:', error);
      }
    };

    fetchData();
  }, [])

  if (!userLoggedIn) {
    return (
      <View style={{ flex: 1, backgroundColor: "#FFD580", alignItems: "center", justifyContent: "center" }}>
        <Image source={logo} style={{ height: 50, width: 150 }} />
        <Text style={{ fontSize: 20, fontWeight: "600", color: "black" }}>Siwanchi Malani</Text>
      </View>
    )
  }
  else {

    return (
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName={userLoggedIn}>
            <Stack.Screen name="LogoutHomeScreen" component={LogoutHomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="MyApp" component={MyApp} options={{ headerShown: false }} />
            <Stack.Screen name="Registration" component={Registration} options={{ headerShown: false }} />
            <Stack.Screen name="Registration2" component={Registration2} options={{ headerShown: false }} />
            <Stack.Screen name="Navigation_Matrimonial" component={Navigation_Matrimonial} options={{ headerShown: false }} />
            <Stack.Screen name="Navigation_MemberList" component={Navigation_MemberList} options={{ headerShown: false }} />
            <Stack.Screen name="Navigation_Emergency" component={Navigation_Emergency} options={{ headerShown: false }} />
            <Stack.Screen name="Navigation_News" component={Navigation_News} options={{ headerShown: false }} />
            <Stack.Screen name="NavigationAboutUs" component={NavigationAboutUs} options={{ headerShown: false }} />
            <Stack.Screen name="NavigationGallery" component={NavigationGallery} options={{ headerShown: false }} />
            <Stack.Screen name="NavigationAdvanceSearch" component={NavigationAdvanceSearch} options={{ headerShown: false }} />
            <Stack.Screen name="NavigationOurTeam" component={NavigationOurTeam} options={{ headerShown: false }} />
            <Stack.Screen name="Navigation_Job" component={Navigation_Job} options={{ headerShown: false }} />
            <Stack.Screen name="Navigation_Job_Post" component={Navigation_Job_Post} options={{ headerShown: false }} />
            <Stack.Screen name="CustomBottomTabNavigator" component={CustomBottomTabNavigator} options={{ headerShown: false }} />
          </Stack.Navigator>
          <Deeplinkingnavigator />
        </NavigationContainer>
        </PersistGate>
      </Provider>
    )
  }
}
export default App