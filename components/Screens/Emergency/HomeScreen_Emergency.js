import { View, Text, Image, TouchableOpacity, StyleSheet, Modal, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import Component_SingleMember from '../Member_list/Component_SingleMember'
import { useNavigation } from '@react-navigation/native'
import ShimmerComp from './ShimmerComp'
import HeaderwithBack from '../../Common/HeaderwithBack'
import AsyncStorage from '@react-native-async-storage/async-storage'
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator'
import { API_ENDPOINTS } from '../../Constant/ApiConstant'
import Entypo from 'react-native-vector-icons/Entypo'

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

  const [imageModalVisible, setImageModalVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedLetter, setSelectedLetter] = useState(null);

  const [data, setcitydata] = useState(null);
  const [loading, setLoading] = useState(false); // Add loading state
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
    setLoading(true);
    setDataToShow(null);

    try {
      if (selectProfession !== "BLOOD") {
        // For DOCTOR, POLICE, ADVOCATE
        const response = await fetch(API_ENDPOINTS.SEARCH_PROFESSION_CITY, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            search: selectProfession,
            text: null
          }),
        });

        const result = await response.json();
        if (result.code === 200 && result.payload && result.payload.length > 0) {
          setDataToShow(result.payload);
        } else {
          setDataToShow("NoData");
        }
      } else {
        // For BLOOD
        let searchQuery = selectBG;
        let cityQuery = selectCity;

        // Handle "All" selection
        if (selectBG === "Blood Group" || selectBG === "All") {
          searchQuery = null;
        }

        if (selectCity === "City" || selectCity === "All") {
          cityQuery = null;
        }

        const response = await fetch(API_ENDPOINTS.SEARCH_BLOODGROUP_CITY, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            search: searchQuery,
            text: cityQuery
          }),
        });

        const result = await response.json();
        if (result.code === 200 && result.payload && result.payload.length > 0) {
          setDataToShow(result.payload);
        } else {
          setDataToShow("NoData");
        }
      }
    } catch (error) {
      console.error("Filter error:", error);
      setDataToShow("NoData");
    } finally {
      setLoading(false);
    }
  }

  const cityfetcherAPI = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.CITY_LIST_EMERGENCY, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      });
      const result = await response.json();
      if (result.code === 200) {
        setcitydata(result.payload);
      }
    } catch (error) {
      console.error("City fetch error:", error);
    }
  }

  useEffect(() => {
    filterprofession();
  }, [selectProfession, selectCity, selectBG])

  useEffect(() => {
    cityfetcherAPI();
  }, [])

  const openImageModal = (imgUri, firstLetter) => {
    setSelectedImage(imgUri);
    setSelectedLetter(firstLetter);
    setImageModalVisible(true);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
    setSelectedLetter(null);
    setImageModalVisible(false);
  };


  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <HeaderwithBack />

      <View>
        <View style={{ flexDirection: "row", justifyContent: "center", width: "95%", alignSelf: "center" }}>
          <TouchableOpacity
            onPress={() => setSelectProfession("BLOOD")}
            style={[styles.professionstyle, { backgroundColor: (selectProfession === "BLOOD" ? "#EDEDED" : "white") }]}
          >
            <Text style={{ fontSize: 12, color: "black", fontFamily: "Inter-Medium" }}>BLOOD</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setSelectProfession("DOCTOR")}
            style={[styles.professionstyle, { backgroundColor: (selectProfession === "DOCTOR" ? "#EDEDED" : "white") }]}
          >
            <Text style={{ fontSize: 12, color: "black", fontFamily: "Inter-Medium" }}>DOCTOR</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setSelectProfession("POLICE")}
            style={[styles.professionstyle, { backgroundColor: (selectProfession === "POLICE" ? "#EDEDED" : "white") }]}
          >
            <Text style={{ fontSize: 12, color: "black", fontFamily: "Inter-Medium" }}>POLICE</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setSelectProfession("ADVOCATE")}
            style={[styles.professionstyle, { backgroundColor: (selectProfession === "ADVOCATE" ? "#EDEDED" : "white") }]}
          >
            <Text style={{ fontSize: 12, color: "black", fontFamily: "Inter-Medium" }}>ADVOCATE</Text>
          </TouchableOpacity>
        </View>
        <View style={{ height: 5, backgroundColor: "#EDEDED", width: "95%", alignSelf: "center" }}></View>
      </View>

      {selectProfession === "BLOOD" ? (
        <View style={{ alignSelf: "center", marginVertical: 5 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <TouchableOpacity
              onPress={() => setmodalVisible(true)}
              style={{
                borderRadius: 5,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: "#DBDBDB",
                width: "47.5%",
                paddingHorizontal: 8,
                paddingVertical: 3
              }}
            >
              <Text style={{ color: "black", fontFamily: "Inter-Medium", fontSize: 12 }}>{selectCity}</Text>
              <Image source={downarrow} style={{ height: 10, width: 10 }} />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setmodalBloodVisible(true)}
              style={{
                borderRadius: 5,
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                width: "47.5%",
                backgroundColor: "#DBDBDB",
                paddingHorizontal: 8,
                paddingVertical: 3
              }}
            >
              <Text style={{ color: "black", fontFamily: "Inter-Medium", fontSize: 12 }}>{selectBG}</Text>
              <Image source={downarrow} style={{ height: 10, width: 10 }} />
            </TouchableOpacity>
          </View>
        </View>
      ) : null}

      <View style={{ marginHorizontal: 5, flex: 1 }}>
        {loading || !dataToShow ? (
          <FlatList
            data={[1, 2, 3, 4, 5]}
            keyExtractor={(item) => item.toString()}
            renderItem={() => <ShimmerComp />}
            showsVerticalScrollIndicator={false}
          />
        ) : dataToShow === "NoData" ? (
          <View style={{ justifyContent: "center", alignItems: "center", flex: 1 }}>
            <Image source={nodatalogo} style={{ width: 300, height: 300 }} />
            <Text style={{ color: "red", fontSize: 20, marginTop: 10, fontFamily: 'Inter-Medium' }}>
              NO {selectProfession === "BLOOD" ? "BLOOD DONER" : selectProfession} FOUND
            </Text>
          </View>
        ) : (
          <FlatList
            data={dataToShow}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => moveToDetailPage(item.id)}
                style={{ marginVertical: 5 }}
              >
                <Component_SingleMember
                  id={item.id}
                  name={item.member_name}
                  city={item.city}
                  phone_no={item.member_mobile_no1}
                  img={item.member_image}
                  isLoggedIn={isLoggedIn}
                  onImagePress={(img, firstLetter) => openImageModal(img, firstLetter)}
                />
              </TouchableOpacity>
            )}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      {/* Modals remain the same */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setmodalVisible(false)}
      >
        {/* ... modal content ... */}
      </Modal>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalBloodVisible}
        onRequestClose={() => setmodalBloodVisible(false)}
      >
        {/* ... modal content ... */}
      </Modal>

      <Modal
        transparent={true}
        visible={imageModalVisible}
        animationType="fade"
        onRequestClose={closeImageModal}
      >
        {/* ... modal content ... */}
      </Modal>

      <Modal
        visible={imageModalVisible}
        transparent
        animationType="fade"
        onRequestClose={closeImageModal}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={closeImageModal}
          style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.8)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <View
            style={{
              width: 280,
              height: 280,
              borderRadius: 140,
              backgroundColor: '#fff',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {selectedImage ? (
              <Image
                source={{ uri: selectedImage }}
                style={{
                  width: 260,
                  height: 260,
                  borderRadius: 130,
                }}
                resizeMode="cover"
              />
            ) : (
              <View
                style={{
                  width: 260,
                  height: 260,
                  borderRadius: 130,
                  backgroundColor: '#ef4444',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text
                  style={{
                    fontSize: 72,
                    color: '#fff',
                    fontFamily: 'Inter-Bold',
                  }}
                >
                  {selectedLetter}
                </Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </Modal>


      <View>
        <CustomBottomTabNavigator />
      </View>
    </View>
  )
}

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