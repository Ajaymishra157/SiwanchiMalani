import { View, Text, Image, ScrollView, TouchableOpacity, Dimensions, Share } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import HeaderwithBack from '../../Common/HeaderwithBack';
import AutoHeightWebView from 'react-native-autoheight-webview';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NewsListComponent2 from './NewsListComponent2';
import ShimmerComp from './ShimmerComp';
import { fetchNewsDetailRequest, fetchNewsRequest } from '../../redux/actions';
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';

const NewsDetail = () => {
    const route = useRoute();
    const { id, category_id } = route.params;
    const [status, setStatus] = useState("notsave");
    const navigation = useNavigation();
    const widthof = Dimensions.get('window').width;
    const saveHollow = require("../../../assets/saveHallow.png");
    const saveLogoDark = require("../../../assets/saveDark.png");
    const shareicon = require('../../../assets/share.png');
    const [userId, setUserId] = useState(null);
    const scrollViewRef = useRef(null);
    const dispatch = useDispatch();
    const { newsDetail, newsData, loading, error } = useSelector(state => state.news);
    useEffect(() => {
        if (id) {
            dispatch(fetchNewsDetailRequest(id));
            dispatch(fetchNewsRequest(category_id));
        }
    }, [id, category_id, dispatch]);

    useEffect(() => {
        if (newsDetail && newsDetail.payload && newsDetail.payload.length > 0) {
            setStatus(newsDetail.payload[0].issave);
        } else {
            setStatus("notsave");
        }
    }, [newsDetail]);

    useEffect(() => {
        if (scrollViewRef.current) {
            scrollViewRef.current.scrollTo({ y: 0, animated: false });
        }
    }, [newsDetail]);


    useFocusEffect(
        React.useCallback(() => {
            const fetchData = async () => {
                const storedUserId = await AsyncStorage.getItem('userId');
                setUserId(storedUserId);
            };
            fetchData();
        }, [userId, id])
    );

    const saveThisNews = async (newsID) => {
        if (!userId) {
            navigation.navigate('LogoutHomeScreen');
            return;
        }

        try {
            const response = await fetch(API_ENDPOINTS.SAVE_NEWS, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ member_id: userId, news_id: newsID }),
            });
            const result = await response.json();
            if (result.code === "200") {
                setStatus(result.Payload.status === "Active" ? "saved" : "notsave");
            }
        } catch (error) {
            console.error("Error saving news:", error);
        }
        dispatch(fetchNewsDetailRequest(newsID));
    };



    const shareThisNews = async (newsID) => {
        if (!userId) {
            navigation.navigate('LogoutHomeScreen');
            return;
        }
        try {
            const url = `${API_ENDPOINTS.NEWS_DETAIL_URL}/${newsID}`;
            await Share.share({
                message: `Check out our home page: ${url}`,
            });
        } catch (error) {
            console.log('Error sharing:', error.message);
        }
    };

    const moveToNewsDetail = (newsId) => {
        navigation.reset({
            index: 0,
            routes: [{ name: 'NewsDetail', params: { id: newsId, category_id } }],
        });
    };

    useEffect(() => {
        // Scroll to top when data is loaded
        if (scrollViewRef.current) {
            scrollViewRef.current.scrollTo({ y: 0, animated: false });
        }
    }, [newsDetail]);

    const currentNews = (newsDetail && newsDetail.payload && newsDetail.payload.length > 0) ? newsDetail.payload[0] : {};
    console.log("current news", currentNews);

    if (loading) {
        return <ShimmerComp />;
    }

    if (!currentNews || Object.keys(currentNews).length === 0) {
        return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>No News Available</Text></View>;
    }

    return (
        <View style={{ flex: 1, paddingHorizontal: 5 }}>
            <HeaderwithBack />

            <ScrollView ref={scrollViewRef}>
                <View style={{ width: "95%", alignSelf: "center", gap: 10, marginTop: 10 }}>
                    <View>
                        <Text style={{ color: "black", fontSize: 16, fontFamily: 'Inter-Bold', borderBottomColor: "gray", borderBottomWidth: 1, paddingBottom: 10 }}>
                            {currentNews.news_heading}
                        </Text>
                    </View>
                    <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                        <View>
                            <Text style={{ color: "black", fontSize: 12, fontFamily: "Inter-Medium" }}>{currentNews.news_place}</Text>
                        </View>
                        <View>
                            <Text style={{ color: "black", fontSize: 12, fontFamily: "Inter-Medium" }}>Published: {currentNews.post_time}</Text>
                        </View>
                    </View>
                    <View style={{ alignItems: "center", borderBottomColor: "gray", borderBottomWidth: 1, marginBottom: 5, paddingVertical: 5, width: "100%", justifyContent: "center" }}>
                        <Image source={{ uri: currentNews.news_image }} resizeMode='contain' style={{ height: 300, width: widthof - 30, borderRadius: 5 }} />
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: 'flex-end' }}>
                        <View style={{ marginRight: 10 }}>
                            {status === "notsave" ? (
                                <TouchableOpacity onPress={() => saveThisNews(currentNews.id)} style={{ flexDirection: "row", gap: 10 }}>
                                    <Image source={saveHollow} style={{ height: 18, width: 17 }} />
                                    <Text style={{ color: "#000", fontFamily: "Inter-Regular", fontSize: 15 }}>Save</Text>
                                </TouchableOpacity>
                            ) : (
                                <TouchableOpacity onPress={() => saveThisNews(currentNews.id)} style={{ flexDirection: "row", gap: 10 }}>
                                    <Image source={saveLogoDark} style={{ height: 18, width: 17 }} />
                                    <Text style={{ color: "#000", fontFamily: "Inter-Regular", fontSize: 15 }}>Save</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                        <TouchableOpacity onPress={() => shareThisNews(currentNews.id)} style={{ flexDirection: "row", gap: 10 }}>
                            <Image source={shareicon} style={{ height: 20, width: 17, tintColor: '#000' }} />
                            <Text style={{ fontSize: 15, fontFamily: "Inter-Regular", color: "#000" }}>Share</Text>
                        </TouchableOpacity>
                    </View>
                    <AutoHeightWebView
                        style={{ width: "100%" }}
                        source={{ html: currentNews.news_description || '' }}
                        scalesPageToFit={false}
                        viewportContent={'width=device-width, user-scalable=no'}
                    />
                </View>


                <View style={{ marginBottom: 50, marginTop: 40 }}>
                    <Text style={{ fontFamily: 'Inter-SemiBold', fontSize: 20, color: '#FFF', backgroundColor: '#000', textAlign: 'center', marginBottom: 30 }}>Related News </Text>
                    {
                        newsData ? (
                            newsData.length > 0 ?
                                newsData.map((item, index) => (
                                    <View key={index}>
                                        <TouchableOpacity activeOpacity={1} onPress={() => moveToNewsDetail(item.id)}>
                                            <NewsListComponent2
                                                news_date={item.post_time}
                                                news_heading={item.news_heading}
                                                news_image={item.news_image}
                                                news_place={item.news_place}
                                                news_time={item.news_time}
                                                news_tag={item.news_tag}
                                            />
                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                                <Text style={{ fontSize: 13, color: "gray", fontFamily: 'Inter-SemiBold' }}>{item.post_time} | {item.news_place}</Text>
                                            </View>
                                            <View style={{ borderBottomWidth: 1, borderBottomColor: "gray", height: 1, width: "95%", alignSelf: "center", marginTop: 10 }}></View>
                                        </TouchableOpacity>
                                    </View>
                                ))
                                :
                                <View style={{ justifyContent: "center", alignItems: "center" }}>
                                    <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>No News</Text>
                                </View>
                        ) : <ShimmerComp />
                    }
                </View>
            </ScrollView>
            <View style={{ justifyContent: 'flex-end' }}>
                <CustomBottomTabNavigator />
            </View>
        </View>
    );
};

export default NewsDetail;
