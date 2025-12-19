import { View, Text, Image, ScrollView, TextInput, TouchableOpacity, Linking, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import HeaderwithBack from '../../Common/HeaderwithBack';
import { useNavigation } from '@react-navigation/native';
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';



const HomeScreenAboutUs = () => {
  const navigation = useNavigation()
  const rightArrow = require("../../../assets/right-arrow.png");
  const [data, setData] = useState(null);
  const [name, setName] = useState(null);
  const [mobile, setMobile] = useState(null);
  const [subject, setSubject] = useState(null);
  const [message, setMessage] = useState(null);
  const [formInvalid, setFormInvalid] = useState(false);

  const fetchAboutUsDetail = async () => {
    const response = await fetch(API_ENDPOINTS.ABOUT_US_DETAIL, {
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
  }

  const sendFormData = async () => {
    if (name && mobile && subject && message) {
      setFormInvalid(false)
      const response = await fetch(API_ENDPOINTS.ABOUT_US_FORM, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ about_us_contact_name: name, about_us_contact_mobile: mobile, about_us_contact_subject: subject, about_us_contact_message: message }),
      });
      const result = await response.json();
      if (result.code == "200") {
      }
    }
    else {
      setFormInvalid(true)
    }
  }

  useEffect(() => {
    fetchAboutUsDetail();
  }, [])

  return (

    <View style={{ flex: 1 }}>
      <HeaderwithBack />

      {
        data ? (<ScrollView showsVerticalScrollIndicator={false}>
          <View style={{ padding: 10 }}>
            <View style={{ shadowColor: "gray", elevation: 5, paddingHorizontal: 10, backgroundColor: "white", borderRadius: 5, paddingVertical: 15 }}>
              <Text style={{ color: "black", marginBottom: 10, fontFamily: "Inter-Bold", fontSize: 18 }}>About Us</Text>
              <Text style={{ color: "gray", fontFamily: "Inter-Regular" }}>{data[0].details}</Text>
            </View>
          </View>

          <View style={{ padding: 10 }}>
            <View style={{ shadowColor: "gray", elevation: 5, paddingHorizontal: 10, backgroundColor: "white", borderRadius: 5, paddingVertical: 15 }}>
              <Text style={{ color: "black", fontFamily: "Inter-Bold", fontSize: 18, marginBottom: 10 }}>Contact Info</Text>
              <Text style={{ color: "gray", fontFamily: "Inter-Regular" }}>{data[0].address}</Text>

              <Text style={{ color: "gray", fontFamily: "Inter-Regular", marginTop: 10 }}>Society Reg : {data[0].society_reg}</Text>
              <Text style={{ color: "gray", fontFamily: "Inter-Regular", }}>Trust Reg : {data[0].trust_reg}</Text><Text style={{ color: "gray", fontWeight: "400", fontSize: 16 }}>Email:{data[0].email}</Text>
              <Text style={{ color: "gray", fontFamily: "Inter-Regular" }}>Web: {data[0].webstie}</Text>
            </View>
          </View>

          {/* <View style={{ padding: 10 }}>
            <View style={{ shadowColor: "gray", elevation: 5, paddingHorizontal: 10, backgroundColor: "white", borderRadius: 5, paddingVertical: 15 }}>
             <View style={{flexDirection:"row", justifyContent:"space-between", alignItems:"center"}}>

              <Text style={{ color: "black", fontWeight: "700", fontSize: 24, marginBottom: 10 }}>Contact Form</Text>
              {
                formInvalid?<Text style={{ color: "red", fontWeight: "600", fontSize: 18, marginBottom: 10 }}>Invalid Data</Text>:<></>
              }
              

             </View>

              <View style={{ gap: 10 }}>
                <TextInput placeholder='Name' onChangeText={(txt)=>setName(txt)} placeholderTextColor={"black"} style={{ backgroundColor: "#d9d9d9", fontSize: 15, padding: 0, paddingHorizontal: 10, borderRadius: 5 }} />

                <TextInput placeholder='Mobile' onChangeText={(mob)=>setMobile(mob)} placeholderTextColor={"black"} style={{ backgroundColor: "#d9d9d9", fontSize: 15, padding: 0, paddingHorizontal: 10, borderRadius: 5 }} />

                <TextInput placeholder='Subject' onChangeText={(sub)=>setSubject(sub)} placeholderTextColor={"black"} style={{ backgroundColor: "#d9d9d9", fontSize: 15, padding: 0, paddingHorizontal: 10, borderRadius: 5 }} />

                <TextInput editable
                  multiline
                  numberOfLines={4} onChangeText={(msg)=>setMessage(msg)} placeholder='Message' placeholderTextColor={"black"} style={{ backgroundColor: "#d9d9d9", fontSize: 15, padding: 0, paddingHorizontal: 10, borderRadius: 5, textAlignVertical: 'top', }} />

                <View style={{ alignItems: "flex-start" }}>
                  <TouchableOpacity onPress={sendFormData} style={{ paddingHorizontal: 10, paddingVertical: 5, backgroundColor: "#ff5a00", borderRadius: 5 }}>
                    <Text style={{ color: "white", fontSize: 22, fontWeight: "700" }}>Submit</Text>
                  </TouchableOpacity>
                </View>


              </View>


            </View>
          </View> */}

        </ScrollView>) : <></>
      }


      <View>
        <CustomBottomTabNavigator />
      </View>
    </View>
  )
}

export default HomeScreenAboutUs