import { View, Text, TouchableOpacity, Image, ScrollView, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header from '../../Common/Header'
import MynewsComponennt from './MynewsComponennt'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useFocusEffect } from '@react-navigation/native'
import { API_ENDPOINTS } from '../../Constant/ApiConstant'

const Mynews_list = ({ navigation }) => {
  const deletei = require("../../../assets/delete.png");
  const editi = require("../../../assets/editicon.png");
  const add = require("../../../assets/add.png");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [userId, setuserId] = useState(null);
  const [data, setData] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      const fetchData = async () => {
        const storedUserId = await AsyncStorage.getItem('userId');
        setuserId(storedUserId);
      };
      fetchData();
      fetch_my_news();
    }, [userId])
  );

  const fetch_my_news = async () => {
    const response = await fetch(API_ENDPOINTS.MY_NEWS_LIST, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ member_id: userId }),
    });
    const result = await response.json();
    if (result.code == 200) {
      setData(result.payload);
    }
  };

  const handleDelete = async (newsId) => {
    const response = await fetch(API_ENDPOINTS.DELETE_NEWS, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ news_id: newsId, member_id: userId }),
    });
    const result = await response.json();
    if (result.code === 200) {
      Alert.alert("Success", result.message);
      setConfirmDelete(false);
      fetch_my_news();
    } else {
      Alert.alert("Error", result.message);
    }
  }

  const confirmDeleteHandler = (newsId) => {
    Alert.alert(
      "Confirm Deletion",
      "Are you sure you want to delete this news?",
      [
        {
          text: "Cancel",
          onPress: () => setConfirmDelete(false),
          style: "cancel"
        },
        { text: "OK", onPress: () => handleDelete(newsId) }
      ]
    );
  };

  const moveToUpdatePage = (newsItem) => {
    navigation.navigate("Update_news", {
      newsItem, // Pass the entire newsItem object
      userId
    });
  };


  return (
    <View style={{ flex: 1 }}>
      <Header />
      <View style={{ backgroundColor: '#fff', marginTop: 10, flex: 1, marginBottom: 10 }}>
        <ScrollView keyboardShouldPersistTaps='handled'>
          {data.map((newsItem, index) => (
            <TouchableOpacity onPress={() => navigation.navigate("MyNews_detail", { id: newsItem.id })} key={index} activeOpacity={0.8} style={{ marginHorizontal: 7 }}>
              <MynewsComponennt
                newsTitle={newsItem.news_title}
                newsTag={newsItem.news_tag}
                newsImage={newsItem.news_image}
              />
              <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 5 }}>
                <Text style={{ fontSize: 13, color: "gray", fontFamily: 'Inter-SemiBold' }}>{newsItem.post_time}</Text>
                <View style={{ flexDirection: "row", gap: 10, paddingRight: 8 }}>
                  <TouchableOpacity onPress={() => moveToUpdatePage(newsItem)} style={{ flexDirection: "row", gap: 5 }}>
                    <Image source={editi} style={{ height: 20, width: 20, tintColor: '#000' }} />
                    <Text style={{ fontSize: 13, fontFamily: "Inter-SemiBold", color: "black" }}>Update</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => confirmDeleteHandler(newsItem.id)} style={{ flexDirection: "row", gap: 5 }}>
                    <Image source={deletei} style={{ height: 20, width: 20 }} />
                    <Text style={{ fontSize: 13, fontFamily: "Inter-SemiBold", color: "#000" }}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={{ borderBottomWidth: 1, borderBottomColor: "gray", height: 1, width: "100%", alignSelf: "center", marginTop: 10 }}></View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity onPress={() => { navigation.navigate("Add_News") }} style={{ padding: 20, paddingBottom: 30, position: 'absolute', bottom: 0, right: 0 }}>
          <View style={{ borderRadius: 30, height: 50, width: 50, backgroundColor: "#1F8268", justifyContent: 'center' }} >
            <Image source={add} style={{ height: 36, width: 36, alignSelf: 'center' }} />
          </View>
        </TouchableOpacity>
      </View>
    </View >
  )
}

export default Mynews_list