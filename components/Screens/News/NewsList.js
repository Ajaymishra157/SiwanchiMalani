import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useRoute, useNavigation } from '@react-navigation/native'
import HeaderwithBack from '../../Common/HeaderwithBack'
import NewsListComponent from './NewsListComponent'
import { API_ENDPOINTS } from '../../Constant/ApiConstant'




const NewsList = () => {
    const route = useRoute();
    const navigation = useNavigation();
    const id = route.params.id;
    const category = route.params.category;
    const rightArrow = require("../../../assets/right-arrow.png");
    const [data, setData] = useState(null);


    const fetchNews = async () => {
        const response = await fetch(API_ENDPOINTS.CATEGORY_WISE_NEWS, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ news_category_id: id }),
        });
        const result = await response.json();
        if (result.code == 200) {
            setData(result.payload);
        }

    }

    useEffect(() => {
        if (id) {
            fetchNews()
        }
    }, [id])

    const moveToNewsDetail = (id) => {
        navigation.navigate("NewsDetail", { id, category })
    }


    return (
        <ScrollView>
            <HeaderwithBack />
            <View style={{ alignItems: "flex-start", flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 10 }}>
                <Text style={{ color: "#1a6dab", fontSize: 15, fontFamily: 'Inter-Regular' }} >Home </Text>
                <Image source={rightArrow} style={{ height: 15, width: 15 }} />
                <Text style={{ color: "#1a6dab", fontSize: 15, fontFamily: 'Inter-Regular' }} >News</Text>
                <Image source={rightArrow} style={{ height: 15, width: 15 }} />
                <Text style={{ color: "#1a6dab", fontSize: 15, fontFamily: 'Inter-Regular' }} >{category}</Text>
            </View>

            <View style={{ padding: 5, gap: 10 }}>
                {
                    data ? data.map((item, index) => (
                        <TouchableOpacity key={index} onPress={() => moveToNewsDetail(item.id)}>
                            <NewsListComponent news_date={item.news_date} news_description={item.news_description} news_heading={item.news_heading} news_image={item.news_image} news_place={item.news_place} news_time={item.news_time} />

                        </TouchableOpacity>
                    )) : <View style={{ justifyContent: "center", alignItems: "center", }}>
                        <Text style={{ color: "red", fontSize: 22, fontFamily: "Inter-SemiBold" }}>No News Yet</Text>
                    </View>
                }

            </View>



        </ScrollView>
    )
}

export default NewsList