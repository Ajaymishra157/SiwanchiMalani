import { View, Text, Image, TouchableOpacity, StyleSheet, Modal, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import Component_SingleMember from '../Member_list/Component_SingleMember'
import { useNavigation } from '@react-navigation/native'
import ShimmerComp from './ShimmerComp'
import HeaderwithBack from '../../Common/HeaderwithBack'
import AsyncStorage from '@react-native-async-storage/async-storage'
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator'
import { API_ENDPOINTS } from '../../Constant/ApiConstant'

const HomeScreen_Emergency = () => {
  const [selectProfession, setSelectProfession] = useState("BLOOD");
  const downarrow = require("../../../assets/down-filled-triangular-arrow.png");
  const [dataToShow, setDataToShow] = useState(null);
  const [selectCity, setSelectCity] = useState("City");
  const [selectBG, setSelectBG] = useState("Blood Group");
  const [modalVisible, setmodalVisible] = useState(false);
  const [modalBloodVisible, setmodalBloodVisible] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigation = useNavigation();
  const nodatalogo = require("../../../assets/nojobfound.jpg");

  const [data, setcitydata] = useState(null);
  const dataBlood = [{ "BloodGroup": "All" }, { "BloodGroup": "A+" }, { "BloodGroup": "B+" }, { "BloodGroup": "AB+" }, { "BloodGroup": "O+" }, { "BloodGroup": "O-" }];

  const moveToDetailPage = (id) => {
    navigation.navigate("MemberDetail", { userid: id })
  }
  const checkLoginStatus = async () => {
    const token = await AsyncStorage.getItem('userId');
    setIsLoggedIn(!!token);
  }

  useEffect(() => {
    checkLoginStatus()
  }, [])

  const toggleAndCity = (city) => {
    setSelectCity(city)
    setmodalVisible(false)
  }

  const toggleAndBlood = (bgroup) => {
    setSelectBG(bgroup)
    setmodalBloodVisible(false)
  }

  const filterprofession = async () => {
    setDataToShow(null)
    if (selectProfession != "BLOOD") {
      const response = await fetch(API_ENDPOINTS.SEARCH_PROFESSION_CITY, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ search: selectProfession, text: null }),
      });
      const result = await response.json();
      if (result.code == 200) {
        setDataToShow(result.payload)
      }
      else {
        setDataToShow("NoData");
      }
    }

    else {
      if (selectBG != "Blood Group" && selectCity != "City" && selectBG != "All" && selectCity != "All") {

        const response = await fetch(API_ENDPOINTS.SEARCH_BLOODGROUP_CITY, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ search: selectBG, text: selectCity }),
        });
        const result = await response.json();
        if (result.code == 200) {
          setDataToShow(result.payload)
        }
        else {
          setDataToShow("NoData");
        }
      }
      else if ((selectBG == "Blood Group" || selectBG == 'All') && (selectCity != "City" && selectCity != 'All')) {

        const response = await fetch(API_ENDPOINTS.SEARCH_BLOODGROUP_CITY, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ search: "Blood Group", text: selectCity }),
        });
        const result = await response.json();
        if (result.code == 200) {
          setDataToShow(result.payload)
        }
        else {
          setDataToShow("NoData");
        }
      }

      else if ((selectBG != "Blood Group" && selectBG != "All") && (selectCity == "City" || selectCity == 'All')) {

        const response = await fetch(API_ENDPOINTS.SEARCH_BLOODGROUP_CITY, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ search: selectBG, text: "City" }),
        });
        const result = await response.json();
        if (result.code == 200) {
          setDataToShow(result.payload)
        }
        else {
          setDataToShow("NoData");
        }
      }

      else if ((selectBG == "Blood Group" || selectBG == 'All') && (selectCity == "City" || selectCity == 'All')) {
        const response = await fetch(API_ENDPOINTS.SEARCH_BLOODGROUP_CITY, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ search: "Blood Group", text: "City" }),
        });
        const result = await response.json();
        if (result.code == 200) {
          setDataToShow(result.payload)
        }
        else {
          setDataToShow("NoData");
        }
      }
    }

  }


  const cityfetcherAPI = async () => {
    const response = await fetch(API_ENDPOINTS.CITY_LIST_EMERGENCY, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });
    const result = await response.json();
    setcitydata(result.payload);
  }

  useEffect(() => {
    filterprofession();
    cityfetcherAPI();
  }, [selectProfession, selectCity, selectBG])

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <HeaderwithBack />

      <View>
        <View style={{ flexDirection: "row", justifyContent: "center", width: "95%", alignSelf: "center" }}>
          <TouchableOpacity onPress={() => setSelectProfession("BLOOD")} style={[styles.professionstyle, { backgroundColor: (selectProfession === "BLOOD" ? "#EDEDED" : "white") }]}><Text style={{ fontSize: 12, color: "black", fontFamily: "Inter-Medium" }}>BLOOD</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => setSelectProfession("DOCTOR")} style={[styles.professionstyle, { backgroundColor: (selectProfession === "DOCTOR" ? "#EDEDED" : "white") }]}><Text style={{ fontSize: 12, color: "black", fontFamily: "Inter-Medium" }}>DOCTOR</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => setSelectProfession("POLICE")} style={[styles.professionstyle, { backgroundColor: (selectProfession === "POLICE" ? "#EDEDED" : "white") }]}><Text style={{ fontSize: 12, color: "black", fontFamily: "Inter-Medium" }}>POLICE</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => setSelectProfession("ADVOCATE")} style={[styles.professionstyle, { backgroundColor: (selectProfession === "ADVOCATE" ? "#EDEDED" : "white") }]}><Text style={{ fontSize: 12, color: "black", fontFamily: "Inter-Medium" }}>ADVOCATE</Text></TouchableOpacity>
        </View>
        <View style={{ height: 5, backgroundColor: "#EDEDED", width: "95%", alignSelf: "center" }}></View>
      </View>

      {selectProfession == "BLOOD" ?

        (<View style={{ alignSelf: "center", marginVertical: 5 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>

            <TouchableOpacity onPress={() => setmodalVisible(true)} style={{ borderRadius: 5, flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#DBDBDB", width: "47.5%", paddingHorizontal: 8, paddingVertical: 3 }}>
              <Text style={{ color: "black", fontFamily: "Inter-Medium", fontSize: 12 }}>{selectCity}</Text>
              <Image source={downarrow} style={{ height: 10, width: 10 }} />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setmodalBloodVisible(true)} style={{ borderRadius: 5, flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "47.5%", backgroundColor: "#DBDBDB", paddingHorizontal: 8, paddingVertical: 3 }}>
              <Text style={{ color: "black", fontFamily: "Inter-Medium", fontSize: 12 }}>{selectBG}</Text>
              <Image source={downarrow} style={{ height: 10, width: 10 }} />
            </TouchableOpacity>
          </View>
        </View>) : <></>
      }

      <View style={{ alignSelf: "center", flex: 1 }}>

        {
          !dataToShow ? <ShimmerComp /> : (dataToShow == "NoData" ?

            <View style={{ justifyContent: "center", alignItems: "center" }}>
              <Image source={nodatalogo} style={{ width: 300, height: 300 }} />
              <Text style={{ color: "red", fontSize: 20, marginTop: 10, fontFamily: 'Inter-Medium' }}>NO   {selectProfession == "BLOOD" ? "BLOOD  DONER" : selectProfession}   FOUND</Text>
            </View>


            :

            <View style={{}}>
              <FlatList
                data={dataToShow}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item, index }) => (
                  <TouchableOpacity
                    onPress={() => moveToDetailPage(item.id)} style={{ marginVertical: 5 }}
                  >
                    <Component_SingleMember
                      id={item.id}
                      name={item.member_name}
                      city={item.city}
                      phone_no={item.member_mobile_no1}
                      img={item.member_image}
                      isLoggedIn={isLoggedIn}
                    />
                  </TouchableOpacity>
                )}


              />
            </View>
          )
        }
      </View>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setmodalVisible(false)}
      >
        <TouchableOpacity activeOpacity={1} onPress={() => setmodalVisible(false)} style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.7)" }}>
          <View style={style.optionvalue}>
            <View style={[style.listVal, { borderBlockColor: "black", borderBottomWidth: 2 }]}>
              <Text style={{ color: "black", fontSize: 20, paddingLeft: 10, fontFamily: 'Inter-Bold' }}>Select City Name</Text>
            </View>
            <TouchableOpacity style={style.listVal} onPress={() => toggleAndCity("All")}>
              <View>
                <Text style={{ color: "gray", fontSize: 18, paddingLeft: 10, fontFamily: 'Inter-Regular' }}>All</Text>
              </View>
            </TouchableOpacity>
            <FlatList
              data={data}
              renderItem={({ item, index }) => (
                <TouchableOpacity style={style.listVal} onPress={() => toggleAndCity(item.city)}>
                  <View>
                    <Text style={{ color: "gray", fontSize: 18, paddingLeft: 10, fontFamily: 'Inter-Regular' }}>{item.city}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>


      <Modal
        animationType="fade"
        transparent={true}
        visible={modalBloodVisible}
        onRequestClose={() => setmodalBloodVisible(false)}
      >
        <TouchableOpacity activeOpacity={1} onPress={() => setmodalBloodVisible(false)} style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.7)" }}>
          <View style={style.optionvalue}>
            <View style={[style.listVal, { borderBlockColor: "black", borderBottomWidth: 2 }]}>
              <Text style={{ color: "black", fontSize: 20, paddingLeft: 10, fontFamily: 'Inter-Bold' }}>Select Bloog Group</Text>
            </View>
            <FlatList

              data={dataBlood}
              renderItem={({ item, index }) => (
                <TouchableOpacity style={style.listVal} onPress={() => toggleAndBlood(item.BloodGroup)}>
                  <View>
                    <Text style={{ color: "gray", fontSize: 18, paddingLeft: 10, fontFamily: 'Inter-Regular' }}>{item.BloodGroup}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
      <View>
        <CustomBottomTabNavigator />
      </View>
    </View>
  )
}

const style = StyleSheet.create({
  "outer": {
    width: "90%",
    height: 50,
    backgroundColor: "white",
    alignSelf: "center",
    borderRadius: 5,
    justifyContent: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 5,
  },
  "optionvalue": {
    marginTop: 5,
    height: 300,
    backgroundColor: "white",
    width: "90%",
    alignSelf: "center",
    borderRadius: 5,
    alignSelf: "center",
  },
  "listVal": {
    width: "90%",
    alignSelf: "center",
    marginTop: 5,
    height: 50,
    borderBottomWidth: 1,
    justifyContent: "center",
  },
});

const styles = StyleSheet.create({
  professionstyle: {
    width: "25%",
    alignItems: "center",
    paddingVertical: 5,
    borderTopRightRadius: 5,
    borderTopLeftRadius: 5
  }
})

export default HomeScreen_Emergency