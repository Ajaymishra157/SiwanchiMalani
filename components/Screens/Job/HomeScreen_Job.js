import { View, Text, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native'
import React, { useState, useEffect } from 'react'
import HeaderwithBack from '../../Common/HeaderwithBack'
import JobListComponent from './JobListComponent'
import { useNavigation } from '@react-navigation/native'
import Collapsible from 'react-native-collapsible'
import ShimmerComp from './ShimmerComp'
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator'
import { API_ENDPOINTS } from '../../Constant/ApiConstant'



const HomeScreen_Job = () => {
  const [data, setData] = useState(null);
  const navigation = useNavigation();
  const rightArrow = require("../../../assets/right-arrow.png");
  const filtericon = require("../../../assets/filter.png");
  const [collapsedState, setCollapasedState] = useState(true);
  const [genderType, setgenderType] = useState(null);
  const [city, setcity] = useState(null);
  const [salary, setsalary] = useState(null);
  const nojoblogo = require("../../../assets/nojobs-removebg-preview.png");


  const toggleCollapse = () => {
    setCollapasedState(!collapsedState);
  }

  const startfilter = async () => {
    toggleCollapse();
    const response = await fetch(API_ENDPOINTS.JOB_LIST, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ search: city, text: salary, details: genderType }),
    });
    const result = await response.json();
    if (result.code == "200") {
      setData(result.payload);

    }
    else {
      setData("NoData");
    }
  }



  const fetchJobList = async () => {
    const response = await fetch(API_ENDPOINTS.JOB_SEARCH, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });
    const result = await response.json();
    if (result.code == "200") {
      setData(result.payload);
    }
    else {
      setData("NoData");
    }
  }

  useEffect(() => {
    fetchJobList();
  }, [])

  const moveToJobDetail = (id) => {
    navigation.navigate("Job_Detail", { id });
  }


  return (
    <View style={{ flex: 1 }}>
      <HeaderwithBack />
      <View style={{ flexDirection: 'row', justifyContent: "flex-end", paddingHorizontal: 5 }}>
        <TouchableOpacity onPress={toggleCollapse} style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
          <Image source={filtericon} style={{ height: 16, width: 16 }} />
          <Text style={{ color: "#1a6dab", fontSize: 16, fontFamily: "Inter-Regular" }}>Filter</Text>
        </TouchableOpacity>

      </View>

      <Collapsible collapsed={collapsedState} style={{ width: "100%" }}>

        <View style={{ gap: 10, backgroundColor: "white", paddingHorizontal: 15, margin: 5, paddingVertical: 5, width: "100%" }}>

          <View style={{ flexDirection: "row", justifyContent: "space-between", }}>

            <View style={{ width: "45%" }} >
              <Text style={{ fontSize: 15, color: "#4D3951", fontFamily: "Inter-SemiBold" }}>Salary</Text>
              <TextInput placeholder='Expected Salary' placeholderTextColor={"gray"} onChangeText={(salary) => setsalary(salary)} style={{ borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 0, paddingHorizontal: 5, fontFamily: "Inter-Regular", fontSize: 14, color: "black" }} />
            </View>

            <View style={{ width: "45%" }}>
              <Text style={{ fontSize: 15, color: "#4D3951", fontFamily: "Inter-SemiBold" }}>City</Text>
              <TextInput placeholder='City Name' placeholderTextColor={"gray"} onChangeText={(mycity) => setcity(mycity)} style={{ borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 0, paddingHorizontal: 5, fontFamily: "Inter-Regular", fontSize: 14, color: "black" }} />
            </View>
          </View>


          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>

            <View >
              <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: 'Inter-Bold' }}>Gender</Text>

              <View style={{ flexDirection: "row" }}>
                <View style={{ flexDirection: "row", justifyContent: "flex-start", paddingBottom: 5, gap: 10, flexWrap: "wrap" }}>
                  <TouchableOpacity onPress={() => setgenderType("Male")} style={{ borderRadius: 15, borderWidth: 1, borderColor: genderType == "Male" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: genderType == "Male" ? "#EBF3FE" : "white" }}>
                    <Text style={{ color: genderType == "Male" ? "#3463AC" : "#4D3951", fontSize: 12, fontFamily: "Inter-Regular" }}>Male</Text>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => setgenderType("Female")} style={{ borderRadius: 15, borderWidth: 1, borderColor: genderType == "Female" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: genderType == "Female" ? "#EBF3FE" : "white" }}>
                    <Text style={{ color: genderType == "Female" ? "#3463AC" : "#4D3951", fontSize: 12, fontFamily: "Inter-Regular" }}>Female</Text>
                  </TouchableOpacity>


                  <TouchableOpacity onPress={() => setgenderType("Any")} style={{ borderRadius: 15, borderWidth: 1, borderColor: genderType == "Any" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: genderType == "Any" ? "#EBF3FE" : "white" }}>
                    <Text style={{ color: genderType == "Any" ? "#3463AC" : "#4D3951", fontSize: 12, fontFamily: "Inter-Regular" }}>Any</Text>
                  </TouchableOpacity>

                </View>
              </View>
            </View>

            <View style={{ justifyContent: "center", alignItems: "flex-end" }}>
              <TouchableOpacity style={{ backgroundColor: "teal", paddingHorizontal: 15, borderRadius: 5, paddingVertical: 7 }} onPress={startfilter}>
                <Text style={{ color: "white", fontSize: 15, textAlign: "center", fontFamily: "Inter-Medium" }}>Filter</Text>
              </TouchableOpacity>
            </View>

          </View>


        </View>

      </Collapsible>


      <ScrollView>
        {

          !data ? <ShimmerComp /> : data == "NoData" ?

            (<View style={{ justifyContent: "center", alignItems: "center", flex: 1 }}>
              <Image source={nojoblogo} style={{ width: "90%", height: 400 }} />
              <Text style={{ fontSize: 15, color: "black", fontFamily: 'Inter-Bold' }}>No Job Found</Text>
            </View>)

            : data.map((item, index) => (
              <JobListComponent
                key={index}
                job_title={item.job_title}
                job_company_name={item.job_company_name}
                job_experience={item.job_experience}
                job_required_skills={item.job_required_skills}
                onArrowPress={() => moveToJobDetail(item.id)} // pass function for arrow only
              />
            ))


        }

      </ScrollView>
      <View>
        <CustomBottomTabNavigator />
      </View>
    </View>
  )
}

export default HomeScreen_Job