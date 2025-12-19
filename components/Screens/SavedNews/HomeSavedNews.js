import { View, Text, FlatList, TouchableOpacity, ScrollView, Image, Share } from 'react-native'
import React, { useState, useEffect } from 'react'
import Header from '../../Common/Header'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import NewsListComponent2 from '../News/NewsListComponent2';
import { flingGestureHandlerProps } from 'react-native-gesture-handler/lib/typescript/handlers/FlingGestureHandler';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';


export default function HomeSavedNews() {

  const [userId, setuserId] = useState(null);
  const [data, setdata] = useState(null);
  const navigation = useNavigation();
  const nodata = require("../../../assets/nojobfound.jpg");
  const saveLogoDark = require("../../../assets/saveDark.png");
  const saveLogoHallow = require("../../../assets/saveHallow.png");
  const shareicon = require('../../../assets/share.png');

  const fetchSavedNews = async () => {
    const response = await fetch(API_ENDPOINTS.LIST_SAVED_NEWS, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ member_id: userId }),
    });
    const result = await response.json();
    if (result.code == "200") {
      setdata(result.payload)
    }
    else {
      setdata("");
    }
  }

  const saveThisNews = async (newsID) => {
    const response = await fetch(API_ENDPOINTS.SAVE_NEWS, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ member_id: userId, news_id: newsID }),
    });

    const result = await response.json();
    if (result.code == "200") {
    }
    fetchSavedNews();
  }

  const shareThisNews = async (newsID) => {
    try {
      const url = `${API_ENDPOINTS.NEWS_DETAIL_URL}/${newsID}`;
      await Share.share({
        message: `Check out our home page: ${url}`,
      });
    } catch (error) {
      console.log('Error sharing:', error.message);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      const fetchData = async () => {
        const storedUserId = await AsyncStorage.getItem('userId');
        setuserId(storedUserId);

        if (userId) {
          fetchSavedNews();
        }
      };
      fetchData();
    }, [userId])
  );


  if (data) {
  }
  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <Header />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ paddingHorizontal: 5, flex: 1 }}>
          {
            (data && data.length > 0) ? data.map((item, index) => (
              <TouchableOpacity activeOpacity={0.5} key={index} onPress={() => navigation.navigate("NewsDetail", { id: item.id })} >
                <NewsListComponent2 news_date={item.news_date} news_heading={item.news_title} news_image={item.Image} news_place={item.news_place} news_time={item.news_time} news_tag={item.news_tag} />
                <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 5 }}>
                  <Text style={{ fontSize: 13, color: "gray", fontFamily: 'Inter-SemiBold' }}>{item.post_time} | {item.news_place}</Text>
                  <View style={{ flexDirection: "row", gap: 10, paddingRight: 15 }}>
                    <TouchableOpacity activeOpacity={1} onPress={() => saveThisNews(item.id)} style={{ flexDirection: "row", gap: 5 }}>
                      {
                        item.issave === "notsave" ?
                          <Image source={saveLogoHallow} style={{ height: 17, width: 15 }} /> :
                          <Image source={saveLogoDark} style={{ height: 17, width: 15 }} />
                      }
                      <Text style={{ fontSize: 13, fontFamily: "Inter-SemiBold", color: "black" }}>Save</Text>
                    </TouchableOpacity>
                    <TouchableOpacity activeOpacity={1} onPress={() => shareThisNews(item.id)} style={{ flexDirection: "row", gap: 5 }}>
                      <Image source={shareicon} style={{ height: 18, width: 15, tintColor: '#000' }} />
                      <Text style={{ fontSize: 13, fontFamily: "Inter-SemiBold", color: "#000" }}>Share</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={{ borderBottomWidth: 1, borderBottomColor: "gray", height: 1, width: "95%", alignSelf: "center", marginTop: 10 }}></View>
              </TouchableOpacity>

            )) : <View style={{ justifyContent: "center", alignItems: "center", flex: 1, backgroundColor: "white" }}>
              <Image source={nodata} style={{ width: "90%", height: 400 }} />
            </View>
          }
        </View>
      </ScrollView>

    </View>
  )
}