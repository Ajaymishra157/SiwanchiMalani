import { View, Text, ScrollView, Image } from 'react-native';
import React, { useState, useCallback, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HeaderwithBack from '../../Common/HeaderwithBack';
import Component_SingleMember1 from '../Matrimonial/Component_SingleMember1';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';

const HomeSavedMembers = () => {
  const [data, setData] = useState([]);
  const [details_id, setDetails_id] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [status, setstatus] = useState("notsave");
  const nodata = require("../../../assets/nojobfound.jpg");

  const fetchSavedMembers = async () => {
    if (!details_id) return; // Ensure details_id is not null

    try {
      const response = await fetch(API_ENDPOINTS.FETCH_SAVED_MEMBERS, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ details_id: details_id }),
      });
      const result = await response.json();
      if (result.code == "200") {
        setData(result.Payload);
      } else {
        setData([]);
      }
    } catch (error) {
      console.error('Error fetching saved members:', error);
      setData([]);
    }
  };

  const handleSave = async (member_id) => {
    setstatus(!status);
    const response = await fetch(API_ENDPOINTS.SAVE_MEMBER, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        member_id: member_id,
        details_id: details_id
      }),
    });
    const result = await response.json();
    if (result.code == "200") {
    }
    fetchSavedMembers();
  };

  useEffect(() => {
    const checkLoginStatus = async () => {
      const token = await AsyncStorage.getItem('userId');
      setIsLoggedIn(!!token);
    };
    checkLoginStatus();
  }, []);

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        const storedUserId = await AsyncStorage.getItem('details_id');
        setDetails_id(storedUserId);
        if (storedUserId) {
          fetchSavedMembers();
        }
      };
      fetchData();
    }, [])
  );

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <HeaderwithBack />
      <ScrollView>
        {data && data.length > 0 ? (
          data.map((item, index) => (
            <View key={index} style={{ marginVertical: 5 }}>
              <Component_SingleMember1
                id={item.id}
                name={item.member_name}
                city={item.city}
                img={item.member_image}
                phone_no={item.member_mobile_no1}
                youtube={item.member_youtube_link}
                instagram={item.member_instagram_link}
                facebook={item.facebook_link}
                isLoggedIn={isLoggedIn}
                isSaved={item.issaved}
                onSavePress={() => handleSave(item.id)}
              />
            </View>
          ))
        ) : (
          <View style={{ justifyContent: "center", alignItems: "center", flex: 1, backgroundColor: "white" }}>
            <Image source={nodata} style={{ width: "90%", height: 400 }} />
          </View>
        )}
      </ScrollView>
    </View>
  );
}

export default HomeSavedMembers;
