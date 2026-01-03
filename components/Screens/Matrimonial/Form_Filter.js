import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Modal, FlatList, Image } from 'react-native';
import React, { useEffect, useState } from 'react';
import HeaderwithBack from '../../Common/HeaderwithBack';
import { useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';

const Form_Filter = () => {
    var ageList = Array.from({ length: 100 }, (_, index) => index + 1);
    const [minAge, setMinAge] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [maxAgemodalVisible, setMaxAgeModalVisible] = useState(false);
    const [maxAge, setMaxAge] = useState(null);
    const [cityModal, setCityModal] = useState(false);
    const [city, setcity] = useState("Please select...");
    const [nativeCityModal, setNativeCityModal] = useState(false);
    const [Nativecity, setNativecity] = useState("Please select...");

    const [surnameModal, setSurnameModal] = useState(false);
    const [surname, setsurname] = useState("Please select...");
    const [surnameList, setSurnameList] = useState([]);
    const [surnameerror, setsurnameerror] = useState(false);
    const [originalsurnamelist, setOriginalsurnamelist] = useState([]);

    const [searchText, setsearchText] = useState(null);
    const [nativeSearch, setNativeSearch] = useState(null);
    const [datatoShow, setDatatoShow] = useState([]);
    const [nativedatatoShow, setNativeDatatoShow] = useState([]);
    const [member_id, setuserId] = useState(null);
    const navigation = useNavigation();
    const route = useRoute();
    const gender = route.params.gender;
    const [minerror, setminerror] = useState(false);
    const [maxerror, setmaxerror] = useState(false);
    const [cityerror, setCityError] = useState(false);
    const [nativecityError, setNativeCityError] = useState(false);
    const [originalCityData, setOriginalCityData] = useState([]);
    const [originalNativeCityData, setOriginalNativeCityData] = useState([]);

    const colorHead = "black";
    const colorVal = "black";

    const validate = () => {
        if (!(surname && minAge && maxAge && city && Nativecity)) {
            if (!surname) {
                setsurnameerror(true);
            } else {
                setsurnameerror(false);
            }
            if (!minAge) {
                setminerror(true);
            } else {
                setminerror(false);
            }
            if (!maxAge) {
                setmaxerror(true);
            } else {
                setmaxerror(false);
            }
            if (!city) {
                setCityError(true);
            } else {
                setCityError(false);
            }
            if (!Nativecity) {
                setNativeCityError(true);
            } else {
                setNativeCityError(false);
            }
        } else {
            insertmatrimonialfilter();
        }
    };

    const insertmatrimonialfilter = async () => {
        const response = await fetch(API_ENDPOINTS.INSERT_FILTER, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ "member_id": member_id, "prefered_gender": gender, "surname": surname, "min_age": minAge, "mex_age": maxAge, "native_city": Nativecity, "current_city": city }),
        });
        const result = await response.json();
        if (result.code == "200") {
            const detailsId = result.payload[0].details_id;
            await AsyncStorage.setItem('details_id', detailsId);
            navigation.reset({
                index: 0,
                routes: [{ name: 'Filter_List', params: { details_id: detailsId } }],
            });
        } else {
            console.log("code 400");
        }
    };

    const fetchSurnameList = async () => {
        const response = await fetch(API_ENDPOINTS.SURNAME_LIST, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({}),
        });
        const result = await response.json();
        if (result.code == "200") {
            setOriginalsurnamelist(result.payload)
            setSurnameList(result.payload); // Update to match actual response structure
        } else {
            console.log("code 400");
        }
    };

    const fetchcitylist = async () => {
        const response = await fetch(API_ENDPOINTS.CITY_LIST, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({}),
        });
        const result = await response.json();
        if (result.code == "200") {
            setOriginalCityData(result.payload);
            setDatatoShow(result.payload); // Update to match actual response structure
        } else {
            console.log("code 400");
        }
    };

    const fetchnativecitylist = async () => {
        const response = await fetch(API_ENDPOINTS.NATIVE_CITY_LIST, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({}),
        });
        const result = await response.json();
        if (result.code == "200") {
            setOriginalNativeCityData(result.payload);
            setNativeDatatoShow(result.payload); // Update to match actual response structure
        } else {
            console.log("code 400");
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            const storedUserId = await AsyncStorage.getItem('userId');
            setuserId(storedUserId);
        };
        fetchData();
        fetchSurnameList();
        fetchcitylist();
        fetchnativecitylist();
    }, []);

    const [maxAgeList, setMaxAgeList] = useState([]);

    useEffect(() => {
        if (minAge !== null) {
            const updatedMaxAgeList = [];
            for (let i = minAge + 1; i <= 100; i++) {
                updatedMaxAgeList.push(i);
            }
            setMaxAgeList(updatedMaxAgeList);
        }
    }, [minAge]);

    useEffect(() => {
        if (searchText) {
            setDatatoShow(originalCityData.filter(item => item.manage_city_city.toLowerCase().includes(searchText.toLowerCase())));
        } else {
            setDatatoShow(originalCityData);
        }
    }, [searchText, originalCityData]);

    useEffect(() => {
        if (nativeSearch) {
            setNativeDatatoShow(originalNativeCityData.filter(item => item.manage_native_name.toLowerCase().includes(nativeSearch.toLowerCase())));
        } else {
            setNativeDatatoShow(originalNativeCityData);
        }
    }, [nativeSearch, originalNativeCityData]);

    useEffect(() => {
        if (searchText) {
            setSurnameList(originalsurnamelist.filter(item => item.surname.toLowerCase().includes(searchText.toLowerCase())));
        } else {
            setSurnameList(originalsurnamelist);
        }
    }, [searchText, originalsurnamelist]);


    return (
        <KeyboardAvoidingView behavior="padding">
            <View>
                <HeaderwithBack />
                <View style={{ alignItems: "center", marginVertical: 10 }}>
                    <Text style={{ color: "black", fontFamily: "Inter-Bold", fontSize: 22 }}>Detail</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 10, gap: 15, paddingBottom: 50 }}>
                <View style={{ gap: 15 }}>
                    <Text style={{ fontFamily: "Inter-Bold", fontSize: 16, color: (minerror || maxerror) ? "red" : "gray" }}>Age Range</Text>
                    <View style={{ flexDirection: "row", gap: 15 }}>
                        <TouchableOpacity onPress={() => setModalVisible(true)} style={{ borderWidth: 0.2, borderColor: minerror ? "red" : "gray", fontSize: 16, fontFamily: "Inter-Regular", padding: 2, alignItems: "center", padding: 5, width: "50%" }}>
                            <Text style={{ color: minerror ? "red" : "black", fontFamily: "Inter-Regular" }}>{minAge ? minAge : "Select Min Age"}</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => setMaxAgeModalVisible(true)} style={{ borderWidth: 0.2, borderColor: maxerror ? "red" : "gray", fontSize: 16, fontFamily: "Inter-Regular", padding: 2, alignItems: "center", padding: 5, width: "50%" }}>
                            <Text style={{ color: maxerror ? "red" : "black", fontFamily: "Inter-Regular" }}>{maxAge ? maxAge : "Select Max Age"}</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View>
                    <Text style={{ fontFamily: "Inter-Bold", fontSize: 16, color: surnameerror ? 'red' : 'black' }}>Surname</Text>
                    <TouchableOpacity onPress={() => setSurnameModal(true)} style={{ borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", padding: 5, alignItems: "center", paddingRight: 20 }}>
                        <Text style={{ color: 'gray', fontSize: 18, fontFamily: "Inter-SemiBold" }}>{surname}</Text>
                        <Image source={require("../../../assets/downarrow.png")} style={{ height: 20, width: 20 }} />
                    </TouchableOpacity>
                    {
                        surnameerror ? <Text style={{ color: "red", fontSize: 12, fontFamily: "Inter-Regular" }}> Please select surname </Text> : null
                    }
                </View>

                <View style={{ marginTop: 10 }}>
                    <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Current City</Text>
                    <TouchableOpacity onPress={() => setCityModal(true)} style={{ borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", padding: 5, alignItems: "center", paddingRight: 20 }}>
                        <Text style={{ color: 'gray', fontSize: 18, fontFamily: "Inter-SemiBold" }}>{city}</Text>
                        <Image source={require("../../../assets/downarrow.png")} style={{ height: 20, width: 20 }} />
                    </TouchableOpacity>
                    {
                        cityerror ? <Text style={{ color: "red", fontSize: 12, fontFamily: "Inter-Regular" }}> Please select city </Text> : null
                    }
                </View>

                <View style={{ marginTop: 10 }}>
                    <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Native City</Text>
                    <TouchableOpacity onPress={() => setNativeCityModal(true)} style={{ borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 5 }}>
                        <Text style={{ color: 'gray', fontSize: 18, fontFamily: "Inter-SemiBold" }}>{Nativecity}</Text>
                        <Image source={require("../../../assets/downarrow.png")} style={{ height: 20, width: 20 }} />
                    </TouchableOpacity>
                    {
                        nativecityError ? <Text style={{ color: "red", fontSize: 12, fontFamily: "Inter-Regular" }}> Please select native city </Text> : null
                    }
                </View>

                <View style={{ width: "100%", alignItems: "center" }}>
                    <TouchableOpacity style={{ backgroundColor: "#1485FD", width: "100%", paddingVertical: 10, alignItems: "center" }} onPress={validate}>
                        <Text style={{ color: "white", fontSize: 18, fontFamily: "Inter-SemiBold" }}>NEXT</Text>
                    </TouchableOpacity>
                </View>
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
                        <View style={{ borderBottomColor: "black", borderBottomWidth: 0.2, paddingBottom: 5 }}><Text style={{ fontSize: 19, fontFamily: "Inter-Bold", color: "black" }}>Select Maximum Age</Text></View>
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

            <Modal
                animationType="slide"
                transparent={true}
                visible={cityModal}
                onRequestClose={() => { setCityModal(!cityModal) }}>
                <View style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1 }}>
                    <TouchableOpacity activeOpacity={1} style={{ flex: 1, justifyContent: "flex-end", alignItems: "center", backgroundColor: "rgba(0,0,0,0.7)" }}>
                        <View style={{ alignItems: "flex-end", width: "90%", marginBottom: 10 }}>
                            <TouchableOpacity onPress={() => setCityModal(false)} >
                                <Image source={require("../../../assets/close.png")} style={{ height: 30, width: 30 }} />
                            </TouchableOpacity>
                        </View>

                        <View style={{ borderColor: "gray", borderWidth: 1, height: 350, width: "90%", backgroundColor: "white", paddingVertical: 10, borderRadius: 5 }}>
                            <View style={{ width: "90%", alignSelf: "center", marginBottom: 10 }}>
                                <TextInput onChangeText={(txt) => setsearchText(txt)} placeholder='Search City' placeholderTextColor={"white"} style={{ fontSize: 18, color: "white", borderRadius: 20, borderColor: "white", borderWidth: 1, marginTop: 10, backgroundColor: "#e35b13", fontFamily: "Inter-Bold", paddingLeft: 20 }} />
                            </View>

                            <FlatList
                                data={datatoShow}
                                renderItem={({ item }) => (
                                    <TouchableOpacity style={{ paddingLeft: 20, width: "100%", alignSelf: "center", height: 50, borderBottomWidth: 1, justifyContent: "center", backgroundColor: city === item.manage_city_city ? "#e35b13" : "white", borderBlockColor: "#DBDDE0" }} onPress={() => { setcity(item.manage_city_city); setCityModal(!cityModal); setsearchText(null); }}>
                                        <View>
                                            <Text style={{ color: city === item.manage_city_city ? "white" : "black", fontSize: 18, paddingLeft: 10, fontFamily: "Inter-Regular" }}>
                                                {item.manage_city_city}  {/* Ensure item.City is a string */}
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>
                    </TouchableOpacity>
                </View>
            </Modal>

            <Modal
                animationType="slide"
                transparent={true}
                visible={nativeCityModal}
                onRequestClose={() => { setNativeCityModal(!nativeCityModal) }}>
                <View style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1 }}>
                    <TouchableOpacity activeOpacity={1} style={{ flex: 1, justifyContent: "flex-end", alignItems: "center", backgroundColor: "rgba(0,0,0,0.7)" }}>
                        <View style={{ alignItems: "flex-end", width: "90%", marginBottom: 10 }}>
                            <TouchableOpacity onPress={() => setNativeCityModal(false)} >
                                <Image source={require("../../../assets/close.png")} style={{ height: 30, width: 30 }} />
                            </TouchableOpacity>
                        </View>

                        <View style={{ borderColor: "gray", borderWidth: 1, height: 350, width: "90%", backgroundColor: "white", paddingVertical: 10, borderRadius: 5 }}>
                            <View style={{ width: "90%", alignSelf: "center", marginBottom: 10 }}>
                                <TextInput onChangeText={(txt) => setNativeSearch(txt)} placeholder='Search Native City' placeholderTextColor={"white"} style={{ fontSize: 18, color: "white", borderRadius: 20, borderColor: "white", borderWidth: 1, marginTop: 10, backgroundColor: "#e35b13", fontFamily: "Inter-Bold", paddingLeft: 20 }} />
                            </View>

                            <FlatList
                                data={nativedatatoShow}
                                renderItem={({ item }) => (
                                    <TouchableOpacity style={{ paddingLeft: 20, width: "100%", alignSelf: "center", height: 50, borderBottomWidth: 1, justifyContent: "center", backgroundColor: Nativecity === item.manage_native_name ? "#e35b13" : "white", borderBlockColor: "#DBDDE0" }} onPress={() => { setNativecity(item.manage_native_name); setNativeCityModal(false); }}>
                                        <View>
                                            <Text style={{ color: Nativecity === item.manage_native_name ? "white" : "black", fontSize: 18, paddingLeft: 10, fontFamily: "Inter-Regular" }}>
                                                {item.manage_native_name}  {/* Ensure item.manage_native_name is a string */}
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>
                    </TouchableOpacity>
                </View>
            </Modal>

            <Modal
                animationType="slide"
                transparent={true}
                visible={surnameModal}
                onRequestClose={() => { setSurnameModal(!surnameModal) }}>
                <View style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1 }}>
                    <TouchableOpacity activeOpacity={1} style={{ flex: 1, justifyContent: "flex-end", alignItems: "center", backgroundColor: "rgba(0,0,0,0.7)" }}>
                        <View style={{ alignItems: "flex-end", width: "90%", marginBottom: 10 }}>
                            <TouchableOpacity onPress={() => setSurnameModal(false)} >
                                <Image source={require("../../../assets/close.png")} style={{ height: 30, width: 30 }} />
                            </TouchableOpacity>
                        </View>

                        <View style={{ borderColor: "gray", borderWidth: 1, height: 350, width: "90%", backgroundColor: "white", paddingVertical: 10, borderRadius: 5 }}>
                            <View style={{ width: "90%", alignSelf: "center", marginBottom: 10 }}>
                                <TextInput onChangeText={(txt) => setsearchText(txt)} placeholder='Search Surname' placeholderTextColor={"white"} style={{ fontSize: 18, color: "white", borderRadius: 20, borderColor: "white", borderWidth: 1, marginTop: 10, backgroundColor: "#e35b13", fontFamily: "Inter-Bold", paddingLeft: 20 }} />
                            </View>

                            <FlatList
                                data={surnameList}
                                renderItem={({ item }) => (
                                    <TouchableOpacity
                                        style={{ paddingLeft: 20, width: "100%", alignSelf: "center", height: 50, borderBottomWidth: 1, justifyContent: "center", backgroundColor: surname === item.surname ? "#e35b13" : "white", borderBlockColor: "#DBDDE0" }}
                                        onPress={() => { setsurname(item.surname); setSurnameModal(false); }}>
                                        <View>
                                            <Text style={{ color: surname === item.surname ? "white" : "black", fontSize: 18, paddingLeft: 10, fontFamily: "Inter-Regular" }}>
                                                {item.surname}
                                            </Text>
                                        </View>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>
                    </TouchableOpacity>
                </View>
            </Modal>

        </KeyboardAvoidingView>
    );
};

export default Form_Filter;
