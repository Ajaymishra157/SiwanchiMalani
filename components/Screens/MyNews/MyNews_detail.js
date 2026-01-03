import { View, Text, Image, ScrollView, TouchableOpacity, Dimensions } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import HeaderwithBack from '../../Common/HeaderwithBack'
import AutoHeightWebView from 'react-native-autoheight-webview'
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_ENDPOINTS } from '../../Constant/ApiConstant'

const MyNews_detail = () => {
    const route = useRoute();
    const newsid = route.params.id;
    const rightArrow = require("../../../assets/right-arrow.png");
    const image1 = require("../../../assets/profile_pic.jpg");
    const [data, setData] = useState(null);
    const category = route.params.category;
    const navigation = useNavigation()
    const widthof = Dimensions.get('window').width;
    const [userId, setuserId] = useState(null);

    const fetchNewsDetail = async () => {
        const response = await fetch(API_ENDPOINTS.NEWS_DETAIL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ news_id: newsid, member_id: userId }),
        });
        const result = await response.json();
        setData(result.payload);
    }


    useFocusEffect(
        React.useCallback(() => {
            const fetchData = async () => {
                const storedUserId = await AsyncStorage.getItem('userId');
                setuserId(storedUserId);

                if (userId && newsid) {
                    fetchNewsDetail();
                }
            };
            fetchData();
        }, [userId, newsid])
    );

    return (
        <View style={{ flex: 1 }}>
            <HeaderwithBack />
            <ScrollView keyboardShouldPersistTaps='handled'>
                {
                    data ? (
                        <ScrollView style={{ width: "95%", alignSelf: "center", gap: 10, flex: 1 }}>
                            <View><Text style={{ color: "black", fontSize: 16, fontFamily: 'Inter-Bold', borderBottomColor: "gray", borderBottomWidth: 1, paddingBottom: 10 }}>{data[0].news_heading}</Text></View>
                            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                                <View><Text style={{ color: "black", fontSize: 12, fontFamily: "Inter-Medium" }}>{data[0].news_place}</Text></View>
                                <View><Text style={{ color: "black", fontSize: 12, fontFamily: "Inter-Medium" }}>Published: {data[0].post_time}</Text></View>
                            </View>
                            <View style={{ alignItems: "center", borderBottomColor: "gray", borderBottomWidth: 1, marginBottom: 5, paddingVertical: 5, width: "100%", justifyContent: "center" }}>
                                <Image source={{ uri: data[0].news_image }} resizeMode='contain' style={{ height: 300, width: widthof - 30, borderRadius: 5 }} />
                            </View>
                            <AutoHeightWebView
                                style={{ width: "100%" }}
                                source={{ html: data[0].news_description }}
                                scalesPageToFit={false}
                                viewportContent={'width=device-width, user-scalable=no'}
                            />
                        </ScrollView>
                    ) : <></>
                }
            </ScrollView>
        </View>
    )
}

export default MyNews_detail