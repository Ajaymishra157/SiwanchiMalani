import { View, Text, Image, TouchableOpacity, ScrollView, Alert, Modal, ImageBackground } from 'react-native'
import React, { useState, useEffect } from 'react'
import Header from '../../Common/Header'
import { useNavigation } from '@react-navigation/native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useFocusEffect } from '@react-navigation/native';
import Collapsible from 'react-native-collapsible'
import ImagePicker from 'react-native-image-crop-picker';
import { API_ENDPOINTS } from '../../Constant/ApiConstant'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo'
import Ionicons from 'react-native-vector-icons/Ionicons';




const HomeProfle = () => {
  const [userimg, setuserImg] = useState(null);
  const [coverphoto, setCoverphoto] = useState(null);
  const [editoptionsModal, setEditOptionsModal] = useState(false);
  const [fullscreenImageVisible, setFullscreenImageVisible] = useState(false);
  const [fullscreenImageUri, setFullscreenImageUri] = useState('');
  const [imageSelectModal, setImageSelectModal] = useState(false);
  const [imageType, setImageType] = useState('profile');
  // 'profile' | 'cover'


  const [collapsedState, setCollapasedState] = useState(true);
  const toggleCollapse = () => {
    setCollapasedState(!collapsedState);
  }
  const navigation = useNavigation()
  const location = require("../../../assets/place.png")
  const callImg = require("../../../assets/call2.png")
  const location2 = require("../../../assets/placeholder1.png")
  const edit = require("../../../assets/edit.png")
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

  // const onSelectImage = async () => {
  //   Alert.alert('Choose Medium', 'Choose option', [
  //     {
  //       text: 'Camera',
  //       onPress: () => onCamera(),
  //     },
  //     {
  //       text: 'Gallery',
  //       onPress: () => onGallery(),
  //     },
  //     {
  //       text: 'Cancel',
  //       onPress: () => { },
  //     },
  //   ]);
  // };

  const onSelectImage = () => {
    setImageType('profile');
    setImageSelectModal(true);
  };

  const onSelectCoverPhotoModal = () => {
    setImageType('cover');

    setImageSelectModal(true); // same modal, different handler ke liye bhi use kar sakte
  };


  const onCamera = () => {
    ImagePicker.openCamera({
      width: 500,
      height: 500,
      cropping: true,
      includeBase64: true,
    }).then(image => {
      if (imageType === 'profile') {
        setuserImg(image);
      } else {
        setCoverphoto(image);
      }
    });
  };


  const onGallery = () => {
    ImagePicker.openPicker({
      width: 500,
      height: 500,
      cropping: true,
      includeBase64: true,
    }).then(image => {
      if (imageType === 'profile') {
        setuserImg(image);
      } else {
        setCoverphoto(image);
      }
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

  const formatTime = (time) => {
    if (!time) return 'HH:MM AM';

    // Expecting time in "HH:MM:SS" or "HH:MM" format
    const [hourStr, minuteStr] = time.split(':');
    let hour = parseInt(hourStr, 10);
    const minute = minuteStr ? parseInt(minuteStr, 10) : 0;
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12; // Convert 0 -> 12 for 12 AM/PM

    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')} ${ampm}`;
  };


  const handleImagePress = (uri) => {
    setFullscreenImageUri(uri);
    setFullscreenImageVisible(true);
  };





  if (data) {
    return (
      <View style={{ flex: 1 }}>
        <Header />
        <ScrollView keyboardShouldPersistTaps='handled' showsVerticalScrollIndicator={false}>
          <View>
            <ImageBackground
              source={{
                uri: data?.member_cover_photo
                  ? data.member_cover_photo
                  : "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1350"  // ⭐ Abstract soft background
              }}
              style={{ width: "100%", height: 200 }}



              resizeMode="cover"
            >
              {/* Cover Click Area */}
              <TouchableOpacity
                style={{ flex: 1 }}
                activeOpacity={0.9}
                onPress={() =>
                  handleImagePress(
                    data?.member_cover_photo
                      ? data.member_cover_photo
                      : "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1350"
                  )
                }
              />

              {/* Edit Cover Button */}
              <View style={{ position: 'absolute', top: 10, right: 10 }}>
                <TouchableOpacity onPress={() => setEditOptionsModal(true)}>
                  <Image source={edit} style={{ height: 30, width: 30 }} />
                </TouchableOpacity>
              </View>

              {/* Bottom Overlay */}
              <View
                style={{
                  position: 'absolute',
                  bottom: 10,
                  left: 10,
                  right: 10,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                {/* Profile Image (SEPARATE TOUCH) */}
                <View style={{ position: 'relative' }}>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() =>
                      handleImagePress(
                        data?.member_image
                          ? data.member_image
                          : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                      )
                    }
                  >
                    <Image
                      source={{
                        uri: data?.member_image
                          ? data.member_image
                          : "https://cdn-icons-png.flaticon.com/512/149/149071.png",
                      }}
                      style={{
                        height: 90,
                        width: 90,
                        borderRadius: 45,
                        borderWidth: 3,
                        borderColor: '#fff',
                      }}
                    />
                  </TouchableOpacity>

                  {/* Camera Icon */}
                  <TouchableOpacity
                    onPress={onSelectImage}
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      right: 0,
                      backgroundColor: '#fff',
                      borderRadius: 20,
                      padding: 6,
                    }}
                  >
                    <Image source={cameralogo} style={{ height: 18, width: 18, tintColor: '#fe0000' }} />
                  </TouchableOpacity>
                </View>

                {/* Name & Location */}
                <View style={{ marginLeft: 12 }}>
                  <Text style={{ color: '#fff', fontSize: 20, fontFamily: 'Inter-Bold' }}>
                    {`${data.member_name} ${data.member_middel_name} ${data.member_last_name}`}
                  </Text>

                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
                    <Image source={location} style={{ height: 16, width: 16, marginRight: 5 }} />
                    <Text style={{ color: '#fff', fontSize: 14 }}>
                      {data?.member_city_name || 'N/A'}
                    </Text>
                  </View>
                </View>
              </View>
            </ImageBackground>
          </View>



          <View
            style={{
              backgroundColor: '#fff',
              marginHorizontal: 5,
              marginTop: 10,
              borderRadius: 8,
              elevation: 5,
              shadowColor: 'gray',
              overflow: 'hidden',
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 0
            }}
          >
            {/* Mobile */}
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
              <Ionicons name="call-outline" size={22} color="#10B981" />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Mobile</Text>
                <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                  {data.member_mobile_no1 || 'N/A'}
                </Text>
              </View>
            </View>

            {/* Native Place */}
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
              <Ionicons name="location-outline" size={22} color="#14B8A6" />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Native Place</Text>
                <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                  {data.member_native_place || 'N/A'}
                </Text>
              </View>
            </View>

            {/* Date of Birth */}
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
              <Ionicons name="calendar-outline" size={22} color="#6366F1" />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Date of Birth</Text>
                <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                  {formatDate(data.member_dob)}
                </Text>
              </View>
            </View>

            {/*Birth Time */}
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
              <Ionicons name="time-outline" size={22} color="#6366F1" />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Birth Time</Text>
                <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                  {formatTime(data.member_dob_time)}
                </Text>
              </View>
            </View>

            {/* Marriage Date */}
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
              <Ionicons name="heart-outline" size={22} color="#EC4899" />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Marriage Date</Text>
                <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                  {formatDate(data.member_marrige_date) || 'N/A'}
                </Text>
              </View>
            </View>

            {/* Blood Group */}
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
              <Ionicons name="water-outline" size={22} color="#EF4444" />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Blood Group</Text>
                <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                  {data.member_blood_group || 'N/A'}
                </Text>
              </View>
            </View>



            {/* Gender */}

          </View>




          <Collapsible collapsed={collapsedState} duration={2000}>
            <View style={{ backgroundColor: '#fff', marginHorizontal: 5, borderRadius: 8, borderTopLeftRadius: 0, borderTopRightRadius: 0 }}>

              {/* Blood Donor */}
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
                <Ionicons name="fitness-outline" size={22} color="#DC2626" />
                <View style={{ marginLeft: 12 }}>
                  <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Blood Donor</Text>
                  <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                    {data.member_blood_donor || 'N/A'}
                  </Text>
                </View>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10 }}>
                <Ionicons name="male-female-outline" size={22} color="#0EA5E9" />
                <View style={{ marginLeft: 12 }}>
                  <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Gender</Text>
                  <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                    {data.member_gender || 'N/A'}
                  </Text>
                </View>
              </View>

              {/* Marital Status */}
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
                <Ionicons name="people-outline" size={22} color="#8B5CF6" />
                <View style={{ marginLeft: 12 }}>
                  <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Marital Status</Text>
                  <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                    {data.member_marital_status || 'N/A'}
                  </Text>
                </View>
              </View>

              {/* Alternate Mobile */}
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
                <Ionicons name="call-outline" size={22} color="#10B981" />
                <View style={{ marginLeft: 12 }}>
                  <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Alternative Mobile</Text>
                  <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                    (+91) {data.member_mobile_no2 || 'N/A'}
                  </Text>
                </View>
              </View>

              {/* Email */}
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
                <Ionicons name="mail-outline" size={22} color="#F59E0B" />
                <View style={{ marginLeft: 12, flex: 1 }}>
                  <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Email</Text>
                  <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                    {data.member_email_id || 'N/A'}
                  </Text>
                </View>
              </View>

              {/* Education */}
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
                <Ionicons name="school-outline" size={22} color="#3B82F6" />
                <View style={{ marginLeft: 12 }}>
                  <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Education</Text>
                  <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                    {data.member_education || 'N/A'}
                  </Text>
                </View>
              </View>

              {/* Birth Place */}
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
                <Ionicons name="location-outline" size={22} color="#14B8A6" />
                <View style={{ marginLeft: 12 }}>
                  <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Birth Place</Text>
                  <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                    {data.member_birth_place || 'N/A'}
                  </Text>
                </View>
              </View>

              {/* Home Address */}
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
                <Ionicons name="home-outline" size={22} color="#22C55E" />
                <View style={{ marginLeft: 12, flex: 1 }}>
                  <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Home Address</Text>
                  <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                    {data.member_address || 'N/A'}
                  </Text>
                </View>
              </View>

              {/* Profession */}
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
                <Ionicons name="briefcase-outline" size={22} color="#0F172A" />
                <View style={{ marginLeft: 12 }}>
                  <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Profession</Text>
                  <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                    {data.member_profession || 'N/A'}
                  </Text>
                </View>
              </View>

              {/* Website */}
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
                <Ionicons name="globe-outline" size={22} color="#0284C7" />
                <View style={{ marginLeft: 12 }}>
                  <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Website</Text>
                  <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                    {data.member_website || 'N/A'}
                  </Text>
                </View>
              </View>

              {/* YouTube */}
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
                <Ionicons name="logo-youtube" size={22} color="#FF0000" />
                <View style={{ marginLeft: 12, flex: 1 }}>
                  <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>YouTube</Text>
                  <Text style={{ fontSize: 14, color: '#000', fontFamily: 'Inter-Medium' }}>
                    {data.member_youtube_link || 'N/A'}
                  </Text>
                </View>
              </View>

              {/* Instagram */}
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10, borderBottomWidth: 0.6, borderBottomColor: '#ddd' }}>
                <Ionicons name="logo-instagram" size={22} color="#E1306C" />
                <View style={{ marginLeft: 12 }}>
                  <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Instagram</Text>
                  <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                    {data.member_instagram_link || 'N/A'}
                  </Text>
                </View>
              </View>

              {/* Facebook */}
              <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 10 }}>
                <Ionicons name="logo-facebook" size={22} color="#1877F2" />
                <View style={{ marginLeft: 12 }}>
                  <Text style={{ fontSize: 13, color: '#666', fontFamily: 'Inter-Regular' }}>Facebook</Text>
                  <Text style={{ fontSize: 15, color: '#000', fontFamily: 'Inter-Medium' }}>
                    {data.member_facebook_link || 'N/A'}
                  </Text>
                </View>
              </View>

            </View>
          </Collapsible>

          <View style={{ marginBottom: 10 }}>
            <TouchableOpacity onPress={toggleCollapse} style={{ borderRadius: 5, backgroundColor: "#fe0000", padding: 10, alignItems: "center", margin: 5, elevation: 5, shadowColor: "gray" }}>
              <Text style={{ color: "white", fontSize: 18, fontFamily: "Inter-Bold" }}>{collapsedState ? "Show More" : "Show Less"}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        <Modal
          animationType="fade"
          transparent
          visible={fullscreenImageVisible}
          onRequestClose={() => setFullscreenImageVisible(false)}
        >
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.9)',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            activeOpacity={1}
            onPress={() => setFullscreenImageVisible(false)}
          >
            {/* Close Button */}
            {/* <TouchableOpacity
              onPress={() => setFullscreenImageVisible(false)}
              activeOpacity={0.7}
              style={{
                position: 'absolute',
                top: 40,
                right: 20,
                zIndex: 10,
                backgroundColor: 'rgba(0,0,0,0.6)',
                borderRadius: 20,
                padding: 8,
              }}
            >
              <Entypo name="cross" size={25} color="white" />
            </TouchableOpacity> */}

            {/* Fullscreen Image */}
            <Image
              source={{ uri: fullscreenImageUri }}
              style={{
                width: '80%',
                height: '40%',
                borderRadius: 150,
                resizeMode: 'contain',
              }}
            />
          </TouchableOpacity>
        </Modal>


        <Modal
          animationType="fade"
          transparent
          visible={editoptionsModal}
          onRequestClose={() => setEditOptionsModal(false)}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setEditOptionsModal(false)}
            style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.5)',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-end',
                width: '80%',
                paddingVertical: 5,
              }}>
              <TouchableOpacity
                onPress={() => setEditOptionsModal(false)}
                style={{
                  marginRight: 10,
                  backgroundColor: 'white',
                  borderRadius: 50,
                }}>
                <Entypo name="cross" size={25} color="black" />
              </TouchableOpacity>
            </View>
            <View
              style={{
                width: '75%',
                backgroundColor: '#fff',
                borderRadius: 14,
                paddingVertical: 12,
                elevation: 8,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.25,
                shadowRadius: 6,
              }}
              onStartShouldSetResponder={() => true}
            >

              {/* Header */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingHorizontal: 16,
                  paddingBottom: 10,
                }}
              >
                <Text
                  style={{
                    fontSize: 18,
                    fontFamily: 'Inter-Bold',
                    color: '#000',
                  }}
                >
                  Edit Options
                </Text>


              </View>

              {/* Divider */}
              <View
                style={{
                  height: 1,
                  backgroundColor: '#eee',
                  marginBottom: 10,
                }}
              />

              {/* Update Profile */}
              <TouchableOpacity
                onPress={() => {
                  setEditOptionsModal(false);
                  moveToEditPage();
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                }}
                activeOpacity={0.7}
              >
                <MaterialIcons name="person" size={22} color="#000" />
                <Text
                  style={{
                    marginLeft: 12,
                    fontSize: 16,
                    fontFamily: 'Inter-Regular',
                    color: '#000',
                  }}
                >
                  Update Profile
                </Text>
              </TouchableOpacity>

              {/* Update Cover Photo */}
              <TouchableOpacity
                onPress={() => {
                  setEditOptionsModal(false);
                  onSelectCoverPhotoModal();
                }}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                }}
                activeOpacity={0.7}
              >
                <MaterialIcons name="photo-library" size={22} color="#000" />
                <Text
                  style={{
                    marginLeft: 12,
                    fontSize: 16,
                    fontFamily: 'Inter-Regular',
                    color: '#000',
                  }}
                >
                  Update Cover Photo
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>


        <Modal
          animationType="fade"
          transparent={true}
          visible={imageSelectModal}
          onRequestClose={() => setImageSelectModal(false)}
        >
          <TouchableOpacity
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
            }}
            activeOpacity={1}
            onPress={() => setImageSelectModal(false)}
          >
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-end',
                width: '85%',
                paddingVertical: 5,
              }}>
              <TouchableOpacity
                onPress={() => setImageSelectModal(false)}
                style={{
                  marginRight: 10,
                  backgroundColor: 'white',
                  borderRadius: 50,
                }}>
                <Entypo name="cross" size={25} color="black" />
              </TouchableOpacity>
            </View>
            <View
              style={{
                backgroundColor: 'white',
                padding: 20,
                borderRadius: 10,
                width: '80%',
                alignItems: 'center',
              }}
              onStartShouldSetResponder={() => true}
              onTouchEnd={e => e.stopPropagation()}
            >
              <Text style={{
                fontSize: 18,
                fontWeight: 'bold',
                marginBottom: 10,
                color: 'black',
                fontFamily: 'Inter-Medium',
              }}>
                {imageType === 'profile' ? 'Update Profile Picture' : 'Update Cover Photo'}
              </Text>


              <Text
                style={{
                  fontSize: 14,
                  marginBottom: 20,
                  textAlign: 'center',
                  color: 'black',
                  fontFamily: 'Inter-Medium',
                }}
              >
                How would you like to upload your photo?
              </Text>

              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  width: '100%',
                }}
              >
                <TouchableOpacity
                  style={{
                    backgroundColor: 'white',
                    borderWidth: 1,
                    borderColor: 'black',
                    padding: 10,
                    borderRadius: 5,
                    width: '45%',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'row',
                    gap: 10,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.2,
                    shadowRadius: 3,
                    elevation: 4,
                  }}
                  onPress={() => {
                    setImageSelectModal(false);
                    onCamera();
                  }}
                >
                  <MaterialIcons name="photo-camera" size={20} color="black" />
                  <Text style={{ color: 'black', fontWeight: 'bold', fontFamily: 'Inter-Regular' }}>
                    Camera
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{
                    backgroundColor: 'white',
                    borderWidth: 1,
                    borderColor: 'black',
                    padding: 10,
                    borderRadius: 5,
                    width: '45%',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'row',
                    gap: 10,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.2,
                    shadowRadius: 3,
                    elevation: 4,
                  }}
                  onPress={() => {
                    setImageSelectModal(false);
                    onGallery();
                  }}
                >
                  <MaterialIcons name="photo-library" size={20} color="black" />
                  <Text style={{ color: 'black', fontWeight: 'bold', fontFamily: 'Inter-Regular' }}>
                    Gallery
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </Modal>

      </View>
    )
  }
}

export default HomeProfle