import { View, Text, TextInput, TouchableOpacity, Image, Modal, ScrollView, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import HeaderwithBack from '../../Common/HeaderwithBack'
import Collapsible from 'react-native-collapsible'
import AsyncStorage from '@react-native-async-storage/async-storage'
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator'
import Component_SingleMember1 from './Component_SingleMember1'
import { API_ENDPOINTS } from '../../Constant/ApiConstant'


const Filter_List = () => {

    const [collapsedState, setCollapasedState] = useState(true);
    const filtericon = require("../../../assets/filter.png");
    const up = require("../../../assets/up.png");

    var ageList = Array.from({ length: 100 }, (_, index) => index + 1);
    const [genderType, setgenderType] = useState(null);
    const [isSaved, setIsSaved] = useState(false);
    const [savedMembers, setSavedMembers] = useState({});
    const [minAge, setMinAge] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [maxAgemodalVisible, setMaxAgeModalVisible] = useState(false);
    const [maxAge, setMaxAge] = useState(null);
    const [maxAgeList, setMaxAgeList] = useState([]);
    const [surname, setsurname] = useState(null);
    const [city, setcity] = useState(null);
    const [Nativecity, setNativecity] = useState(null);
    const [member_id, setuserId] = useState(null);
    const [details_id, setdetailsid] = useState(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [data, setdata] = useState(null);
    const [status, setstatus] = useState("notsave");
    const [loading, setLoading] = useState(true);
    const [showNoMatch, setShowNoMatch] = useState(false);

    const toggleCollapse = () => {
        setCollapasedState(!collapsedState);
    }

    const insertmatrimonialfilter = async () => {
        const response = await fetch(API_ENDPOINTS.USER_FILTER_DETAIL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ "member_id": member_id }),
        });
        const result = await response.json();
        if (result.code == "200") {
            setsurname(result.data.surname);
            setgenderType(result.data.prefered_gender);
            setMinAge(result.data.min_age);
            setMaxAge(result.data.mex_age);
            setdetailsid(result.data.details_id);
            setcity(result.data.current_city);
            setNativecity(result.data.native_city);
        }
        else {
            console.log("code 400")
        }
    }

    useEffect(() => {
        const updatedMaxAgeList = [];
        for (let i = minAge - -1; i <= 100; i++) {
            updatedMaxAgeList.push(i);
        }
        setMaxAgeList(updatedMaxAgeList);
    }, [maxAgemodalVisible])


    useEffect(() => {
        const fetchData = async () => {
            const storedUserId = await AsyncStorage.getItem('userId');
            setuserId(storedUserId);
        };
        fetchData()

        if (member_id) {
            insertmatrimonialfilter();
        }
    }, [member_id])

    const savedata = async () => {
        const response = await fetch(API_ENDPOINTS.UPDATE_FILTER, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ "details_id": details_id, "prefered_gender": genderType, "surname": surname, "min_age": minAge, "mex_age": maxAge }),
        });
        const result = await response.json();
        if (result.code == "200") {
            filterdata();
        }
    }

    const filterdata = async () => {
        const response = await fetch(API_ENDPOINTS.FILTER_MEMBERS, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ "member_gender": genderType, "member_last_name": surname, "min_age": minAge, "max_age": maxAge, "member_city_name": city, "member_native_place": Nativecity, "details_id": details_id }),
        });
        const result = await response.json();
        if (result.code == "200") {
            setdata(result.payload);
        }
        else {
            setdata(null);
        }
    }

    useEffect(() => {
        filterdata()
    }, [genderType, surname, minAge, maxAge, city, Nativecity])

    useEffect(() => {
        checkLoginStatus()
    }, [])

    const checkLoginStatus = async () => {
        const token = await AsyncStorage.getItem('userId');
        setIsLoggedIn(!!token);
    }

    const handleSave = async (member_id) => {
        setstatus(!status);
        const response = await fetch(API_ENDPOINTS.SAVE_MEMBER, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                member_id: member_id,
                details_id: details_id,
            }),
        });

        const result = await response.json();
        if (result.code == "200") {
        } else {
            console.log('Failed to save member');
        }
        filterdata(member_id);
    };

    return (
        <View style={{ flex: 1 }}>
            <HeaderwithBack />

            <View style={{ flexDirection: 'row', justifyContent: "flex-end", paddingHorizontal: 5 }}>
                <TouchableOpacity onPress={toggleCollapse} style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                    <Image source={filtericon} style={{ height: 20, width: 20 }} />
                    <Text style={{ color: "#1a6dab", fontSize: 18, fontFamily: "Inter-Regular" }}>Filter</Text>
                </TouchableOpacity>

            </View>

            <Collapsible collapsed={collapsedState} style={{ width: "100%" }}>

                <View style={{ gap: 10, backgroundColor: "white", paddingHorizontal: 15, margin: 5, paddingVertical: 5, width: "100%" }}>

                    <View style={{ flexDirection: "row", justifyContent: "space-between", }}>

                        <View style={{ width: "45%" }} >
                            <Text style={{ fontSize: 15, color: "#4D3951", fontFamily: "Inter-SemiBold" }}>Surname</Text>
                            <TextInput placeholder='Sharma, Prajapat..' placeholderTextColor={"gray"} style={{ borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 0, paddingHorizontal: 5, fontFamily: "Inter-Regular", fontSize: 14, color: "black" }} onChangeText={(txt) => setsurname(txt)} value={surname ? surname : null} />
                        </View>

                        <View >
                            <Text style={{ fontSize: 16, fontFamily: "Inter-SemiBold", color: "#4D3951" }}>Gender</Text>

                            <View style={{ flexDirection: "row" }}>
                                <View style={{ flexDirection: "row", justifyContent: "flex-start", paddingBottom: 5, gap: 10, flexWrap: "wrap" }}>
                                    <TouchableOpacity onPress={() => setgenderType("Male")} style={{ borderRadius: 15, borderWidth: 1, borderColor: genderType == "Male" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: genderType == "Male" ? "#EBF3FE" : "white" }}>
                                        <Text style={{ color: genderType == "Male" ? "#3463AC" : "#4D3951", fontSize: 12, fontFamily: "Inter-Regular" }}>Male</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity onPress={() => setgenderType("Female")} style={{ borderRadius: 15, borderWidth: 1, borderColor: genderType == "Female" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: genderType == "Female" ? "#EBF3FE" : "white" }}>
                                        <Text style={{ color: genderType == "Female" ? "#3463AC" : "#4D3951", fontSize: 12, fontFamily: "Inter-Regular" }}>Female</Text>
                                    </TouchableOpacity>

                                </View>
                            </View>
                        </View>

                    </View>

                    <View style={{ flexDirection: "row", gap: 10, justifyContent: "space-between", marginBottom: 10 }}>
                        <View style={{ width: "45%" }} >
                            <Text style={{ fontSize: 15, color: "#4D3951", fontFamily: "Inter-SemiBold" }}>Current City</Text>
                            <TextInput placeholder='surat' placeholderTextColor={"gray"} style={{ borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 0, paddingHorizontal: 5, fontFamily: "Inter-Regular", fontSize: 14, color: "black" }} onChangeText={(txt) => setcity(txt)} value={city ? city : null} />
                        </View>

                        <View style={{ width: "45%" }} >
                            <Text style={{ fontSize: 15, color: "#4D3951", fontFamily: "Inter-SemiBold" }}>Native City</Text>
                            <TextInput placeholder='surat' placeholderTextColor={"gray"} style={{ borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 0, paddingHorizontal: 5, fontFamily: "Inter-Regular", fontSize: 14, color: "black" }} onChangeText={(txt) => setNativecity(txt)} value={Nativecity ? Nativecity : null} />
                        </View>
                    </View>

                    <View style={{ flexDirection: "row", gap: 10, justifyContent: "space-between" }}>
                        <TouchableOpacity onPress={() => setModalVisible(true)} style={{ borderWidth: 0.2, borderColor: "gray", fontSize: 16, fontFamily: "Inter-Regular", padding: 2, alignItems: "center", padding: 5, width: "45%" }}>
                            <Text style={{ color: "black", fontFamily: "Inter-Medium" }}>{minAge ? minAge : "Select Min Age"}</Text>
                        </TouchableOpacity>


                        <TouchableOpacity onPress={() => setMaxAgeModalVisible(true)} style={{ borderWidth: 0.2, borderColor: "gray", fontSize: 16, fontFamily: "Inter-Regular", padding: 2, alignItems: "center", padding: 5, width: "45%" }}>
                            <Text style={{ color: "black", fontFamily: "Inter-Medium" }}>{maxAge ? maxAge : "Select Max Age"}</Text>
                        </TouchableOpacity>

                    </View>

                    <View>
                        <TouchableOpacity style={{ backgroundColor: "teal", paddingHorizontal: 15, borderRadius: 5, paddingVertical: 7 }} onPress={savedata} >
                            <Text style={{ color: "white", fontSize: 15, textAlign: "center", fontFamily: "Inter-Medium" }}>Filter</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={{ alignItems: "center" }}>
                        <TouchableOpacity onPress={toggleCollapse}>
                            <Image source={up} style={{ width: 20, height: 20 }} />
                        </TouchableOpacity>
                    </View>

                </View>

            </Collapsible>

            <ScrollView>
                {data && data.length > 0 ? (
                    data.map((item, index) => (
                        <View key={index} style={{ marginBottom: 10 }}>
                            <Component_SingleMember1
                                id={item.id}
                                name={item.member_name}
                                city={item.city}
                                img={item.member_image}
                                phone_no={item.member_mobile_no1}
                                isLoggedIn={isLoggedIn}
                                youtube={item.member_youtube_link}
                                instagram={item.member_instagram_link}
                                facebook={item.facebook_link}
                                isSaved={item.issaved} // Individual saved state
                                onSavePress={() => handleSave(item.id)}
                            />
                        </View>
                    ))
                ) : (
                    <Text style={{ fontFamily: 'Inter-SemiBold', marginTop: 30, fontSize: 18, color: '#000', textAlign: 'center' }}>
                        No Match Found
                    </Text>
                )}
            </ScrollView>


            <Modal animationType="fade" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
                <View style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1, justifyContent: "center", alignItems: "center" }}>
                    <View style={{ alignItems: "flex-end", width: "80%", paddingBottom: 10 }}>
                        <TouchableOpacity onPress={() => setModalVisible(false)}>
                            <Text style={{ fontSize: 22, color: "white", fontFamily: "Inter-Bold" }}>X</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ width: "90%", backgroundColor: "white", padding: 10, borderRadius: 5, maxHeight: 300 }}>
                        <View style={{ borderBottomColor: "black", borderBottomWidth: 0.2, paddingBottom: 5 }}><Text style={{ fontSize: 19, fontFamily: "Inter-Bold", color: "black" }}>Select Minimum Age</Text></View>
                        <ScrollView>
                            {
                                ageList.map((item, index) => (
                                    <TouchableOpacity onPress={() => { setMinAge(item); setModalVisible(false); }} key={index} style={{ padding: 5, borderBottomColor: "gray", borderBottomWidth: 0.2 }}><Text style={{ fontSize: 17, fontFamily: "Inter-Medium", color: "gray" }}>{item}</Text></TouchableOpacity>
                                ))

                            }

                        </ScrollView>

                    </View>

                </View>
            </Modal>


            <Modal animationType="fade" transparent={true} visible={maxAgemodalVisible} onRequestClose={() => setMaxAgeModalVisible(false)}>
                <View style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1, justifyContent: "center", alignItems: "center" }}>
                    <View style={{ alignItems: "flex-end", width: "80%", paddingBottom: 10 }}>
                        <TouchableOpacity onPress={() => setMaxAgeModalVisible(false)}>
                            <Text style={{ fontSize: 22, color: "white", fontFamily: "Inter-Bold" }}>X</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={{ width: "90%", backgroundColor: "white", padding: 10, borderRadius: 5, maxHeight: 300 }}>
                        <View style={{ borderBottomColor: "black", borderBottomWidth: 0.2, paddingBottom: 5 }}><Text style={{ fontSize: 19, fontFamily: "Inter-Bold", color: "black" }}>Select Maximun Age</Text></View>
                        <ScrollView>
                            {
                                maxAgeList.map((item, index) => (
                                    <TouchableOpacity onPress={() => { setMaxAge(item); setMaxAgeModalVisible(false); }} key={index} style={{ padding: 5, borderBottomColor: "gray", borderBottomWidth: 0.2 }}><Text style={{ fontSize: 17, fontFamily: "Inter-Medium", color: "gray" }}>{item}</Text></TouchableOpacity>
                                ))

                            }

                        </ScrollView>

                    </View>

                </View>
            </Modal>

            <View>
                <CustomBottomTabNavigator />
            </View>
        </View>
    )
}

export default Filter_List