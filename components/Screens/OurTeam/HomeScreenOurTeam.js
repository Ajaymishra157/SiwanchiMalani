import { View, Text, Image, TouchableOpacity, FlatList, Modal } from 'react-native'
import React, { useState, useEffect } from 'react'
import HeaderwithBack from '../../Common/HeaderwithBack'
import Component_SingleMember from '../Member_list/Component_SingleMember'
import { useNavigation } from '@react-navigation/native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator'
import { API_ENDPOINTS } from '../../Constant/ApiConstant'
import Memberlistshimmer from './Memberlistshimmer'


const HomeScreenOurTeam = () => {
    const rightArrow = require("../../../assets/right-arrow.png");
    const [data, setData] = useState(null);
    const navigation = useNavigation();
    const nodataimage = require("../../../assets/nojobfound.jpg");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    const [imageModalVisible, setImageModalVisible] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [selectedLetter, setSelectedLetter] = useState(null);


    const fetchAboutUsDetail = async () => {
        setLoading(true);
        try {
            const response = await fetch(API_ENDPOINTS.TEAM_ABOUT_US_DETAIL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({}),
            });
            const result = await response.json();
            if (result.code == "200") {
                setData(result.payload);
            } else {
                setData([]); // ensure empty array if no data
            }
        } catch (e) {
            console.log(e);
            setData([]); // fallback
        } finally {
            setLoading(false); // done loading
        }
    }

    useEffect(() => {
        fetchAboutUsDetail()
        checkLoginStatus()
    }, []);

    const checkLoginStatus = async () => {
        const token = await AsyncStorage.getItem('userId');
        setIsLoggedIn(!!token);
    }

    const moveToDetailPage = (id) => {
        navigation.navigate("MemberDetail", { userid: id });
    }

    const openImageModal = (img, letter) => {
        setSelectedImage(img);
        setSelectedLetter(letter);
        setImageModalVisible(true);
    };

    const closeImageModal = () => {
        setImageModalVisible(false);
        setSelectedImage(null);
        setSelectedLetter(null);
    };


    return (
        <View style={{ flex: 1 }}>
            <HeaderwithBack />
            <View style={{ marginHorizontal: 5, flex: 1 }}>

                {loading ? (
                    <FlatList
                        data={[1, 2, 3, 4, 5]} // just 5 placeholder items
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={() => <Memberlistshimmer />}
                        contentContainerStyle={{ paddingVertical: 5 }}
                    />
                ) : data.length > 0 ? (
                    data.map((item, index) => (
                        <TouchableOpacity key={index} activeOpacity={1} onPress={() => moveToDetailPage(item.id)} style={{ marginVertical: 5 }}>
                            <Component_SingleMember
                                id={item.id}
                                name={item.member_name}
                                city={item.city}
                                img={item.member_image}
                                phone_no={item.member_mobile_no1}
                                isLoggedIn={isLoggedIn}
                                onImagePress={openImageModal}
                            />
                        </TouchableOpacity>
                    ))
                ) : (<View style={{ justifyContent: "center", alignItems: "center", flex: 1, backgroundColor: "white" }}>
                    <Image source={nodataimage} style={{ height: 400, width: 400 }} />
                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-SemiBold", marginTop: 5 }}>
                        No Member Found :{'('}
                    </Text>
                </View>
                )}
            </View>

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

export default HomeScreenOurTeam