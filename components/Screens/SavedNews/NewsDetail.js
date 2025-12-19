import { View, Text, Image, ScrollView, TouchableOpacity, Dimensions } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import HeaderwithBack from '../../Common/HeaderwithBack'
// import { WebView } from 'react-native-webview';
// import { flingGestureHandlerProps } from 'react-native-gesture-handler/lib/typescript/handlers/FlingGestureHandler';
// import AutoHeightWebView from 'react-native-autoheight-webview'
// import MyWebView from 'react-native-webview-autoheight';
import AutoHeightWebView from 'react-native-autoheight-webview'
// import HeaderwithBackAndSave from '../../Common/HeaderwithBackAndSave'
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_ENDPOINTS } from '../../Constant/ApiConstant'


const NewsDetail = () => {
    const route = useRoute();
    const id = route.params.id;
    const rightArrow = require("../../../assets/right-arrow.png");
    const image1 = require("../../../assets/profile_pic.jpg");
    const [data, setData] = useState(null);
    const category = route.params.category;
    const navigation = useNavigation()
    const widthof = Dimensions.get('window').width;

    const saveHollow = require("../../../assets/saveHallow.png");
    const saveLogoDark = require("../../../assets/saveDark.png");
    const [userId, setuserId] = useState(null);


    const fetchNewsDetail = async () => {
        const response = await fetch(API_ENDPOINTS.NEWS_DETAIL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ news_id: id, member_id: userId }),
        });
        const result = await response.json();
        setData(result.payload);
    }


    useFocusEffect(
        React.useCallback(() => {
            const fetchData = async () => {
                const storedUserId = await AsyncStorage.getItem('userId');
                setuserId(storedUserId);

                if (userId && id) {
                    fetchNewsDetail();
                }
            };
            fetchData();
        }, [userId, id])
    );



    const saveThisNews = async (newsID) => {
        // setstatus(!status);
        // handleImagePress()
        const response = await fetch(API_ENDPOINTS.SAVE_NEWS, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ member_id: userId, news_id: newsID }),
        });

        const result = await response.json();
        if (result.code == "200") {
        }
        fetchNewsDetail();
    }

    return (
        <View style={{ flex: 1, paddingHorizontal: 5 }}>
            <HeaderwithBack />

            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 10 }}>
                <View style={{ alignItems: "flex-start", flexDirection: "row", alignItems: "center" }}>
                    <TouchableOpacity><Text style={{ color: "#1a6dab", fontSize: 15, fontFamily: 'Inter-Medium' }} >Saved News</Text></TouchableOpacity>
                </View>
                <View>
                    {
                        data ? (data[0].issave == "notsave" ? <TouchableOpacity onPress={() => saveThisNews(data[0].id)}><Image source={saveHollow} style={{ height: 20, width: 17 }} /></TouchableOpacity> :
                            <TouchableOpacity onPress={() => saveThisNews(data[0].id)}><Image source={saveLogoDark} style={{ height: 20, width: 17 }} /></TouchableOpacity>) : <Image source={saveHollow} style={{ height: 20, width: 17 }} />
                    }

                </View>

            </View>


            <ScrollView>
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
                            {/* <View style={{flex:1}}> */}
                            {/* <Text style={{ color: "black", fontSize: 14, fontFamily: 'Inter-Regular' }}>{data[0].news_description}</Text> */}


                            <AutoHeightWebView
                                style={{ width: "100%" }}
                                source={{ html: data[0].news_description }}
                                scalesPageToFit={false}
                                viewportContent={'width=device-width, user-scalable=no'}

                            />

                            {/* </View> */}

                        </ScrollView>
                    ) : <></>
                }
            </ScrollView>

        </View>
    )
}

export default NewsDetail