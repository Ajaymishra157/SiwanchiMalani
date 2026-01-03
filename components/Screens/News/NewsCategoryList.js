import { View, Text, TouchableOpacity, Image, ScrollView, Animated, RefreshControl, Share, TextInput } from 'react-native';
import React, { useEffect, useState, useRef, useCallback } from 'react';
import NewsCategoryComponent from './NewsCategoryComponent';
import { useNavigation } from '@react-navigation/native';
import NewsListComponent from './NewsListComponent';
import NewsListComponent2 from './NewsListComponent2';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Sound from 'react-native-sound';
import ShimmerComp from './ShimmerComp';
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNewsRequest, fetchCategoriesRequest } from '../../redux/actions';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';

const NewsCategoryList = () => {
  const [userId, setuserId] = useState(null);
  const navigation = useNavigation();
  const saveLogoDark = require("../../../assets/saveDark.png");
  const saveLogoHallow = require("../../../assets/saveHallow.png");
  const nonews = require("../../../assets/nonews-removebg-preview.png");
  const topnewsicon = require('../../../assets/top_news.png');
  const shareicon = require('../../../assets/share.png');
  const headlogo = require("../../../assets/logoAppNobg.png");
  const hamburger = require("../../../assets/backArrow.png");
  const searchicon = require("../../../assets/search.png");

  const staticTopNewsItem = {
    id: 'static-top-news',
    news_category_name: 'Top News',
    news_category_image: topnewsicon,
  };

  const [status, setStatus] = useState("notsave");
  const [searchMode, setSearchMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState(null);

  const [newsid, setNewsid] = useState(staticTopNewsItem.id);
  const [colorof, setColorof] = useState(staticTopNewsItem.news_category_name);


  const dispatch = useDispatch();
  const { newsData, categories } = useSelector(state => state.news);
  const [categoriesArray, setCategoriesArray] = useState([]);

  const fetchNews = (id) => {
    setNewsid(id);
    return dispatch(fetchNewsRequest(id));
  };

  const fetchCategories = () => {
    dispatch(fetchCategoriesRequest());
  };

  useEffect(() => {
    if (categories && Array.isArray(categories.payload)) {
      setCategoriesArray(categories.payload);
    }
  }, [categories]);

  const searchNews = async (query) => {
    if (!query) {
      setSearchResults(null);
      return;
    }
    const response = await fetch(API_ENDPOINTS.SEARCH_NEWS, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ search: query }),
    });
    const result = await response.json();
    if (result.code === 200) {
      setSearchResults(result.payload);
    } else {
      setSearchResults("noData");
    }
  };

  useEffect(() => {
    if (searchMode) {
      searchNews(searchQuery);
    } else {
      fetchNews(newsid ? newsid : staticTopNewsItem.id);
      setColorof(colorof ? colorof : staticTopNewsItem.news_category_name);
    }
  }, [searchQuery, searchMode, newsid]);

  useEffect(() => {
    const fetchData = async () => {
      const storedUserId = await AsyncStorage.getItem('userId');
      setuserId(storedUserId);
    };
    fetchData();
    fetchCategories();
  }, [userId]);

  const saveThisNews = async (newsID) => {
    if (!userId) {
      navigation.navigate('LogoutHomeScreen');
      return;
    }
    setStatus(!status)
    handleImagePress();


    try {
      const response = await fetch(API_ENDPOINTS.SAVE_NEWS, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ member_id: userId, news_id: newsID }),
      });

      const result = await response.json();
      console.log('API result:', result); // Log the API response

      if (result.code == 200) {
      } else {
        console.error('Failed to save news:', result);
      }
      fetchNews(); // Optionally refetch to ensure data is synced
    } catch (error) {
      console.error('Error saving news:', error);
    }
  };

  const scaleValue = useRef(new Animated.Value(1)).current;

  var ding = new Sound('pop.mp3', Sound.MAIN_BUNDLE, (error) => {
    if (error) {
      console.log('Failed to load sound:', error);
    }
  });

  const handleImagePress = () => {
    ding.play();
    scaleValue.setValue(1);
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 1.3,
        duration: 500,
        useNativeDriver: false,
      }),
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 500,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const shareThisNews = async (newsID) => {
    if (!userId) {
      navigation.navigate('LogoutHomeScreen');
      return;
    }
    try {
      const url = `${API_ENDPOINTS.NEWS_DETAIL_URL}/${newsID}`;
      await Share.share({
        message: `Check out this news: ${url}`,
      });
    } catch (error) {
      console.log('Error sharing:', error.message);
    }
  };

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchNews(newsid)
  }, [newsid]);

  return (
    <>
      <View style={{ flex: 1 }}>
        <View style={{ backgroundColor: "white", paddingVertical: 6, justifyContent: 'space-between', flexDirection: 'row', paddingHorizontal: 10 }}>
          {!searchMode ? (
            <>
              <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 5, padding: 6 }}>
                <Image source={hamburger} style={{ height: 20, width: 20 }} />
              </TouchableOpacity>
              <Image source={headlogo} style={{ height: 40, width: 120 }} />
              <TouchableOpacity onPress={() => setSearchMode(true)} style={{ marginTop: 3, padding: 6 }}>
                <Image source={searchicon} style={{ height: 25, width: 25, tintColor: '#000' }} />
              </TouchableOpacity>
            </>
          ) : (
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, borderWidth: 1, borderColor: 'gray', borderRadius: 10 }}>
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search News"
                placeholderTextColor='gray'
                style={{ paddingLeft: 10, color: '#000', fontFamily: 'Inter-Regular', width: "90%", fontSize: 15 }}
              />
              <TouchableOpacity onPress={() => {
                setSearchQuery("");
                setSearchResults(null);
                setSearchMode(false);
              }} style={{ paddingHorizontal: 10 }}>
                <Text style={{ fontSize: 25, color: 'black' }}>X</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={{ justifyContent: "flex-start", paddingHorizontal: 6 }}>
          {!searchMode && (categoriesArray.length > 0 || staticTopNewsItem) && (
            <View style={{ borderBottomColor: "gray", borderBottomWidth: 0.2 }}>
              <ScrollView showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 5 }}>
                {[staticTopNewsItem, ...categoriesArray].reduce((result, item, index) => {
                  if (index % 2 == 0) {
                    result.push([item]);
                  } else {
                    result[result.length - 1].push(item);
                  }
                  return result;
                }, []).map((row, rowIndex) => (
                  <View key={rowIndex} style={{ flexDirection: "row", gap: 15, marginBottom: 0 }}>
                    {row.map((item, index) => (
                      <TouchableOpacity
                        key={index}
                        onPress={() => {
                          fetchNews(item.id);
                          setColorof(item.news_category_name);
                        }}
                      >
                        <NewsCategoryComponent
                          category={item.news_category_name}
                          usecol={colorof}
                          newsimg={item.news_category_image}
                        />
                      </TouchableOpacity>
                    ))}
                  </View>
                ))}
              </ScrollView>
            </View>
          )}

          <ScrollView keyboardShouldPersistTaps='handled' showsVerticalScrollIndicator={false} refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          }>
            <View style={{ marginBottom: 150 }}>
              {searchMode ? (
                searchResults ? (
                  searchResults !== "noData" ? (
                    searchResults.map((item, index) => (
                      <TouchableOpacity key={index} activeOpacity={1} onPress={() => navigation.navigate("NewsDetail", { id: item.id, category_id: item.news_category_id })}>
                        <NewsListComponent2
                          news_date={item.post_time}
                          news_heading={item.news_heading}
                          news_image={item.news_image}
                          news_place={item.news_place}
                          news_time={item.news_time}
                          news_tag={item.news_tag}
                        />
                        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 5 }}>
                          <Text style={{ fontSize: 13, color: "gray", fontFamily: 'Inter-SemiBold' }}>{item.post_time} | {item.news_place}</Text>
                        </View>
                        <View style={{ borderBottomWidth: 1, borderBottomColor: "gray", height: 1, width: "95%", alignSelf: "center", marginTop: 10 }}></View>
                      </TouchableOpacity>
                    ))
                  ) : (
                    <View style={{ justifyContent: "center", alignItems: "center" }}>
                      <Image source={nonews} style={{ height: 400, width: 400 }} />
                      <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>No Results Found</Text>
                    </View>
                  )
                ) : <ShimmerComp />
              ) : (
                newsData ? (
                  newsData !== "noData" ? (
                    newsData.map((item, index) => (
                      <View key={index}>
                        {index === 0 ? (
                          <View>
                            <TouchableOpacity activeOpacity={1} onPress={() => navigation.navigate("NewsDetail", { id: item.id, category_id: item.news_category_id })}>
                              <NewsListComponent
                                news_date={item.news_date}
                                news_heading={item.news_heading}
                                news_image={item.news_image}
                                news_place={item.news_place}
                                news_time={item.news_time}
                              />
                            </TouchableOpacity>
                            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 10 }}>
                              <Text style={{ fontSize: 13, color: "gray", fontFamily: 'Inter-SemiBold' }}>{item.post_time} | {item.news_place}</Text>
                              <View style={{ flexDirection: "row", gap: 10, paddingRight: 15 }}>
                                <TouchableOpacity activeOpacity={1} onPress={() => saveThisNews(item.id)} style={{ flexDirection: "row", gap: 5 }}>
                                  {item.issave === "notsave" ?
                                    <Animated.Image source={saveLogoHallow} style={{ height: 20, width: 17, transform: [{ scale: scaleValue }] }} /> :
                                    <Animated.Image source={saveLogoDark} style={{ height: 20, width: 17, transform: [{ scale: scaleValue }] }} />
                                  }
                                  <Text style={{ fontSize: 13, fontFamily: "Inter-SemiBold", color: "black" }}>Save</Text>
                                </TouchableOpacity>
                                <TouchableOpacity activeOpacity={1} onPress={() => shareThisNews(item.id)} style={{ flexDirection: "row", gap: 5 }}>
                                  <Image source={shareicon} style={{ height: 20, width: 17, tintColor: '#000' }} />
                                  <Text style={{ fontSize: 13, fontFamily: "Inter-SemiBold", color: "#000" }}>Share</Text>
                                </TouchableOpacity>
                              </View>
                            </View>
                            <View style={{ borderBottomWidth: 1, borderBottomColor: "gray", height: 1, width: "95%", alignSelf: "center", marginTop: 10 }}></View>
                          </View>
                        ) : (
                          <TouchableOpacity activeOpacity={1} onPress={() => navigation.navigate("NewsDetail", { id: item.id, category_id: item.news_category_id })}>
                            <NewsListComponent2
                              news_date={item.post_time}
                              news_heading={item.news_heading}
                              news_image={item.news_image}
                              news_place={item.news_place}
                              news_time={item.news_time}
                              news_tag={item.news_tag}
                            />
                            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 5 }}>
                              <Text style={{ fontSize: 13, color: "gray", fontFamily: 'Inter-SemiBold' }}>{item.post_time} | {item.news_place}</Text>
                              <View style={{ flexDirection: "row", gap: 10, paddingRight: 15 }}>
                                <TouchableOpacity activeOpacity={1} onPress={() => saveThisNews(item.id)} style={{ flexDirection: "row", gap: 5 }}>
                                  {item.issave == "notsave" ?
                                    <Animated.Image source={saveLogoHallow} style={{ height: 17, width: 15, transform: [{ scale: scaleValue }] }} /> :
                                    <Animated.Image source={saveLogoDark} style={{ height: 17, width: 15, transform: [{ scale: scaleValue }] }} />
                                  }
                                  <Text style={{ fontSize: 13, fontFamily: "Inter-SemiBold", color: "black" }}>Save</Text>
                                </TouchableOpacity>
                                <TouchableOpacity activeOpacity={1} onPress={() => shareThisNews(item.id)} style={{ flexDirection: "row", gap: 5 }}>
                                  <Image source={shareicon} style={{ height: 18, width: 15, tintColor: '#000' }} />
                                  <Text style={{ fontSize: 13, fontFamily: "Inter-SemiBold", color: "#000" }}>Share</Text>
                                </TouchableOpacity>
                              </View>
                            </View>
                            <View style={{ borderBottomWidth: 1, borderBottomColor: "gray", height: 1, width: "95%", alignSelf: "center", marginTop: 10 }}></View>
                          </TouchableOpacity>
                        )}
                      </View>
                    ))
                  ) : (
                    <View style={{ justifyContent: "center", alignItems: "center" }}>
                      <Image source={nonews} style={{ height: 400, width: 400 }} />
                      <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>No News</Text>
                    </View>
                  )
                ) : <ShimmerComp />
              )}
            </View>
          </ScrollView>
        </View>
      </View>

      <View style={{ justifyContent: 'flex-end' }}>
        <CustomBottomTabNavigator />
      </View>
    </>
  );
};

export default NewsCategoryList;
