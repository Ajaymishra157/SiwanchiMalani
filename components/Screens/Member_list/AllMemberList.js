import { View, Text, FlatList, PermissionsAndroid, TouchableOpacity, TextInput, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import Component_SingleMember from './Component_SingleMember'
import Contacts from 'react-native-contacts';
import { useNavigation } from '@react-navigation/native'
import HeaderwithBack from '../../Common/HeaderwithBack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';

const AllMemberList = () => {
    const [searchText, setSearchText] = useState(null);
    const searchLogo = require("../../../assets/advance_search.png")
    const rightArrow = require("../../../assets/right-arrow.png");
    const [data, setData] = useState(null);
    const [searchedData, setSearchedData] = useState(null);
    const navigation = useNavigation();
    const [noDataSeareched, setNoDataSearched] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const fetchMemberList = async () => {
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
        }
    }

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


                <View style={{ width: "100%", alignItems: "center", backgroundColor: "white" }}>
                    <View style={{ marginVertical: 5, backgroundColor: "#F0F0F0", flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginHorizontal: 5 }}>
                        <TextInput onChangeText={(txt) => setSearchText(txt)} placeholder={"Advance Search"} placeholderTextColor={"#707070"} style={{ color: "black", fontSize: 13, paddingHorizontal: 10, fontFamily: "Inter-SemiBold", width: "85%" }} />
                        <View style={{ width: "10%", justifyContent: "center" }}><Image source={searchLogo} style={{ height: 23, width: 23 }} /></View>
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
                                />
                            </TouchableOpacity>
                        )}
                    /> :
                        <FlatList
                            data={data}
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
                                    />
                                </TouchableOpacity>
                            )}
                        />

                    }

                </View>
                <View>
                    <CustomBottomTabNavigator />
                </View>
            </View>
        )
    }
}

export default AllMemberList