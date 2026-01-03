import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header from '../../Common/Header'
import JobListComponent from './JobListComponent'
import { useNavigation } from '@react-navigation/native'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native'
import { API_ENDPOINTS } from '../../Constant/ApiConstant'

const HomeAppliedJobs = () => {
  const [data, setData] = useState(null);
  const navigation = useNavigation();
  const [userId, setuserId] = useState(null);
  const rightArrow = require("../../../assets/right-arrow.png");
  const appliedJob = require("../../../assets/appliedJob.jpg");



  const fetchAppliedJobList = async () => {
    const response = await fetch(API_ENDPOINTS.JOB_APPLIED_LIST, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ member_id: userId }),
    });
    const result = await response.json();
    if (result.code == "200") {
      setData(result.payload);
    }
  }

  // useEffect(() => {
  //   const fetchData = async () => {
  //     const storedUserId = await AsyncStorage.getItem('userId');
  //     setuserId(storedUserId);
  //   };

  //   fetchData()
  //   if (userId) {
  //     fetchAppliedJobList();
  //   }
  // }, [userId])

  useFocusEffect(
    React.useCallback(() => {
      const fetchData = async () => {
        const storedUserId = await AsyncStorage.getItem('userId');
        setuserId(storedUserId);
      };

      fetchData();
      if (userId) {
        fetchAppliedJobList();
      }
    }, [userId])
  );

  const moveToJobDetail = (id) => {
    navigation.navigate("Job_Detail", { id });
  }


  return (
    <View style={{ flex: 1 }}>
      <Header />

      <ScrollView contentContainerStyle={{ flex: 1 }}>
        {
          data ? data.map((item, index) => (
            <TouchableOpacity onPress={() => moveToJobDetail(item.id)}>
              <JobListComponent key={index} job_title={item.job_title} job_company_name={item.job_company_name} job_experience={item.job_experience} job_required_skills={item.job_required_skills} resume_entrydate={item.resume_entrydate} />
            </TouchableOpacity>
          )) :
            <View style={{ justifyContent: "center", alignItems: "center", gap: 10, flex: 1, backgroundColor: "white" }}>
              <Image source={appliedJob} style={{ height: 400, width: 400 }} />

              <View style={{ flexDirection: "row", gap: 10, justifyContent: "center", alignItems: "center" }}>
                <Text style={{ color: "black", fontFamily: "Inter-Regular" }}>Looking for a job?</Text>
                <TouchableOpacity onPress={() => navigation.navigate("Navigation_Job")} style={{ padding: 10, borderRadius: 5, backgroundColor: "#5ae4a8" }}>
                  <Text style={{ color: "black", fontFamily: "Inter-Bold" }}>Find Job Now</Text>
                </TouchableOpacity>
              </View>
            </View>
        }

      </ScrollView>
    </View>
  )
}

export default HomeAppliedJobs