import { View, Text, Image, TouchableOpacity, Modal } from 'react-native'
import React, { useEffect, useState } from 'react'
import { DrawerContentScrollView } from '@react-navigation/drawer'
import { useNavigation } from '@react-navigation/native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useDrawerStatus } from '@react-navigation/drawer';
import { API_ENDPOINTS } from '../Constant/ApiConstant'


const CustomDrawer = (props) => {

  const navigation = useNavigation();
  const [manageJobsVisible, setManageJobsVisible] = useState(false);
  const homeicon = require("../../assets/home.png");
  const homeicon2 = require("../../assets/home2.png");
  const myjob = require("../../assets/headhunting.png");
  const myjob2 = require("../../assets/headhunting2.png");
  const appliedJob = require("../../assets/job2.png");
  const appliedJob2 = require("../../assets/job22.png");
  const postjob = require("../../assets/posting.png")
  const postjob2 = require("../../assets/posting2.png")
  const profilelogo = require("../../assets/user.png");
  const profilelogo2 = require("../../assets/user2.png");
  const logouticon = require("../../assets/power.png");
  const [pageName, setPageName] = useState("HomeScreen");
  const [userId, setUserID] = useState(null)
  const [data, setData] = useState();
  const nointernetlogo = require("../../assets/nointernet.jpg");
  const [logoutModal, setLogoutModal] = useState(false);


  useEffect(() => {
    const { state } = props
    const { routes, index } = state;
    const focusedRoute = routes[index].name;
    setPageName(focusedRoute);
  })

  const isDrawerOpen = useDrawerStatus();


  useEffect(() => {
    const fetchid = async () => {
      const storedUserId = await AsyncStorage.getItem('userId');
      setUserID(storedUserId)
    }
    fetchid();
    if (userId) {
      fetchUserDetail();
    }
  }, [userId, isDrawerOpen])


  const fetchUserDetail = async () => {
    const response = await fetch(API_ENDPOINTS.USER_DETAIL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ member_id: userId }),
    });
    const result = await response.json();
    if (result.code == "200") {
      setData(result.payload[0])
    }
    else {
      try {
        await AsyncStorage.clear();
        navigation.reset({
          index: 0,
          routes: [{ name: 'LogoutHomeScreen' }],
        });
      } catch (error) {
        console.error('Error fetching login status:', error);
      }
    }
  }

  const handleLogout = async () => {


    try {
      props.navigation.closeDrawer();

      await AsyncStorage.clear();
      navigation.reset({
        index: 0,
        routes: [{ name: 'LogoutHomeScreen' }],
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleCancel = () => {
    setLogoutModal(false);
  };


  if (!data) {
    return (
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Image source={nointernetlogo} style={{ height: "100%", width: "100%" }} />
      </View>
    )
  }
  else {

    return (
      <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1, justifyContent: "space-between", paddingVertical: 20 }}>

        <View>
          <View style={{ alignItems: "center", flexDirection: "row", marginLeft: 10, gap: 10, paddingVertical: 30 }}>

            <Image resizeMode='center' source={{ uri: data.member_image }} style={{ borderRadius: 50, height: 70, width: 70, borderColor: "black", borderWidth: 1 }} />


            <View>
              <Text style={{ color: "gray", fontSize: 13, fontFamily: "Inter-Regular" }}>Good Afternoon</Text>
              <Text style={{ color: "#28282B", fontSize: 15, fontFamily: "Inter-SemiBold" }}>{data.member_name + ' ' + data.member_middel_name + ' ' + data.member_last_name}</Text>
            </View>
          </View>

          <TouchableOpacity onPress={() => { navigation.navigate("HomeScreen") }} style={{ marginLeft: 10, backgroundColor: pageName == "HomeScreen" ? "#fe6666" : "transparent", borderRadius: 5, marginRight: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10 }}>
              <Image source={pageName == "HomeScreen" ? homeicon2 : homeicon} style={{ height: 18, width: 18 }} />
              <Text style={{ marginLeft: 10, fontFamily: 'Inter-Bold', fontSize: 15, color: pageName == "HomeScreen" ? "white" : "gray" }}>Home</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => { navigation.navigate("Navigation_Profile") }} style={{ marginLeft: 10, backgroundColor: pageName == "Navigation_Profile" ? "#fe6666" : "transparent", borderRadius: 5, marginRight: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10 }}>
              <Image source={pageName == "Navigation_Profile" ? profilelogo2 : profilelogo} style={{ height: 18, width: 18 }} />
              <Text style={{ marginLeft: 10, fontFamily: 'Inter-Bold', fontSize: 15, color: pageName == "Navigation_Profile" ? "white" : "gray" }}>Profile</Text>
            </View>
          </TouchableOpacity>



          <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10, marginTop: 10 }}>
            <Text style={{ marginLeft: 10, fontFamily: 'Inter-SemiBold', fontSize: 12, color: "gray" }}>Manage Jobs</Text>
          </View>

          <TouchableOpacity onPress={() => { navigation.navigate("Navigation_Job_Post"); }} style={{ marginLeft: 10, backgroundColor: pageName == "Navigation_Job_Post" ? "#fe6666" : "transparent", borderRadius: 5, marginRight: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10 }}>
              <Image source={pageName == "Navigation_Job_Post" ? postjob : postjob2} style={{ height: 18, width: 18 }} />
              <Text style={{ marginLeft: 10, fontFamily: 'Inter-Bold', fontSize: 15, color: pageName == "Navigation_Job_Post" ? "white" : "gray" }}>Post Jobs</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => { navigation.navigate("Navigation_MyJobs") }} style={{ marginLeft: 10, backgroundColor: pageName == "Navigation_MyJobs" ? "#fe6666" : "transparent", borderRadius: 5, marginRight: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10 }}>
              <Image source={pageName == "Navigation_MyJobs" ? myjob2 : myjob} style={{ height: 18, width: 18 }} />
              <Text style={{ marginLeft: 10, fontFamily: 'Inter-Bold', fontSize: 15, color: pageName == "Navigation_MyJobs" ? "white" : "gray" }}>My Jobs</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => { navigation.navigate("Navigation_AppliedJobs") }} style={{ marginLeft: 10, backgroundColor: pageName == "Navigation_AppliedJobs" ? "#fe6666" : "transparent", borderRadius: 5, marginRight: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10 }}>
              <Image source={pageName == "Navigation_AppliedJobs" ? appliedJob2 : appliedJob} style={{ height: 18, width: 18 }} />
              <Text style={{ marginLeft: 10, fontFamily: 'Inter-Bold', fontSize: 15, color: pageName == "Navigation_AppliedJobs" ? "white" : "gray" }}>Applied Jobs</Text>
            </View>
          </TouchableOpacity>



          <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10, marginTop: 10 }}>
            <Text style={{ marginLeft: 10, fontFamily: 'Inter-SemiBold', fontSize: 12, color: "gray" }}>Saved Content</Text>
          </View>

          <TouchableOpacity onPress={() => { navigation.navigate("Navigation_SavedNews") }} style={{ marginLeft: 10, backgroundColor: pageName == "Navigation_SavedNews" ? "#fe6666" : "transparent", borderRadius: 5, marginRight: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10 }}>
              <Image source={pageName == "Navigation_SavedNews" ? myjob2 : myjob} style={{ height: 18, width: 18 }} />
              <Text style={{ marginLeft: 10, fontFamily: 'Inter-Bold', fontSize: 15, color: pageName == "Navigation_SavedNews" ? "white" : "gray" }}>Saved News</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => { navigation.navigate("Navigation_SavedMembers") }} style={{ marginLeft: 10, backgroundColor: pageName == "Navigation_SavedMembers" ? "#fe6666" : "transparent", borderRadius: 5, marginRight: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10 }}>
              <Image source={pageName == "Navigation_SavedNews" ? myjob2 : myjob} style={{ height: 18, width: 18 }} />
              <Text style={{ marginLeft: 10, fontFamily: 'Inter-Bold', fontSize: 15, color: pageName == "Navigation_SavedMembers" ? "white" : "gray" }}>Saved Matrimonial Members</Text>
            </View>
          </TouchableOpacity>

          <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10, marginTop: 10 }}>
            <Text style={{ marginLeft: 10, fontFamily: 'Inter-SemiBold', fontSize: 12, color: "gray" }}>Manage MyNews</Text>
          </View>

          <TouchableOpacity onPress={() => { navigation.navigate("Navigation_MyNews"); }} style={{ marginLeft: 10, backgroundColor: pageName == "Navigation_MyNews" ? "#fe6666" : "transparent", borderRadius: 5, marginRight: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10 }}>
              <Image source={pageName == "Navigation_MyNews" ? myjob2 : myjob} style={{ height: 18, width: 18 }} />
              <Text style={{ marginLeft: 10, fontFamily: 'Inter-Bold', fontSize: 15, color: pageName == "Navigation_MyNews" ? "white" : "gray" }}>Manage News</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View>

          <TouchableOpacity
            onPress={() => {
              props.navigation.closeDrawer(); // 👈 pehle drawer close
              setTimeout(() => {
                setLogoutModal(true); // 👈 phir modal show
              }, 200); // animation ke liye
            }}
            style={{ marginLeft: 10 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10 }}>
              <Image source={logouticon} style={{ height: 18, width: 18 }} />
              <Text style={{ marginLeft: 10, fontFamily: 'Inter-Bold', fontSize: 15, color: "gray" }}>Logout</Text>
            </View>
          </TouchableOpacity>

          <Modal
            transparent
            visible={logoutModal}
            animationType="fade"
            onRequestClose={handleCancel}
          >
            <TouchableOpacity style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.5)',
              justifyContent: 'center',
              alignItems: 'center'
            }}

              onPress={handleCancel}
              activeOpacity={1}>
              <View style={{
                width: '80%',
                backgroundColor: 'white',
                borderRadius: 15,
                padding: 20,
                alignItems: 'center',
              }
              }
                onStartShouldSetResponder={() => true} // Prevent modal from closing on content click
                onTouchEnd={e => e.stopPropagation()}>
                <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 20 }}>Are you sure you want to logout?</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
                  <TouchableOpacity onPress={handleCancel} style={{ flex: 1, marginRight: 10, paddingVertical: 12, borderRadius: 10, backgroundColor: '#ccc', alignItems: 'center' }}>
                    <Text style={{ fontWeight: '600', color: '#555' }}>No</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={handleLogout} style={{ flex: 1, marginLeft: 10, paddingVertical: 12, borderRadius: 10, backgroundColor: '#f75353ff', alignItems: 'center' }}>
                    <Text style={{ fontWeight: '700', color: 'white' }}>Yes</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          </Modal>

        </View>



      </DrawerContentScrollView>




    )
  }
}

export default CustomDrawer