import { View, Text, Image, TouchableOpacity, ScrollView, Alert, Modal, ImageBackground } from 'react-native'
import React, { useState, useEffect } from 'react'
import Header from '../../Common/Header'
import { useNavigation } from '@react-navigation/native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useFocusEffect } from '@react-navigation/native';
import Collapsible from 'react-native-collapsible'
import ImagePicker from 'react-native-image-crop-picker';
import { API_ENDPOINTS } from '../../Constant/ApiConstant'

const HomeProfle = () => {
  const [userimg, setuserImg] = useState(null);
  const [coverphoto, setCoverphoto] = useState(null);
  const [editoptionsModal, setEditOptionsModal] = useState(false);
  const [fullscreenImageVisible, setFullscreenImageVisible] = useState(false);
  const [fullscreenImageUri, setFullscreenImageUri] = useState('');

  const [collapsedState, setCollapasedState] = useState(true);
  const toggleCollapse = () => {
    setCollapasedState(!collapsedState);
  }
  const navigation = useNavigation()
  const location = require("../../../assets/place.png")
  const callImg = require("../../../assets/call2.png")
  const location2 = require("../../../assets/placeholder1.png")
  const edit = require("../../../assets/editing.png")
  const yticon = require("../../../assets/youtube.png");
  const igicon = require("../../../assets/Instagram_icon.png.webp")
  const fbicon = require("../../../assets/facebook.png")
  const [userId, setUserID] = useState(null)
  const [data, setData] = useState();
  const cameralogo = require("../../../assets/camera.png");
  const BloodGroupLogo = require("../../../assets/DetailIcon/blood-type.png")
  const maritalLogo = require("../../../assets/DetailIcon/divorce.png")
  const edicationLogo = require("../../../assets/DetailIcon/education.png")
  const birthdateLogo = require("../../../assets/DetailIcon/birthdate.png");
  const mailLogo = require("../../../assets/DetailIcon/email.png");
  const marraigeDateLogo = require("../../../assets/DetailIcon/marraigeDate.png");
  const websiteLogo = require("../../../assets/DetailIcon/website.png");
  const landmarkLogo = require("../../../assets/DetailIcon/landmark.png");
  const officeAddress = require("../../../assets/DetailIcon/officeAddress.png");
  const NativeAddressLogo = require("../../../assets/DetailIcon/nativeAddress.png");
  const donerLogo = require("../../../assets/DetailIcon/donor.png");
  const memberAddressLogo = require("../../../assets/DetailIcon/memberAddress.png");
  const professionLogo = require("../../../assets/DetailIcon/profesiion.png");
  const genderLogo = require("../../../assets/DetailIcon/equality.png");
  const usericon = require("../../../assets/user.png");
  const galleryicon = require("../../../assets/gallery.png")

  useFocusEffect(
    React.useCallback(() => {
      const fetchid = async () => {
        const storedUserId = await AsyncStorage.getItem('userId');
        setUserID(storedUserId)
      }
      fetchid();
      if (userId) {
        fetchUserDetail();
      }
    }, [userId, userimg])
  );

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
  }

  const moveToEditPage = () => {
    navigation.navigate("EditProfile", {
      firstName: data.member_name,
      middleName: data.member_middel_name,
      lastName: data.member_last_name,
      cityName: data.member_city_name,
      nativeCity: data.member_native_place,
      userId,
      gender: data.member_gender,
      bloodDoner: data.member_blood_donor,
      qualification: data.member_education,
      profession: data.member_profession,
      maritalStatus: data.member_marital_status,
      bloodGroup: data.member_blood_group,
      dob: data.member_dob,
      marriageDate: data.member_marrige_date,
      mobile1: data.member_mobile_no2,
      mobile2: data.member_mobile_no3,
      emailid: data.member_email_id,
      birthplace: data.member_birth_place,
      officeAddress: data.member_ofiice_address,
      officelandmark: data.member_office_landmark,
      residenceAddress: data.member_address,
      NativeAddress: data.member_native_addrress,
      residenceLandmark: data.member_place_landmark,
      state: data.member_state_name,
      panth: data.member_panth,
      guru: data.member_guru,
      website: data.member_website,
      youtubelink: data.member_youtube_link,
      instagramlink: data.member_instagram_link,
      facebooklink: data.member_facebook_link,
      nanihal: data.member_nanihal,
      status: data.member_status
    })
  }

  const onSelectImage = async () => {
    Alert.alert('Choose Medium', 'Choose option', [
      {
        text: 'Camera',
        onPress: () => onCamera(),
      },
      {
        text: 'Gallery',
        onPress: () => onGallery(),
      },
      {
        text: 'Cancel',
        onPress: () => { },
      },
    ]);
  };

  const onCamera = () => {
    ImagePicker.openCamera({
      width: 500,
      height: 500,
      cropping: true,
      includeBase64: true,
    }).then(image => {
      setuserImg(image)

    });
  };

  const onGallery = () => {
    ImagePicker.openPicker({
      width: 500,
      height: 500,
      cropping: true,
      includeBase64: true,
    }).then(image => {
      setuserImg(image)
    });
  };

  const onSelectCoverPhoto = async () => {
    Alert.alert('Choose Medium', 'Choose option', [
      {
        text: 'Camera',
        onPress: () => onCoverCamera(),
      },
      {
        text: 'Gallery',
        onPress: () => onCoveGallery(),
      },
      {
        text: 'Cancel',
        onPress: () => { },
      },
    ]);
  };

  const onCoverCamera = () => {
    ImagePicker.openCamera({
      width: 500,
      height: 500,
      cropping: true,
      includeBase64: true,
    }).then(image => {
      setCoverphoto(image)

    });
  };

  const onCoveGallery = () => {
    ImagePicker.openPicker({
      width: 500,
      height: 500,
      cropping: true,
      includeBase64: true,
    }).then(image => {
      setCoverphoto(image)
    });
  };

  useEffect(() => {
    const changeProfilePic = async () => {

      const userImageToSend = userimg ? 'data:' + userimg.mime + ';base64,' + userimg.data : null;
      const response = await fetch(API_ENDPOINTS.UPDATE_USER_IMAGE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ member_id: userId, image: userImageToSend }),
      });
      const result = await response.json();
      if (result.code == 200) {
        setuserImg(null);
        fetchUserDetail();
      }
      else {
      }
    }

    if (userimg) {
      changeProfilePic()
    }
  }, [userimg])

  useEffect(() => {
    const changecoverphoto = async () => {

      const userImageToSend = coverphoto ? 'data:' + coverphoto.mime + ';base64,' + coverphoto.data : null;
      const response = await fetch(API_ENDPOINTS.UPDATE_USER_COVER_PHOTO, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ member_id: userId, image: userImageToSend }),
      });
      const result = await response.json();
      if (result.code == 200) {
        setCoverphoto(null);
        fetchUserDetail();
      }
      else {
      }
    }

    if (coverphoto) {
      changecoverphoto()
    }
  }, [coverphoto])

  const formatDate = (date) => {
    if (!date) return 'DD-MM-YYYY';

    const parsedDate = new Date(date);
    const day = String(parsedDate.getDate()).padStart(2, '0');
    const month = String(parsedDate.getMonth() + 1).padStart(2, '0');
    const year = parsedDate.getFullYear();

    return `${day}-${month}-${year}`;
  };

  const handleImagePress = (uri) => {
    setFullscreenImageUri(uri);
    setFullscreenImageVisible(true);
  };

  if (data) {
    return (
      <View style={{ flex: 1 }}>
        <Header />
        <ScrollView showsVerticalScrollIndicator={false}>
          <TouchableOpacity onPress={() => handleImagePress(data ? data.member_cover_photo : "https://cdn-icons-png.flaticon.com/512/149/149071.png")}>
            <ImageBackground source={{ uri: data ? data.member_cover_photo : "https://cdn-icons-png.flaticon.com/512/149/149071.png" }}>
              <View style={{ justifyContent: "space-evenly", alignItems: "center", gap: 15, paddingVertical: 10 }}>
                <View style={{ alignItems: "flex-end", width: "90%", paddingBottom: 10 }}>
                  <TouchableOpacity onPress={() => setEditOptionsModal(true)}>
                    <Image source={edit} style={{ height: 25, width: 25 }} />
                  </TouchableOpacity>
                </View>
                <View style={{ padding: 5, backgroundColor: "#e35b13", borderRadius: 80 }}>
                  <Image source={{ uri: data.member_image ? data.member_image : "https://cdn-icons-png.flaticon.com/512/149/149071.png" }} style={{ height: 150, width: 150, borderRadius: 75 }} />
                  <TouchableOpacity onPress={onSelectImage} activeOpacity={0.5} style={{ position: 'absolute', bottom: 5, right: 5, backgroundColor: 'white', borderRadius: 20, padding: 7, marginRight: 5, marginBottom: 5, }} >
                    <Image source={cameralogo} style={{ height: 22, width: 22 }} />
                  </TouchableOpacity>
                </View>
                <View>
                  <Text style={{ color: "white", fontSize: 25, fontFamily: "Inter-Bold" }}>
                    {data ? data.member_name + " " + data.member_middel_name + " " + data.member_last_name : ""}
                  </Text>
                </View>
                <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                  <Image source={location} style={{ height: 20, width: 20 }} />
                  <Text style={{ color: "white", fontSize: 20, fontFamily: "Inter-Bold" }}>{data.member_city_name ? data.member_city_name : "N/A"}</Text>
                </View>
              </View>
            </ImageBackground>
          </TouchableOpacity>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 5 }}>
            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 15, alignItems: "center" }}>
                <Image source={callImg} style={{ height: 20, width: 20 }} />
                <View>
                  <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>Mobile:</Text>
                  <Text style={{ color: "black", fontSize: 13, fontFamily: "Inter-Regular" }}>(+91){data.member_mobile_no1 ? data.member_mobile_no1 : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 18, alignItems: "center" }}>
                <Image source={location2} style={{ height: 20, width: 20 }} />
                <View>
                  <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>Native Place:    </Text>
                  <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>{data.member_native_place ? data.member_native_place : "N/A"}</Text>
                </View>
              </View>
            </View>
          </View>

          <Collapsible collapsed={collapsedState} duration={2000}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 5 }}>
              <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
                <View style={{ flexDirection: "row", gap: 18, alignItems: "center" }}>
                  <Image source={birthdateLogo} style={{ height: 25, width: 25 }} />
                  <View>
                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>Date of Birth: </Text>
                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>{formatDate(data.member_dob)}</Text>
                  </View>
                </View>
              </View>

              <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
                <View style={{ flexDirection: "row", gap: 18, alignItems: "center" }}>
                  <Image source={marraigeDateLogo} style={{ height: 25, width: 25 }} />
                  <View>
                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>Marriage Date: </Text>
                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>{formatDate(data.member_marrige_date)}</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 5 }}>
              <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
                <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                  <Image source={BloodGroupLogo} style={{ height: 25, width: 25 }} />
                  <View>
                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>Blood Group: </Text>
                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>{data.member_blood_group ? data.member_blood_group : "N/A"}</Text>
                  </View>
                </View>
              </View>

              <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
                <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                  <Image source={donerLogo} style={{ height: 25, width: 25 }} />
                  <View>
                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>Blood Donor:   </Text>
                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>{data.member_blood_donor ? data.member_blood_donor : "N/A"}</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 5 }}>
              <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
                <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                  <Image source={genderLogo} style={{ height: 25, width: 25 }} />
                  <View>
                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>Gender:         </Text>
                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>{data.member_gender ? data.member_gender : "N/A"}</Text>
                  </View>
                </View>
              </View>

              <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
                <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                  <Image source={maritalLogo} style={{ height: 25, width: 25 }} />
                  <View>
                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>Marital Status: </Text>
                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>{data.member_marital_status ? data.member_marital_status : "N/A"}</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 15, alignItems: "center" }}>
                <Image source={callImg} style={{ height: 20, width: 20 }} />
                <View>
                  <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>Alternative Mobile:</Text>
                  <Text style={{ color: "black", fontSize: 13, fontFamily: "Inter-Regular" }}>(+91){data.member_mobile_no2 ? data.member_mobile_no2 : ""}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={mailLogo} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>Email: {data.member_email_id ? data.member_email_id : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={edicationLogo} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>Education: {data.member_education ? data.member_education : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={memberAddressLogo} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>Birth Place: {data.member_birth_place ? data.member_birth_place : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={memberAddressLogo} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>Home Address: {data.member_address ? data.member_address : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={landmarkLogo} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>Home LandMark: {data.member_place_landmark ? data.member_place_landmark : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={professionLogo} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>Profession: {data.member_profession ? data.member_profession : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={officeAddress} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>Office Address:{data.member_ofiice_address ? data.member_ofiice_address : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={landmarkLogo} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>Office LandMark: {data.member_office_landmark ? data.member_office_landmark : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={NativeAddressLogo} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>Native Address: {data.member_native_place ? data.member_native_place : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={NativeAddressLogo} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>Nanihal Surname: {data.member_nanihal ? data.member_nanihal : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={websiteLogo} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>Website: {data.member_website ? data.member_website : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={yticon} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1, marginRight: 5 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>YouTube Link:</Text>
                  <Text style={{ color: "black", fontSize: 13, fontFamily: "Inter-Regular", flexShrink: 1 }}>{data.member_youtube_link ? data.member_youtube_link : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={igicon} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>Instagram Link:</Text>
                  <Text style={{ color: "black", fontSize: 13, fontFamily: "Inter-Regular" }}>{data.member_instagram_link ? data.member_instagram_link : "N/A"}</Text>
                </View>
              </View>
            </View>

            <View style={{ marginTop: 10, backgroundColor: "white", padding: 10, borderRadius: 5, margin: 5, elevation: 5, shadowColor: "gray" }}>
              <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
                <Image source={fbicon} style={{ height: 25, width: 25 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-Regular" }}>Facebook Link:</Text>
                  <Text style={{ color: "gray", fontSize: 13, fontFamily: "Inter-Regular" }}>{data.member_facebook_link ? data.member_facebook_link : "N/A"}</Text>
                </View>
              </View>
            </View>

          </Collapsible>
          <View style={{ marginBottom: 10 }}>
            <TouchableOpacity onPress={toggleCollapse} style={{ borderRadius: 5, backgroundColor: "#e35b13", padding: 10, alignItems: "center", margin: 5, elevation: 5, shadowColor: "gray" }}>
              <Text style={{ color: "white", fontSize: 18, fontFamily: "Inter-Bold" }}>{collapsedState ? "Show More" : "Show Less"}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <Modal
          animationType="fade"
          transparent={true}
          visible={fullscreenImageVisible}
          onRequestClose={() => setFullscreenImageVisible(false)}
        >
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', alignItems: 'center' }}>
            <TouchableOpacity
              onPress={() => setFullscreenImageVisible(false)}
              style={{ position: 'absolute', top: 20, right: 20, zIndex: 1, padding: 10 }}
            >
              <Text style={{ color: 'white', fontSize: 30, fontWeight: 'bold' }}>X</Text>
            </TouchableOpacity>
            <Image source={{ uri: fullscreenImageUri }} style={{ width: '100%', height: '100%', resizeMode: 'contain' }} />
          </View>
        </Modal>

        <Modal
          animationType="slide"
          transparent={true}
          visible={editoptionsModal}
          onRequestClose={() => { setEditOptionsModal(!editoptionsModal); }}
        >
          <TouchableOpacity onPress={() => setEditOptionsModal(!editoptionsModal)} style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center", }}>
            <View style={{ width: "70%", backgroundColor: "white", paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: '#fff' }}>..</Text>
                <TouchableOpacity onPress={() => { setEditOptionsModal(false); }}>
                  <Text style={{ color: "#000", fontSize: 20, fontFamily: 'Inter-Bold' }}>X</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={{ width: "100%", borderRadius: 5, marginBottom: 10, flexDirection: 'row', gap: 5, alignItems: 'center' }} onPress={() => { setEditOptionsModal(false); moveToEditPage(); }}>
                <Image source={usericon} style={{ height: 20, width: 20, tintColor: '#000' }} />
                <Text style={{ color: "#000", fontSize: 17, fontFamily: 'Inter-Regular' }}>Update Profile</Text>
              </TouchableOpacity>
              <TouchableOpacity style={{ width: "100%", borderRadius: 5, marginBottom: 10, flexDirection: 'row', gap: 5, alignItems: 'center' }} onPress={() => { setEditOptionsModal(false); onSelectCoverPhoto(); }}>
                <Image source={galleryicon} style={{ height: 22, width: 22 }} />
                <Text style={{ color: "#000", fontSize: 17, fontFamily: 'Inter-Regular' }}>Update Cover Photo</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
    )
  }
}

export default HomeProfle