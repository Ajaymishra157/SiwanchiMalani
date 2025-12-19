import { View, Text, Image, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
// import HomeNavigation from './components/Navigations/Home_Navigation/HomeNavigation'
import { createDrawerNavigator } from '@react-navigation/drawer'
import CustomDrawer from './components/Common/CustomDrawer'

import Logout from './components/Home/Logout'
// import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from './components/Home/HomeScreen'
// import JobPost from './components/Screens/JobPost/JobPost'
import Navigation_Job_Post from './components/Screens/JobPost/Navigation_Job_Post'
import Navigation_MyJobs from './components/Screens/MyJobs/Navigation_MyJobs'
import Navigation_Profile from './components/Screens/Profile/Navigation_Profile'
import Navigation_AppliedJobs from './components/Screens/JobsApplied/Navigation_AppliedJobs'
import Navigation_SavedNews from './components/Screens/SavedNews/Navigation_SavedNews'
import Navigation_SavedMembers from './components/Screens/SavedMembers/Navigation_SavedMembers'
import Navigation_MyNews from './components/Screens/MyNews/Navigation_MyNews'

const MyApp = () => {
  const Drawer = createDrawerNavigator();
  
  const jobpost = require("./assets/job-offer_6140493.png");
  const posting = require("./assets/posting.png");


  return (
    // <Drawer.Navigator   drawerContent={props => <CustomDrawer {...props}/>} >

    <Drawer.Navigator drawerContent={props => <CustomDrawer {...props} />} >

      <Drawer.Screen name="HomeScreen" component={HomeScreen} options={{headerShown:false}} />
      <Drawer.Screen name="Logout" component={Logout} options={{headerShown:false}} />
      <Drawer.Screen name="Navigation_Job_Post" component={Navigation_Job_Post} options={{headerShown:false}} />
      <Drawer.Screen name="Navigation_MyJobs" component={Navigation_MyJobs} options={{headerShown:false}} />
      <Drawer.Screen name="Navigation_Profile" component={Navigation_Profile} options={{headerShown:false}} />
      <Drawer.Screen name="Navigation_AppliedJobs" component={Navigation_AppliedJobs} options={{headerShown:false}} />
      <Drawer.Screen name="Navigation_SavedNews" component={Navigation_SavedNews} options={{headerShown:false}} />
      <Drawer.Screen name="Navigation_SavedMembers" component={Navigation_SavedMembers} options={{headerShown:false}} />
      <Drawer.Screen name="Navigation_MyNews" component={Navigation_MyNews} options={{ headerShown: false }} />






      {/* <Drawer.Screen name="Settings" component={SettingsScreen} /> */}
      {/* <Drawer.Screen name="ManageJobs" component={ManageJobsScreen} /> */}

      {/* <Drawer.Screen  name='HomeScreen' component={HomeScreen} options={{drawerLabelStyle:{fontFamily:"Inter-SemiBold"},drawerLabel: 'Home',headerShown:false, drawerIcon:()=>(<Image source={homeicon} style={{height:20, width:20}} />)}}/> */}

      {/* <Drawer.Screen  name='Navigation_Job_Post' component={Navigation_Job_Post} options={{drawerLabelStyle:{fontFamily:"Inter-SemiBold"},drawerLabel: 'Post Job',headerShown:false, drawerIcon:()=>(<Image source={jobpost} style={{height:20, width:20}} />)}}/> */}

      {/* <Drawer.Screen  name='Navigation_MyJobs' component={Navigation_MyJobs} options={{drawerLabelStyle:{fontFamily:"Inter-SemiBold"},drawerLabel: 'My Jobs',headerShown:false, drawerIcon:()=>(<Image source={posting} style={{height:20, width:20}} />)}}/> */}


      {/* <Drawer.Screen  name='Navigation_Resume' component={Navigation_Resume} options={{drawerLabelStyle:{fontFamily:"Inter-SemiBold"},drawerLabel: 'My Resume',headerShown:false, drawerIcon:()=>(<Image source={posting} style={{height:20, width:20}} />)}}/> */}

      {/* <Drawer.Screen  name='Settings' component={Settings} options={{drawerLabelStyle:{fontFamily:"Inter-SemiBold"},drawerLabel: 'Settings',headerShown:false, drawerIcon:()=>(<Image source={settingIcon} style={{height:20, width:20}} />)}}/> */}

      {/* <Drawer.Screen  name='Logout' component={Logout} options={{drawerLabelStyle:{fontFamily:"Inter-SemiBold"},drawerLabel: 'Logout',headerShown:false, drawerIcon:()=>(<Image source={logouticon} style={{height:20, width:20}} />)}}/> */}

    </Drawer.Navigator>
  )
}

export default MyApp