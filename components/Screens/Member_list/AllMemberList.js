import { View, Text, FlatList, PermissionsAndroid, TouchableOpacity, TextInput, Image, Modal, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import Component_SingleMember from './Component_SingleMember'
import Contacts from 'react-native-contacts';
import { useNavigation } from '@react-navigation/native'
import HeaderwithBack from '../../Common/HeaderwithBack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Memberlistshimmer from './Memberlistshimmer';

const AllMemberList = () => {
    const [searchText, setSearchText] = useState(null);
    const searchLogo = require("../../../assets/advance_search.png")
    const rightArrow = require("../../../assets/right-arrow.png");
    const [data, setData] = useState(null);
    const [searchedData, setSearchedData] = useState(null);
    const navigation = useNavigation();
    const [noDataSeareched, setNoDataSearched] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const [imageModalVisible, setImageModalVisible] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [selectedLetter, setSelectedLetter] = useState(null)
    const [loading, setLoading] = useState(true);


    const openImageModal = (img, letter) => {
        setSelectedImage(img);
        setSelectedLetter(letter);
        setImageModalVisible(true);
    };

    const closeImageModal = () => {
        setImageModalVisible(false);
        setSelectedImage(null);
    };

    const fetchMemberList = async () => {
        try {
            setLoading(true);
            const response = await fetch(API_ENDPOINTS.MEMBER_LIST, {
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
                setData([]);
            }
        } catch (e) {
            console.log(e);
            setData([]);
        } finally {
            setLoading(false);
        }
    };


    const getPermission = () => {
        PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.READ_CONTACTS, {
            title: 'Contacts',
            message: 'This app would like to view your contacts.',
            buttonPositive: 'Please accept bare mortal',
        })
            .then((res) => {
                if (res == "granted") {
                    Contacts.getAll()
                        .then((contacts) => {
                        })
                        .catch((e) => {
                        });

                }

            })
            .catch((error) => {
                console.error('Permission error: ', error);
            });
    }

    useEffect(() => {
        fetchMemberList()
        getPermission()
        checkLoginStatus()
    }, [])

    const checkLoginStatus = async () => {
        const token = await AsyncStorage.getItem('userId');
        setIsLoggedIn(!!token);
    }

    const moveToMemberDetail = (userid) => {
        navigation.navigate("MemberDetail", { userid });
    }

    const fetchSearchedData = async () => {
        const response = await fetch(API_ENDPOINTS.SEARCH_MEMBER, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ search: searchText }),
        });
        const result = await response.json();
        if (result.code == "200") {
            setSearchedData(result.payload)
        }
        else {
            setNoDataSearched(true)
        }
    }

    useEffect(() => {
        if (searchText) {
            fetchSearchedData()
        }
    }, [searchText])

    if (loading) {
        return (
            <View style={{ flex: 1, backgroundColor: 'white' }}>
                <HeaderwithBack />
                <View style={{ width: '100%', backgroundColor: '#fff', paddingVertical: 8 }}>
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            backgroundColor: '#F2F2F2',
                            borderRadius: 10,
                            marginHorizontal: 12,
                            paddingHorizontal: 12,
                            height: 45,

                            // shadow (Android + iOS)
                            elevation: 3,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.1,
                            shadowRadius: 3,
                        }}
                    >
                        {/* Search Icon */}
                        <MaterialIcons name="search" size={22} color="#707070" />


                        {/* Input */}
                        <TextInput
                            onChangeText={txt => setSearchText(txt)}
                            placeholder="Search here..."
                            placeholderTextColor="#707070"
                            style={{
                                flex: 1,
                                color: '#000',
                                fontSize: 14,
                                fontFamily: 'Inter-SemiBold',
                                paddingVertical: 0,
                            }}
                        />
                    </View>
                </View>
                <FlatList
                    data={[1, 2, 3, 4, 5]} // Number of shimmer cards
                    keyExtractor={(item) => item.toString()}
                    renderItem={() => <Memberlistshimmer />}
                    contentContainerStyle={{ paddingVertical: 10 }}
                />
            </View>
        );
    }




    if (!data) {
        return (
            <View style={{ flex: 1, backgroundColor: "white" }}>
                <HeaderwithBack />

            </View>
        )
    }
    else {
        return (
            <View style={{ flex: 1, backgroundColor: "white" }}>
                <HeaderwithBack />

                <View style={{ width: '100%', backgroundColor: '#fff', paddingVertical: 8 }}>
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            backgroundColor: '#F2F2F2',
                            borderRadius: 10,
                            marginHorizontal: 12,
                            paddingHorizontal: 12,
                            height: 45,

                            // shadow (Android + iOS)
                            elevation: 3,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.1,
                            shadowRadius: 3,
                        }}
                    >
                        {/* Search Icon */}
                        <MaterialIcons name="search" size={22} color="#707070" />


                        {/* Input */}
                        <TextInput
                            onChangeText={txt => setSearchText(txt)}
                            placeholder="Search here..."
                            placeholderTextColor="#707070"
                            style={{
                                flex: 1,
                                color: '#000',
                                fontSize: 14,
                                fontFamily: 'Inter-SemiBold',
                                paddingVertical: 0,
                            }}
                        />
                    </View>
                </View>



                <View style={{ marginHorizontal: 5, flex: 1 }}>

                    {searchText ? <FlatList
                        data={searchedData}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                            <TouchableOpacity onPress={() => moveToMemberDetail(item.id)} style={{ marginVertical: 5 }}>
                                <Component_SingleMember
                                    name={item.member_name}
                                    middlename={item.member_middel_name}
                                    surname={item.member_last_name}
                                    city={item.city}
                                    phone_no={item.member_mobile_no1}
                                    id={item.id}
                                    img={item.member_image}
                                    youtube={item.member_youtube_link}
                                    instagram={item.member_instagram_link}
                                    facebook={item.facebook_link}
                                    isLoggedIn={isLoggedIn}
                                    onImagePress={openImageModal}
                                />
                            </TouchableOpacity>
                        )}
                    /> :
                        <FlatList
                            data={data}
                            keyExtractor={(item, index) => index.toString()}
                            renderItem={({ item }) => (
                                <TouchableOpacity activeOpacity={1} onPress={() => moveToMemberDetail(item.id)} style={{ marginVertical: 5 }}>
                                    <Component_SingleMember
                                        name={item.member_name}
                                        middlename={item.member_middel_name}
                                        surname={item.member_last_name}
                                        city={item.city}
                                        phone_no={item.member_mobile_no1}
                                        id={item.id}
                                        img={item.member_image}
                                        youtube={item.member_youtube_link}
                                        instagram={item.member_instagram_link}
                                        facebook={item.facebook_link}
                                        isLoggedIn={isLoggedIn}
                                        onImagePress={openImageModal}
                                    />
                                </TouchableOpacity>
                            )}
                        />

                    }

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
}

export default AllMemberList