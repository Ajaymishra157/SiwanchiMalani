import { View, Text, ScrollView, TextInput, TouchableOpacity, Modal, StyleSheet, FlatList, Alert, Image, KeyboardAvoidingView } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header2 from '../../Common/Header2'
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';

const Registration = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const id = route.params.id;
    const [firstname, setfirstname] = useState(null);
    const [secondName, setsecondName] = useState(null);

    const [surname, setsurname] = useState(null);
    const [surnameList, setSurnameList] = useState([]);
    const [originalsurnamelist, setOriginalsurnamelist] = useState([]);
    const [surnameModal, setSurnameModal] = useState(false);

    const downimg = require("../../../assets/downarrow.png");
    const closelogo = require("../../../assets/close.png");

    const [cityModal, setCityModal] = useState(null);
    const [city, setcity] = useState("Please select...")
    const cityList = [{ "City": "Surat" }, { "City": "Baroda" }, { "City": "Ahmedabad" }, { "City": "Kach" }, { "City": "Gandhinagar" }, { "City": "Hyderabad" }, { "City": "Mumbai" }, { "City": "Pune" }, { "City": "Chennai" }, { "City": "Bengaluru" }, { "City": "Kochi" }, { "City": "Kolkata" }, { "City": "Agra" }, { "City": "Ayodhya" }, { "City": "Varanashi" }, { "City": "Kullu" }, { "City": "Muri" }, { "City": "Ranchi" }, { "City": "Jalandhar" }, { "City": "Amritsar" }, { "City": "Patna" }, { "City": "Bhagalpur" }]

    const [nativeCityModal, setNativeCityModal] = useState(false);
    const [Nativecity, setNativecity] = useState("Please select...")
    const nativeCityList = [{ "City": "Surat" }, { "City": "Baroda" }, { "City": "Ahmedabad" }, { "City": "Kach" }, { "City": "Gandhinagar" }, { "City": "Kullu" }, { "City": "Muri" }, { "City": "Ranchi" }, { "City": "Jalandhar" }, { "City": "Amritsar" }, { "City": "Patna" }, { "City": "Bhagalpur" }]

    const [img, setimg] = useState(null);


    const colorHead = "black";
    const colorVal = "black";

    const [userId, setUserID] = useState(null);


    useFocusEffect(
        React.useCallback(() => {
            const fetchid = async () => {
                const storedUserId = await AsyncStorage.getItem('userId');
                setUserID(storedUserId);
            };
            fetchid();
            if (userId) {
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'MyApp' }],
                });
            }
        }, [userId])
    );


    const goTonextform = async () => {
        const response = await fetch(API_ENDPOINTS.FIRST_HALF_REGISTRATION, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                member_id: id,
                member_name: firstname,
                member_middel_name: secondName,
                member_last_name: surname,
                member_city_name: city,
                member_native_place: Nativecity,
            }),
        });
        const result = await response.json();
        if (result.code == "200") {
            await AsyncStorage.setItem("isUserLoggedIN", "Yes");
            await AsyncStorage.setItem("userId", id);
            navigation.navigate("Registration2", { id });
        }
    }

    const [searchtext, setsearchText] = useState(null);
    const [datatoShow, setDataToShow] = useState([]);

    useEffect(() => {
        if (!searchtext) {
            setDataToShow(cityList)
        }
        else {
            const filteredCities = cityList.filter(city =>
                city.City.toLowerCase().includes(searchtext.toLowerCase())
            );
            setDataToShow(filteredCities)

        }

    }, [searchtext])

    const [nativeSearch, setNativeSearch] = useState(null);
    const [nativedatatoShow, setnativeDataToShow] = useState([]);


    useEffect(() => {
        if (!nativeSearch) {
            setnativeDataToShow(nativeCityList)
        }
        else {
            const filteredCities = nativeCityList.filter(city =>
                city.City.toLowerCase().includes(nativeSearch.toLowerCase())
            );
            setnativeDataToShow(filteredCities)

        }

    }, [nativeSearch])
    useEffect(() => {
        if (searchtext) {
            setSurnameList(originalsurnamelist.filter(item => item.surname.toLowerCase().includes(searchtext.toLowerCase())));
        } else {
            setSurnameList(originalsurnamelist);
        }
    }, [searchtext, originalsurnamelist]);

    const [firstnameerror, setFirstNameError] = useState(false);
    const [middleNameError, setMiddleNameError] = useState(false)
    const [lastNameError, setLastNameError] = useState(false);
    const [cityerror, setCityError] = useState(false);
    const [nativecityError, setNativeCityError] = useState(false);

    const validator = () => {
        if (!(firstname && secondName && surname && city != "Please select..." && Nativecity != "Please select...")) {
            if (!firstname) {
                setFirstNameError(true)
            }
            else {
                setFirstNameError(false)
            }

            if (!secondName) {
                setMiddleNameError(true)
            }
            else {
                setMiddleNameError(false)
            }

            if (!surname) {
                setLastNameError(true)
            }
            else {
                setLastNameError(false)
            }

            if (city == "Please select...") {
                setCityError(true)
            }
            else {
                setCityError(false)
            }

            if (Nativecity == "Please select...") {
                setNativeCityError(true)
            }
            else {
                setNativeCityError(false)
            }
        }
        else {
            goTonextform();
        }
    }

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

    useEffect(() => {
        fetchSurnameList();
    }, []);

    return (
        <KeyboardAvoidingView style={{ flex: 1 }}>

            <View style={{ flex: 1 }}>
                <Header2 />
                <ScrollView keyboardShouldPersistTaps="handled">
                    <View style={{ gap: 10, padding: 15, backgroundColor: "white", width: "95%", alignSelf: "center", marginTop: 10, borderRadius: 5 }}>

                        <View>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Full Name</Text>
                            <View style={{ marginTop: 10, borderWidth: 1, borderRadius: 5, borderColor: "gray" }}>

                                <TouchableOpacity onPress={() => setSurnameModal(true)} style={{ borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderBottomColor: "gray", borderBottomWidth: 1, padding: 5, paddingVertical: 10, alignItems: "center", paddingRight: 20 }}>
                                    <Text style={{ color: colorVal, fontSize: 17, fontFamily: "Inter-Regular" }}>{surname ? surname : "Select surname(gotra)"}</Text>
                                    <Image source={require("../../../assets/downarrow.png")} style={{ height: 20, width: 20 }} />
                                </TouchableOpacity>

                                <TextInput placeholderTextColor={"gray"} placeholder='First Name' onChangeText={(fn) => setfirstname(fn)} style={{ borderBottomColor: "gray", borderBottomWidth: 1, fontSize: 17, color: colorVal, fontFamily: "Inter-Regular" }} />
                                <TextInput placeholderTextColor={"gray"} placeholder='Father/Husband Name' onChangeText={(sn) => setsecondName(sn)} style={{ fontSize: 17, color: colorVal, fontFamily: "Inter-Regular" }} />
                            </View>
                            {
                                firstnameerror ? <Text style={{ color: "red", fontSize: 12, fontFamily: "Inter-Regular" }}>Please enter first name</Text> : middleNameError ? <Text style={{ color: "red", fontSize: 12, fontFamily: "Inter-Regular" }}>Please enter father/husband name</Text> : lastNameError ? <Text style={{ color: "red", fontSize: 12, fontFamily: "Inter-Regular" }}>Please enter surname (gotra)</Text> : <></>
                            }
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>City</Text>
                            <TouchableOpacity onPress={() => setCityModal(true)} style={{ borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 5 }}>
                                <Text style={{ color: 'gray', fontSize: 18, fontFamily: "Inter-SemiBold" }}>{city}</Text>
                                <Image source={downimg} style={{ height: 20, width: 20 }} />
                            </TouchableOpacity>
                            {
                                cityerror ? <Text style={{ color: "red", fontSize: 12, fontFamily: "Inter-Regular" }}> Please select city </Text> : <></>
                            }
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Native City</Text>
                            <TouchableOpacity onPress={() => setNativeCityModal(!nativeCityModal)} style={{ borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 5 }}>
                                <Text style={{ color: 'gray', fontSize: 18, fontFamily: "Inter-SemiBold" }}>{Nativecity}</Text>
                                <Image source={downimg} style={{ height: 20, width: 20 }} />
                            </TouchableOpacity>
                            {
                                nativecityError ? <Text style={{ color: "red", fontSize: 12, fontFamily: "Inter-Regular" }}> Please select native city </Text> : <></>
                            }
                        </View>

                        <View style={{ alignItems: "center", marginTop: 10 }}>
                            <TouchableOpacity onPress={validator} style={{ paddingHorizontal: 20, paddingVertical: 8, backgroundColor: "#e35b13", borderRadius: 5 }}>
                                <Text style={{ color: "white", fontSize: 18, fontFamily: "Inter-Bold" }}>Save and Next</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <Modal
                        animationType="slide"
                        transparent={true}
                        visible={cityModal}
                        onRequestClose={() => { setCityModal(!cityModal) }}>
                        <View style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1 }}>
                            <TouchableOpacity activeOpacity={1} style={{ flex: 1, justifyContent: "flex-end", alignItems: "center", backgroundColor: "rgba(0,0,0,0.7)" }}>
                                <View style={{ alignItems: "flex-end", width: "90%", marginBottom: 10 }}>
                                    <TouchableOpacity onPress={() => setCityModal(false)} >
                                        <Image source={closelogo} style={{ height: 30, width: 30 }} />
                                    </TouchableOpacity>
                                </View>

                                <View style={{ borderColor: "gray", borderWidth: 1, height: 350, width: "90%", backgroundColor: "white", paddingVertical: 10, borderRadius: 5 }}>

                                    <View style={{ width: "90%", alignSelf: "center", marginBottom: 10 }}>
                                        <TextInput onChangeText={(txt) => setsearchText(txt)} placeholder='Search City' placeholderTextColor={"white"} style={{ fontSize: 18, color: "white", borderRadius: 20, borderColor: "white", borderWidth: 1, marginTop: 10, backgroundColor: "#e35b13", fontFamily: "Inter-Bold", paddingLeft: 20 }} />
                                    </View>

                                    <FlatList
                                        data={datatoShow}
                                        renderItem={({ item, index }) => (
                                            <TouchableOpacity style={{ paddingLeft: 20, width: "100%", alignSelf: "center", height: 50, borderBottomWidth: 1, justifyContent: "center", backgroundColor: city == item.City ? "#e35b13" : "white", borderBlockColor: "#DBDDE0" }} onPress={() => { setcity(item.City); setCityModal(!cityModal); setsearchText(null) }}>
                                                <View>
                                                    <Text style={{ color: city == item.City ? "white" : "black", fontSize: 18, paddingLeft: 10, fontFamily: "Inter-Regular" }}>{item.City}</Text>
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
                                        <Image source={closelogo} style={{ height: 30, width: 30 }} />
                                    </TouchableOpacity>
                                </View>

                                <View style={{ borderColor: "gray", borderWidth: 1, height: 350, width: "90%", backgroundColor: "white", paddingVertical: 10, borderRadius: 5 }}>

                                    <View style={{ width: "90%", alignSelf: "center", marginBottom: 10 }}>
                                        <TextInput onChangeText={(txt) => setNativeSearch(txt)} placeholder='Search City' placeholderTextColor={"white"} style={{ fontSize: 18, color: "white", borderRadius: 20, borderColor: "white", borderWidth: 1, marginTop: 10, backgroundColor: "#e35b13", fontFamily: "Inter-Bold", paddingLeft: 20 }} />
                                    </View>

                                    <FlatList
                                        data={nativedatatoShow}
                                        renderItem={({ item, index }) => (
                                            <TouchableOpacity style={{ paddingLeft: 20, width: "100%", alignSelf: "center", height: 50, borderBottomWidth: 1, justifyContent: "center", backgroundColor: Nativecity == item.City ? "#e35b13" : "white", borderBlockColor: "#DBDDE0" }} onPress={() => { setNativecity(item.City); setNativeCityModal(!nativeCityModal); setNativeSearch(null) }}>
                                                <View>
                                                    <Text style={{ color: Nativecity == item.City ? "white" : "black", fontSize: 18, paddingLeft: 10, fontFamily: "Inter-Regular" }}>{item.City}</Text>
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

                </ScrollView>
            </View>
        </KeyboardAvoidingView >
    )
}

const style = StyleSheet.create({
    "outer": {
        width: "90%",
        height: 50,
        backgroundColor: "white",
        alignSelf: "center",
        borderRadius: 5,
        justifyContent: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        marginTop: 5,
    },
    "optionvalue": {
        marginTop: 5,
        height: 350,
        backgroundColor: "white",
        borderRadius: 5,
        width: "100%",
        paddingVertical: 20
    },
    "listVal": {
        width: "90%",
        alignSelf: "center",
        marginTop: 5,
        height: 50,
        borderBottomWidth: 1,
        justifyContent: "center",
    },
});

export default Registration