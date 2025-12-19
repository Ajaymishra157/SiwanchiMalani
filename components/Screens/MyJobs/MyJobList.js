import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native'
import React, { useState, useEffect } from 'react'
import Header from '../../Common/Header'
import AsyncStorage from '@react-native-async-storage/async-storage';
import MyJobComponents from './MyJobComponents';
import { useNavigation } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';

const MyJobList = () => {
  const [userId, setuserId] = useState(null);
  const [data, setData] = useState(null);
  const navigation = useNavigation();
  const rightArrow = require("../../../assets/right-arrow.png");
  const nojobimage = require("../../../assets/nojobfound.jpg");

  const fetchData = async () => {
    try {
      const storedUserId = await AsyncStorage.getItem('userId');
      const result = await fetchSearchedData(storedUserId);
      if (result.code == "200") {
        setData(result.payload);
      }
      else {
        setData(null);
      }
    } catch (error) {
      setData(null);
      console.error('Error fetching data:', error);
    }
  };


  useFocusEffect(
    React.useCallback(() => {
      fetchData();
    }, [])
  );

  const fetchSearchedData = async (storedUserId) => {
    const response = await fetch(API_ENDPOINTS.JOB_POSTED_BY_USER, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ member_id: storedUserId }),
    });
    const result = await response.json();
    return result

  }

  const handleDelete = (id) => {
    const updatedJobComponents = data.filter((item) => item.id !== id);
    setData(updatedJobComponents);
    fetchData();
  };



  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <Header />

      <ScrollView >
        {
          data ? data.map((item, index) => (
            <TouchableOpacity key={index} onPress={() => navigation.navigate("Job_Detail", { id: item.id })}>
              <MyJobComponents id={item.id} onDelete={() => handleDelete(item.id)} companyName={item.job_company_name} title={item.job_title} date={item.entrydate} />
            </TouchableOpacity>
          )) :
            <View style={{ justifyContent: "center", alignItems: "center", gap: 10, backgroundColor: "white", flex: 1 }} >
              <Image source={nojobimage} style={{ height: 500, width: 500 }} />
              <TouchableOpacity onPress={() => { navigation.navigate("Navigation_Job_Post") }} style={{ backgroundColor: "#007cff", padding: 10, borderRadius: 5 }}><Text style={{ color: "white", fontFamily: "Inter-Regular" }}>Post Jobs</Text></TouchableOpacity>
            </View>

        }
      </ScrollView>
    </View>
  )
}

export default MyJobList