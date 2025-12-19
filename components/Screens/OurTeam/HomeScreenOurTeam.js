import { View, Text, Image, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import HeaderwithBack from '../../Common/HeaderwithBack'
import Component_SingleMember from '../Member_list/Component_SingleMember'
import { useNavigation } from '@react-navigation/native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator'
import { API_ENDPOINTS } from '../../Constant/ApiConstant'


const HomeScreenOurTeam = () => {
    const rightArrow = require("../../../assets/right-arrow.png");
    const [data, setData] = useState(null);
    const navigation = useNavigation();
    const nodataimage = require("../../../assets/nojobfound.jpg");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const fetchAboutUsDetail = async () => {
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

    return (
        <View style={{ flex: 1 }}>
            <HeaderwithBack />
            <View style={{ marginHorizontal: 5, flex: 1 }}>

                {
                    data ? data.map((item, index) => (
                        <TouchableOpacity key={index} onPress={() => moveToDetailPage(item.id)} style={{ marginVertical: 5 }}>
                            <Component_SingleMember
                                id={item.id}
                                name={item.member_name}
                                city={item.city}
                                img={item.member_image}
                                phone_no={item.member_mobile_no1}
                                isLoggedIn={isLoggedIn} />
                        </TouchableOpacity>
                    )) : <View style={{ justifyContent: "center", alignItems: "center", flex: 1, backgroundColor: "white" }}>
                        <Image source={nodataimage} style={{ height: 400, width: 400 }} />
                        <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-SemiBold", marginTop: 5 }}>No Member Found :{'('}</Text>
                    </View>
                }

            </View>

            <View>
                <CustomBottomTabNavigator />
            </View>
        </View>
    )
}

export default HomeScreenOurTeam