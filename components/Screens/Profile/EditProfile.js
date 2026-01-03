import { View, Text, ScrollView, TextInput, TouchableOpacity, Modal, StyleSheet, FlatList, ActivityIndicator, Image, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header2 from '../../Common/Header2'
import { useNavigation, useRoute } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker'
import { format, parseISO } from 'date-fns';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';
import Entypo from 'react-native-vector-icons/Entypo'
import Icon from 'react-native-vector-icons/Feather';
import HeaderwithBack from '../../Common/HeaderwithBack';

const EditProfile = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const calender = require("../../../assets/calendar.png");
    const downimg = require("../../../assets/downarrow.png");

    // Route params
    const routeFirstName = route.params.firstName;
    const routeMiddleName = route.params.middleName;
    const routeLastName = route.params.lastName;
    const routeCityName = route.params.cityName;
    const routeNativeCityName = route.params.nativeCity;
    const userId = route.params.userId;
    const routebirthplace = route.params.birthplace;
    const routeGender = route.params.gender;
    const routeBloodDoner = route.params.bloodDoner;
    const routeQualification = route.params.qualification;
    const routeProfession = route.params.profession;
    const routeMaritalStatus = route.params.maritalStatus;
    const routeBloodGroup = route.params.bloodGroup;
    const routeDob = route.params.dob;
    const routeMarriageDate = route.params.marriageDate;
    const routeMobile1 = route.params.mobile1;
    const routeMobile2 = route.params.mobile2;
    const routeEmail = route.params.emailid;
    const routeOfficeAddress = route.params.officeAddress;
    const routeofficelandmark = route.params.officelandmark;
    const routeResidenceAddress = route.params.residenceAddress;
    const routeNativeAddress = route.params.NativeAddress;
    const routeStateName = route.params.state;
    const routePanth = route.params.panth;
    const routeGuru = route.params.guru;
    const routeWebsite = route.params.website;
    const routeyoutubelink = route.params.youtubelink;
    const routeInstagramLink = route.params.instagramlink;
    const routeFacebookLink = route.params.facebooklink;
    const routeNanihal = route.params.nanihal;
    const routeresidenceLandmark = route.params.residenceLandmark;
    const status = route.params.status;

    // State declarations
    const [firstname, setfirstname] = useState(routeFirstName);
    const [secondName, setsecondName] = useState(routeMiddleName);
    const [surname, setsurname] = useState(routeLastName);
    const [surnameList, setSurnameList] = useState([]);
    const [originalsurnamelist, setOriginalsurnamelist] = useState([]);
    const [surnameModal, setSurnameModal] = useState(false);
    const [youtubelink, setYoutubelink] = useState(routeyoutubelink);
    const [instagramlink, setInstagramlink] = useState(routeInstagramLink);
    const [facebooklink, setFacebooklink] = useState(routeFacebookLink);
    const [loading, setLoading] = useState(false);
    const [cityModal, setCityModal] = useState(false);
    const [city, setcity] = useState(routeCityName);
    const [nativeCityModal, setNativeCityModal] = useState(false);
    const [Nativecity, setNativecity] = useState(routeNativeCityName);
    const [guruModal, setGuruModal] = useState(false);
    const [gurus, setGurus] = useState([]);
    const [guruSearchText, setGuruSearchText] = useState('');
    const [panthModal, setPanthModal] = useState(false);
    const [panths, setPanths] = useState([]);
    const [panthSearchText, setPanthSearchText] = useState('');
    const [maritalstatusModal, setmaritalStatusModal] = useState(false);
    const [maritalStatus, setMaritalStatus] = useState(routeMaritalStatus);
    const [bloodGroupModal, setBloodGroupModal] = useState(false);
    const [bloodGroup, setBloodGroup] = useState(routeBloodGroup);
    const [myDateMarraige, setmyDateMarraige] = useState(routeMarriageDate ? new Date(routeMarriageDate) : null);
    const [openMarriageDate, setOpenMarriageDate] = useState(false);
    // With this proper date parsing:
    const [myBirthDate, setMyBirthDate] = useState(() => {
        if (!routeDob) return null;

        try {
            // Try parsing as ISO string first
            const date = new Date(routeDob);

            // Check if date is valid
            if (isNaN(date.getTime())) {
                console.log("Invalid date from routeDob:", routeDob);
                return null;
            }

            console.log("Parsed birth date:", date);
            return date;
        } catch (error) {
            console.log("Date parsing error:", error);
            return null;
        }
    });

    const [birthTime, setBirthTime] = useState(() => {
        if (!routeDob) return null;

        try {
            const date = new Date(routeDob);
            if (isNaN(date.getTime())) return null;
            return date;
        } catch (error) {
            return null;
        }
    });
    const [birthDateModal, setBirthDateModal] = useState(false);
    const [birthTimeModal, setBirthTimeModal] = useState(false);

    const [birthplace, setBirthplace] = useState(routebirthplace);
    const [nanihal, setNanihal] = useState(routeNanihal);
    const [qualification, setQualification] = useState(routeQualification);
    const [profession, setProfession] = useState(routeProfession);
    const [stateModal, setStateModal] = useState(false);
    const [state, setState] = useState(routeStateName);
    const [mobile2, setmobile2] = useState(routeMobile1);
    const [mobile3, setmobile3] = useState(routeMobile2);
    const [email, setemail] = useState(routeEmail);
    const [website, setWebsite] = useState(routeWebsite);
    const [officeAddress1, setOfficeAddress1] = useState(routeOfficeAddress);
    const [officelandmark, setOfficeLandmark] = useState(routeofficelandmark);
    const [residencialAddress1, setResidencialAddress1] = useState(routeResidenceAddress);
    const [residenceLandmark, setResidenceLandmark] = useState(routeresidenceLandmark);
    const [NativeAddress1, setNativeAddress1] = useState(routeNativeAddress);
    const [guru, setGuru] = useState(routeGuru);
    const [panth, setPanth] = useState(routePanth);
    const [gender, setGender] = useState(routeGender);
    const [doner, setdoner] = useState(routeBloodDoner);

    // Add with other state declarations
    const [professionModal, setProfessionModal] = useState(false);
    const [professions, setProfessions] = useState([]);
    const [professionSearchText, setProfessionSearchText] = useState('');

    // Static lists
    // const cityList = [
    //     { "City": "Surat" }, { "City": "Baroda" }, { "City": "Ahmedabad" },
    //     { "City": "Kach" }, { "City": "Gandhinagar" }, { "City": "Hyderabad" },
    //     { "City": "Mumbai" }, { "City": "Pune" }, { "City": "Chennai" },
    //     { "City": "Bengaluru" }, { "City": "Kochi" }, { "City": "Kolkata" },
    //     { "City": "Agra" }, { "City": "Ayodhya" }, { "City": "Varanashi" },
    //     { "City": "Kullu" }, { "City": "Muri" }, { "City": "Ranchi" },
    //     { "City": "Jalandhar" }, { "City": "Amritsar" }, { "City": "Patna" },
    //     { "City": "Bhagalpur" }
    // ];

    const [cityList, setCityList] = useState([]);
    const [nativeCityList, setNativeCityList] = useState([]);

    // const nativeCityList = [
    //     { "City": "Surat" }, { "City": "Baroda" }, { "City": "Ahmedabad" },
    //     { "City": "Kach" }, { "City": "Gandhinagar" }, { "City": "Kullu" },
    //     { "City": "Muri" }, { "City": "Ranchi" }, { "City": "Jalandhar" },
    //     { "City": "Amritsar" }, { "City": "Patna" }, { "City": "Bhagalpur" }
    // ];

    const maritalStatusList = [{ "Status": "Married" }, { "Status": "Single" }];
    const bloodGroupList = [
        { "group": "A+" }, { "group": "A-" }, { "group": "B+" },
        { "group": "B-" }, { "group": "AB+" }, { "group": "AB-" },
        { "group": "O+" }, { "group": "O-" }
    ];
    const stateList = [{ "state": "Gujarat" }, { "state": "Rajasthan" }];

    // Filter states

    const [datatoShow, setDataToShow] = useState(cityList);



    const [statedatatoShow, setstateDataToShow] = useState(stateList);

    const [nativedatatoShow, setnativeDataToShow] = useState(nativeCityList);


    // With:
    const [citySearchText, setCitySearchText] = useState('');
    const [stateSearchText, setStateSearchText] = useState('');
    const [nativeCitySearchText, setNativeCitySearchText] = useState('');
    const [surnameSearchText, setSurnameSearchText] = useState('');

    // Error states
    const [firstnameerror, setFirstNameError] = useState(false);
    const [middleNameError, setMiddleNameError] = useState(false);
    const [lastNameError, setLastNameError] = useState(false);
    const [cityerror, setCityError] = useState(false);
    const [nativecityError, setNativeCityError] = useState(false);

    // Effects for filtering
    useEffect(() => {
        if (!citySearchText) {
            setDataToShow(cityList);
        } else {
            const filtered = cityList.filter(item =>
                item.city.toLowerCase().includes(citySearchText.toLowerCase())
            );
            setDataToShow(filtered);
        }
    }, [citySearchText, cityList]);


    useEffect(() => {
        if (!stateSearchText) {
            setstateDataToShow(stateList);
        } else {
            const filteredStates = stateList.filter(state =>
                state.state.toLowerCase().includes(stateSearchText.toLowerCase())
            );
            setstateDataToShow(filteredStates);
        }
    }, [stateSearchText]);

    useEffect(() => {
        if (!nativeCitySearchText) {
            setnativeDataToShow(nativeCityList);
        } else {
            const filtered = nativeCityList.filter(item =>
                item.city.toLowerCase().includes(nativeCitySearchText.toLowerCase())
            );
            setnativeDataToShow(filtered);
        }
    }, [nativeCitySearchText, nativeCityList]);


    useEffect(() => {
        if (surnameSearchText && originalsurnamelist.length > 0) {
            setSurnameList(originalsurnamelist.filter(item =>
                item.surname.toLowerCase().includes(surnameSearchText.toLowerCase())
            ));
        } else {
            setSurnameList(originalsurnamelist);
        }
    }, [surnameSearchText, originalsurnamelist]);

    // Validation function
    const validator = () => {
        let isValid = true;

        if (!firstname) {
            setFirstNameError(true);
            isValid = false;
        } else {
            setFirstNameError(false);
        }

        if (!secondName) {
            setMiddleNameError(true);
            isValid = false;
        } else {
            setMiddleNameError(false);
        }

        if (!surname) {
            setLastNameError(true);
            isValid = false;
        } else {
            setLastNameError(false);
        }

        if (!city || city === "Please select...") {
            setCityError(true);
            isValid = false;
        } else {
            setCityError(false);
        }

        if (!Nativecity || Nativecity === "Please select...") {
            setNativeCityError(true);
            isValid = false;
        } else {
            setNativeCityError(false);
        }

        if (isValid) {
            setLoading(true);
            UpdateUserDetail();
        }
    }

    // API call to update profile
    const UpdateUserDetail = async () => {
        console.log("🔥 update profile run hua dost");

        try {
            const today = new Date();

            // Birth date past ensure
            let birthDateToSend = myBirthDate;
            if (myBirthDate && myBirthDate > today) {
                birthDateToSend = new Date(today.getFullYear() - 30, today.getMonth(), today.getDate());
            }

            // Marriage date past ensure
            let marriageDateToSend = myDateMarraige;
            if (myDateMarraige && myDateMarraige > today) {
                marriageDateToSend = new Date(today.getFullYear() - 5, today.getMonth(), today.getDate());
            }

            const formattedBirthDate = birthDateToSend
                ? format(birthDateToSend, 'yyyy-MM-dd')
                : null;

            const formattedMarriageDate = marriageDateToSend
                ? format(marriageDateToSend, 'yyyy-MM-dd')
                : null;

            // ✅ Safe payload
            const payload = {
                member_id: Number(userId), // ensure number
                member_name: firstname.trim(),
                member_middel_name: secondName.trim(),
                member_last_name: surname.trim(),
                member_mobile_no2: mobile2.trim(),
                member_mobile_no3: mobile3 && mobile3.length === 10 ? mobile3.trim() : null,
                member_blood_group: bloodGroup,
                member_gender: gender,
                member_address: residencialAddress1.trim(),
                member_city_name: city.trim(),
                member_state_name: state.trim(),
                member_marital_status: maritalStatus,
                member_education: qualification.trim(),
                member_marrige_date: formattedMarriageDate,
                member_nanihal: nanihal.trim(),
                member_profession: profession.trim(),
                member_ofiice_address: officeAddress1.trim(),
                member_email_id: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim()) ? email.trim() : null,
                member_native_place: Nativecity.trim(),
                member_place_landmark: residenceLandmark.trim(),
                member_dob: formattedBirthDate,
                member_dob_time: birthTime ? format(birthTime, 'HH:mm:ss') : null,
                member_website: website.trim(),
                member_social_link: youtubelink?.trim() || website.trim(),
                member_panth: panth.replace(/'/g, ""), // remove apostrophe
                member_guru: guru.trim(),
                member_family_album: "" // optional empty
            };

            console.log("📤 Sending payload:", JSON.stringify(payload, null, 2));

            const response = await fetch(API_ENDPOINTS.UPDATE_USER_PROFILE, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            console.log("📡 Response status:", response.status);
            const rawResponse = await response.text();
            console.log("📩 Raw response:", rawResponse);

            if (!response.ok) throw new Error(`Server error: ${response.status}`);
            if (!rawResponse || rawResponse.trim() === '') throw new Error("Empty response from server");

            const result = JSON.parse(rawResponse);
            console.log("✅ Parsed result:", result);

            if (result.code == "200") {
                console.log("Update successful!");
                navigation.navigate("HomeProfle");
            } else {
                alert(`Update failed: ${result.message || "Unknown error"}`);
            }

        } catch (error) {
            console.error("❌ Update error details:", error);
            alert(`Error: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };


    const fetchcitylist = async () => {
        try {
            const response = await fetch(API_ENDPOINTS.CITY_LIST, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({}),
            });

            const result = await response.json();


            if (result.code == 200) {
                setCityList(result.payload);
                setNativeCityList(result.payload); // same list native ke liye
                setDataToShow(result.payload);
                setnativeDataToShow(result.payload);
            }
        } catch (error) {
            console.error("City list error:", error);
        }
    };

    // Add with other API fetch functions
    const fetchProfessionList = async () => {
        try {
            const response = await fetch(API_ENDPOINTS.PROFESSION_LIST_PROFILE, { // Check your API endpoint
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({}),
            });
            const result = await response.json();
            if (result.code == "200") {
                setProfessions(result.payload);
            }
        } catch (error) {
            console.error("Profession list error:", error);
        }
    };

    useEffect(() => {
        fetchcitylist();
    }, []);



    // Fetch lists from API
    const fetchgurulist = async () => {
        try {
            const response = await fetch(API_ENDPOINTS.GURU_LIST, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({}),
            });
            const result = await response.json();
            if (result.code == 200) {
                setGurus(result.payload);
            }
        } catch (error) {
            console.error("Guru list error:", error);
        }
    }

    const fetchpanthlist = async () => {
        try {
            const response = await fetch(API_ENDPOINTS.PANTH_LIST, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({}),
            });
            const result = await response.json();
            if (result.code == "200") {
                setPanths(result.payload);
            }
        } catch (error) {
            console.error("Panth list error:", error);
        }
    }

    const fetchSurnameList = async () => {
        try {
            const response = await fetch(API_ENDPOINTS.SURNAME_LIST_PROFILE, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({}),
            });
            const result = await response.json();
            if (result.code == "200") {
                setOriginalsurnamelist(result.payload);
                setSurnameList(result.Payload);
            }
        } catch (error) {
            console.error("Surname list error:", error);
        }
    };

    useEffect(() => {
        fetchgurulist();
        fetchpanthlist();
        fetchSurnameList();
        fetchProfessionList();
    }, []);

    // Date handlers
    const handleDateChange = (setter, setModal) => (event, date) => {
        if (event.type === 'dismissed') {
            setModal(false);
            return;
        }
        if (date) {
            setter(date);
        }
        setModal(false);
    };

    const handleBirthDateChange = (event, date) => {
        if (event.type === 'dismissed') {
            setBirthDateModal(false);
            return;
        }
        if (date) {
            setMyBirthDate(date);
        }
        setBirthDateModal(false);
    };

    const handleBirthTimeChange = (event, time) => {
        if (event.type === 'dismissed') {
            setBirthTimeModal(false);
            return;
        }
        if (time) {
            setBirthTime(time);
        }
        setBirthTimeModal(false);
    };

    // Format functions
    // Current format function check karo:
    const formatDate = (date) => {
        if (!date) return 'Please choose date';
        console.log("formatDate received:", date);
        console.log("date type:", typeof date);
        return format(date, 'dd-MM-yyyy');
    };

    const formatDateTime = (date) => {
        if (!date) return 'Please choose date and time';
        return format(date, 'dd-MM-yyyy hh:mm a');
    };

    // Common Modal Component - FIXED VERSION
    const CommonModal = ({
        visible,
        onClose,
        title,
        searchPlaceholder,
        searchValue,
        onSearchChange,
        data,
        renderItem,
        keyExtractor = (item, index) => index.toString()
    }) => (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <TouchableOpacity activeOpacity={1} style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" }} onPress={onClose}>
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'flex-end',
                        width: '100%',
                        paddingVertical: 5,
                    }}>
                    <TouchableOpacity
                        onPress={onClose}
                        style={{
                            marginRight: 10,
                            backgroundColor: 'white',
                            borderRadius: 50,
                        }}>
                        <Entypo name="cross" size={25} color="black" />
                    </TouchableOpacity>
                </View>
                <View style={{
                    backgroundColor: "white",
                    borderTopLeftRadius: 20,
                    borderTopRightRadius: 20,
                    maxHeight: "80%",
                    paddingBottom: 20
                }}
                    onStartShouldSetResponder={() => true}
                    onTouchEnd={e => e.stopPropagation()}>
                    <View style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: 20,
                        borderBottomWidth: 1,
                        borderBottomColor: "#e0e0e0"
                    }}>
                        <Text style={{ color: "black", fontSize: 18, fontFamily: "Inter-SemiBold" }}>{title}</Text>

                    </View>

                    {/* {searchPlaceholder && (
                        <View style={{ paddingHorizontal: 20, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: "#e0e0e0" }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#f5f5f5', borderRadius: 10, paddingHorizontal: 10 }}>
                                <Icon name="search" size={20} color="#666" style={{ marginRight: 8 }} />
                                <TextInput
                                    value={searchValue}
                                    onChangeText={onSearchChange}
                                    placeholder={searchPlaceholder}
                                    placeholderTextColor="#666"
                                    style={{ flex: 1, height: 40, fontSize: 16, color: '#333' }}
                                />
                            </View>
                        </View>
                    )} */}

                    <FlatList
                        data={data}
                        renderItem={renderItem}
                        keyExtractor={keyExtractor}
                        showsVerticalScrollIndicator={false}
                        style={{ maxHeight: 400 }}
                    />
                </View>
            </TouchableOpacity>
        </Modal>
    );

    // Render functions for modals
    const renderCityItem = ({ item }) => (
        <TouchableOpacity
            style={[
                { paddingVertical: 15, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
                city === item.city && { backgroundColor: "#fe6666" }
            ]}
            onPress={() => {
                setcity(item.city);
                setCityModal(false);
                setCitySearchText(''); // ✅ Correct setter
            }}
        >
            <Text style={[
                { color: "black", fontSize: 16, fontFamily: "Inter-Regular" },
                city === item.city && { color: "white" }
            ]}>
                {item.city}
            </Text>
        </TouchableOpacity>
    );


    const renderStateItem = ({ item }) => (
        <TouchableOpacity
            style={[
                { paddingVertical: 15, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
                state === item.state && { backgroundColor: "#fe6666" }
            ]}
            onPress={() => {
                setState(item.state);
                setStateModal(false);
                setStateSearchText(''); // ✅ Correct setter
            }}
        >
            <Text style={[
                { color: "black", fontSize: 16, fontFamily: "Inter-Regular" },
                state === item.state && { color: "white" }
            ]}>
                {item.state}
            </Text>
        </TouchableOpacity>
    );

    const renderNativeCityItem = ({ item }) => (
        <TouchableOpacity
            style={[
                { paddingVertical: 15, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
                Nativecity === item.city && { backgroundColor: "#fe6666" }
            ]}
            onPress={() => {
                setNativecity(item.city);
                setNativeCityModal(false);
                setNativeCitySearchText(''); // ✅ Correct setter
            }}
        >
            <Text style={[
                { color: "black", fontSize: 16, fontFamily: "Inter-Regular" },
                Nativecity === item.city && { color: "white" }
            ]}>
                {item.city}
            </Text>
        </TouchableOpacity>
    );


    const renderSurnameItem = ({ item }) => (
        <TouchableOpacity
            style={[
                { paddingVertical: 15, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
                surname === item.surname && { backgroundColor: "#fe6666" }
            ]}
            onPress={() => {
                setsurname(item.surname);
                setSurnameModal(false);
                setSurnameSearchText(''); // ✅ Correct setter
            }}
        >
            <Text style={[
                { color: "black", fontSize: 16, fontFamily: "Inter-Regular" },
                surname === item.surname && { color: "white" }
            ]}>
                {item.surname}
            </Text>
        </TouchableOpacity>
    );

    // Add with other render functions
    const renderProfessionItem = ({ item }) => (
        <TouchableOpacity
            style={[
                {
                    paddingVertical: 15,
                    paddingHorizontal: 20,
                    borderBottomWidth: 1,
                    borderBottomColor: "#f0f0f0"
                },
                profession === item.manage_members_type_name && {
                    backgroundColor: "#fe6666"
                }
            ]}
            onPress={() => {
                setProfession(item.manage_members_type_name);
                setProfessionModal(false);
                setProfessionSearchText('');
            }}
        >
            <Text
                style={[
                    {
                        color: "black",
                        fontSize: 16,
                        fontFamily: "Inter-Regular"
                    },
                    profession === item.manage_members_type_name && {
                        color: "white"
                    }
                ]}
            >
                {item.manage_members_type_name}
            </Text>
        </TouchableOpacity>
    );


    const renderMaritalStatusItem = ({ item }) => (
        <TouchableOpacity
            style={[
                { paddingVertical: 15, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
                maritalStatus === item.Status && { backgroundColor: "#fe6666" }
            ]}
            onPress={() => {
                setMaritalStatus(item.Status);
                setmaritalStatusModal(false);
            }}
        >
            <Text style={[
                { color: "black", fontSize: 16, fontFamily: "Inter-Regular" },
                maritalStatus === item.Status && { color: "white" }
            ]}>
                {item.Status}
            </Text>
        </TouchableOpacity>
    );

    const renderBloodGroupItem = ({ item }) => (
        <TouchableOpacity
            style={[
                { paddingVertical: 15, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
                bloodGroup === item.group && { backgroundColor: "#fe6666" }
            ]}
            onPress={() => {
                setBloodGroup(item.group);
                setBloodGroupModal(false);
            }}
        >
            <Text style={[
                { color: "black", fontSize: 16, fontFamily: "Inter-Regular" },
                bloodGroup === item.group && { color: "white" }
            ]}>
                {item.group}
            </Text>
        </TouchableOpacity>
    );

    const renderGuruItem = ({ item }) => (
        <TouchableOpacity
            style={[
                { paddingVertical: 15, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
                guru === item.guru_name && { backgroundColor: "#fe6666" }
            ]}
            onPress={() => {
                setGuru(item.guru_name);
                setGuruModal(false);
                setGuruSearchText('');
            }}
        >
            <Text style={[
                { color: "black", fontSize: 16, fontFamily: "Inter-Regular" },
                guru === item.guru_name && { color: "white" }
            ]}>
                {item.guru_name}
            </Text>
        </TouchableOpacity>
    );


    const renderPanthItem = ({ item }) => (
        <TouchableOpacity
            style={[
                { paddingVertical: 15, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: "#f0f0f0" },
                panth === item.panth_name && { backgroundColor: "#fe6666" } // match panth string
            ]}
            onPress={() => {
                setPanth(item.panth_name); // set correctly
                setPanthModal(false);
                setPanthSearchText('');
            }}
        >
            <Text style={[
                { color: "black", fontSize: 16, fontFamily: "Inter-Regular" },
                panth === item.panth_name && { color: "white" }
            ]}>
                {item.panth_name} {/* must match payload key */}
            </Text>
        </TouchableOpacity>
    );


    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: '#F5F5F5' }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <View style={{ flex: 1 }}>
                <HeaderwithBack />

                <ScrollView
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    style={{ flex: 1 }}
                    contentContainerStyle={{ paddingBottom: 80 }}
                >
                    {/* Main Container */}
                    <View style={{
                        marginTop: 10,
                        backgroundColor: "#fff",
                        marginHorizontal: 8,
                        borderRadius: 12,
                        padding: 16,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 1 },
                        shadowOpacity: 0.1,
                        shadowRadius: 3,
                        elevation: 2,
                    }}>

                        {/* Personal Profile Section Header */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 18,
                                color: "#4D3951",
                                fontFamily: 'Inter-Bold',
                                marginBottom: 4,
                                textAlign: 'center'
                            }}>Personal Profile</Text>
                        </View>

                        {/* Surname (Gotra) */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Surname (Gotra)</Text>
                            <TouchableOpacity
                                onPress={() => status !== "Approve" && setSurnameModal(true)}
                                disabled={status === "Approve"}
                                style={[{
                                    borderRadius: 8,
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    backgroundColor: "white",
                                    borderWidth: 1,
                                    borderColor: lastNameError ? 'red' : "#DDD",
                                    padding: 10,
                                    alignItems: "center"
                                }, status === "Approve" && { backgroundColor: "#f5f5f5", opacity: 0.7 }]}
                            >
                                <Text style={{
                                    color: surname ? "#333" : "#999",
                                    fontSize: 14,
                                    fontFamily: "Inter-Regular"
                                }}>
                                    {surname ? surname : "Select Surname"}
                                </Text>
                                <Image source={downimg} style={{ height: 16, width: 16 }} />
                            </TouchableOpacity>
                            {lastNameError && <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>Please select surname</Text>}
                        </View>

                        {/* First Name & Last Name Row */}
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
                            <View style={{ width: '48%' }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>First Name</Text>
                                <TextInput
                                    value={firstname}
                                    placeholder='First Name'
                                    editable={status !== "Approve"}
                                    placeholderTextColor="#999"
                                    onChangeText={setfirstname}
                                    style={[{
                                        borderWidth: 1,
                                        borderColor: firstnameerror ? 'red' : "#DDD",
                                        borderRadius: 8,
                                        padding: 10,
                                        fontSize: 14,
                                        color: "#333",
                                        fontFamily: "Inter-Regular",
                                        backgroundColor: "white"
                                    }, status === "Approve" && { backgroundColor: "#f5f5f5", opacity: 0.7 }]}
                                />
                                {firstnameerror && <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>Please enter first name</Text>}
                            </View>

                            <View style={{ width: '48%' }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>Last Name</Text>
                                <TextInput
                                    value={surname}
                                    placeholder='Last Name'
                                    editable={status !== "Approve"}
                                    placeholderTextColor="#999"
                                    onChangeText={setsurname}
                                    style={[{
                                        borderWidth: 1,
                                        borderColor: lastNameError ? 'red' : "#DDD",
                                        borderRadius: 8,
                                        padding: 10,
                                        fontSize: 14,
                                        color: "#333",
                                        fontFamily: "Inter-Regular",
                                        backgroundColor: "white"
                                    }, status === "Approve" && { backgroundColor: "#f5f5f5", opacity: 0.7 }]}
                                />
                                {lastNameError && <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>Please enter last name</Text>}
                            </View>
                        </View>

                        {/* City & Native City Row */}
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
                            <View style={{ width: '48%' }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>City</Text>
                                <TouchableOpacity
                                    onPress={() => setCityModal(true)}
                                    style={{
                                        borderRadius: 8,
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        backgroundColor: "white",
                                        borderWidth: 1,
                                        borderColor: cityerror ? 'red' : "#DDD",
                                        padding: 10,
                                        alignItems: "center"
                                    }}
                                >
                                    <Text style={{ color: city ? "#333" : "#999", fontSize: 14, fontFamily: "Inter-Regular" }}>
                                        {city || "Select..."}
                                    </Text>
                                    <Image source={downimg} style={{ height: 16, width: 16 }} />
                                </TouchableOpacity>
                                {cityerror && <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>Please select city</Text>}
                            </View>

                            <View style={{ width: '48%' }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>Native City</Text>
                                <TouchableOpacity
                                    onPress={() => setNativeCityModal(true)}
                                    style={{
                                        borderRadius: 8,
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        backgroundColor: "white",
                                        borderWidth: 1,
                                        borderColor: nativecityError ? 'red' : "#DDD",
                                        padding: 10,
                                        alignItems: "center"
                                    }}
                                >
                                    <Text style={{ color: Nativecity ? "#333" : "#999", fontSize: 14, fontFamily: "Inter-Regular" }}>
                                        {Nativecity || "Select..."}
                                    </Text>
                                    <Image source={downimg} style={{ height: 16, width: 16 }} />
                                </TouchableOpacity>
                                {nativecityError && <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>Please select native city</Text>}
                            </View>
                        </View>

                        {/* Gender - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Gender</Text>
                            <View style={{ flexDirection: "row", gap: 20, marginTop: 5 }}>
                                <TouchableOpacity
                                    onPress={() => setGender("Male")}
                                    style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
                                >
                                    <View style={{ height: 18, width: 18, borderRadius: 9, borderWidth: 2, borderColor: "#fe0000", justifyContent: "center", alignItems: "center" }}>
                                        {gender == "Male" && <View style={{ backgroundColor: "#fe0000", height: 8, width: 8, borderRadius: 4 }} />}
                                    </View>
                                    <Text style={{ color: "#333", fontSize: 14, fontFamily: "Inter-Regular" }}>Male</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={() => setGender("Female")}
                                    style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
                                >
                                    <View style={{ height: 18, width: 18, borderRadius: 9, borderWidth: 2, borderColor: "#fe0000", justifyContent: "center", alignItems: "center" }}>
                                        {gender == "Female" && <View style={{ backgroundColor: "#fe0000", height: 8, width: 8, borderRadius: 4 }} />}
                                    </View>
                                    <Text style={{ color: "#333", fontSize: 14, fontFamily: "Inter-Regular" }}>Female</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Blood Donor - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Blood Donor</Text>
                            <View style={{ flexDirection: "row", gap: 20, marginTop: 5 }}>
                                <TouchableOpacity
                                    onPress={() => setdoner("Yes")}
                                    style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
                                >
                                    <View style={{ height: 18, width: 18, borderRadius: 9, borderWidth: 2, borderColor: "#fe0000", justifyContent: "center", alignItems: "center" }}>
                                        {doner == "Yes" && <View style={{ backgroundColor: "#fe0000", height: 8, width: 8, borderRadius: 4 }} />}
                                    </View>
                                    <Text style={{ color: "#333", fontSize: 14, fontFamily: "Inter-Regular" }}>Yes</Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={() => setdoner("No")}
                                    style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
                                >
                                    <View style={{ height: 18, width: 18, borderRadius: 9, borderWidth: 2, borderColor: "#fe0000", justifyContent: "center", alignItems: "center" }}>
                                        {doner == "No" && <View style={{ backgroundColor: "#fe0000", height: 8, width: 8, borderRadius: 4 }} />}
                                    </View>
                                    <Text style={{ color: "#333", fontSize: 14, fontFamily: "Inter-Regular" }}>No</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Qualification - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Qualification</Text>
                            <TextInput
                                value={qualification}
                                placeholderTextColor="#999"
                                placeholder='Enter Qualification'
                                onChangeText={setQualification}
                                style={{
                                    borderColor: "#DDD",
                                    borderWidth: 1,
                                    fontSize: 14,
                                    color: "#333",
                                    borderRadius: 8,
                                    padding: 10,
                                    fontFamily: "Inter-Regular",
                                    backgroundColor: "white"
                                }}
                            />
                        </View>

                        {/* Profession - Single Line */}
                        {/* Replace current Profession section with this: */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Profession</Text>
                            <TouchableOpacity
                                onPress={() => setProfessionModal(true)}
                                style={{
                                    borderRadius: 8,
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    backgroundColor: "white",
                                    borderWidth: 1,
                                    borderColor: "#DDD",
                                    padding: 10,
                                    alignItems: "center"
                                }}
                            >
                                <Text style={{ color: profession ? "#333" : "#999", fontSize: 14, fontFamily: "Inter-Regular" }}>
                                    {profession || "Select Profession"}
                                </Text>
                                <Image source={downimg} style={{ height: 16, width: 16 }} />
                            </TouchableOpacity>
                        </View>

                        {/* Marital Status & Blood Group Row */}
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
                            <View style={{ width: '48%' }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>Marital Status</Text>
                                <TouchableOpacity
                                    onPress={() => setmaritalStatusModal(true)}
                                    style={{
                                        borderRadius: 8,
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        backgroundColor: "white",
                                        borderWidth: 1,
                                        borderColor: "#DDD",
                                        padding: 10,
                                        alignItems: "center"
                                    }}
                                >
                                    <Text style={{ color: maritalStatus ? "#333" : "#999", fontSize: 14, fontFamily: "Inter-Regular" }}>
                                        {maritalStatus || "Select"}
                                    </Text>
                                    <Image source={downimg} style={{ height: 16, width: 16 }} />
                                </TouchableOpacity>
                            </View>

                            <View style={{ width: '48%' }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>Blood Group</Text>
                                <TouchableOpacity
                                    onPress={() => setBloodGroupModal(true)}
                                    style={{
                                        borderRadius: 8,
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        backgroundColor: "white",
                                        borderWidth: 1,
                                        borderColor: "#DDD",
                                        padding: 10,
                                        alignItems: "center"
                                    }}
                                >
                                    <Text style={{ color: bloodGroup ? "#333" : "#999", fontSize: 14, fontFamily: "Inter-Regular" }}>
                                        {bloodGroup || "Select"}
                                    </Text>
                                    <Image source={downimg} style={{ height: 16, width: 16 }} />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Birth Date & Time Row */}
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
                            <View style={{ width: '48%' }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>Birth Date</Text>
                                <TouchableOpacity
                                    onPress={() => setBirthDateModal(true)}
                                    style={{
                                        borderRadius: 8,
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        backgroundColor: "white",
                                        borderWidth: 1,
                                        borderColor: "#DDD",
                                        padding: 10,
                                        alignItems: "center"
                                    }}
                                >
                                    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                                        <Image source={calender} style={{ height: 16, width: 16 }} />
                                        <Text style={{ color: myBirthDate ? "#333" : "#999", fontSize: 14, fontFamily: "Inter-Regular" }}>
                                            {myBirthDate ? format(myBirthDate, 'dd-MM-yyyy') : "Select"}
                                        </Text>
                                    </View>

                                </TouchableOpacity>

                                {birthDateModal && (
                                    <DateTimePicker
                                        value={myBirthDate || new Date()} // Fallback to current date if null
                                        mode="date"
                                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                        onChange={handleBirthDateChange}
                                        maximumDate={new Date()}
                                    />
                                )}
                            </View>

                            <View style={{ width: '48%' }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>Birth Time</Text>
                                <TouchableOpacity
                                    onPress={() => setBirthTimeModal(true)}
                                    style={{
                                        borderRadius: 8,
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        backgroundColor: "white",
                                        borderWidth: 1,
                                        borderColor: "#DDD",
                                        padding: 10,
                                        alignItems: "center"
                                    }}
                                >
                                    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                                        <Image source={calender} style={{ height: 16, width: 16 }} />
                                        <Text style={{ color: birthTime ? "#333" : "#999", fontSize: 14, fontFamily: "Inter-Regular" }}>
                                            {birthTime ? format(birthTime, 'hh:mm a') : "Select"}
                                        </Text>
                                    </View>

                                </TouchableOpacity>
                                {birthTimeModal && (
                                    <DateTimePicker
                                        value={birthTime || new Date()} // Fallback to current date if null
                                        mode="time"
                                        display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                        onChange={handleBirthTimeChange}
                                    />
                                )}
                            </View>
                        </View>

                        {/* Marriage Date - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Marriage Date</Text>
                            <TouchableOpacity
                                onPress={() => setOpenMarriageDate(true)}
                                style={{
                                    borderRadius: 8,
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    backgroundColor: "white",
                                    borderWidth: 1,
                                    borderColor: "#DDD",
                                    padding: 10,
                                    alignItems: "center"
                                }}
                            >
                                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                                    <Image source={calender} style={{ height: 16, width: 16 }} />
                                    <Text style={{ color: myDateMarraige ? "#333" : "#999", fontSize: 14, fontFamily: "Inter-Regular" }}>
                                        {myDateMarraige ? formatDate(myDateMarraige) : "Select"}
                                    </Text>
                                </View>

                            </TouchableOpacity>
                            {openMarriageDate && (
                                <DateTimePicker
                                    value={myDateMarraige || new Date()}
                                    mode="date"
                                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                    onChange={handleDateChange(setmyDateMarraige, setOpenMarriageDate)}
                                    maximumDate={new Date()}
                                />
                            )}
                        </View>

                        {/* Mobile 2 & Mobile 3 Row */}
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
                            <View style={{ width: '96%' }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>Mobile 2</Text>
                                <View style={{ flexDirection: "row", alignItems: "center", borderColor: "#DDD", borderWidth: 1, borderRadius: 8, overflow: 'hidden' }}>
                                    <Text style={{ width: "30%", color: "#666", fontSize: 14, textAlign: "center", fontFamily: "Inter-Regular", paddingVertical: 10, backgroundColor: "#f9f9f9", borderRightWidth: 1, borderRightColor: "#DDD" }}>+91</Text>
                                    <TextInput
                                        value={mobile2}
                                        placeholder="Alternate Number"
                                        placeholderTextColor='#999'
                                        onChangeText={setmobile2}
                                        keyboardType='numeric'
                                        maxLength={10}
                                        style={{ fontSize: 14, color: "#333", width: "70%", paddingVertical: 10, paddingHorizontal: 10, fontFamily: "Inter-Regular" }}
                                    />
                                </View>
                            </View>


                        </View>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>

                            <View style={{ width: '96%', marginBottom: 15 }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>
                                    Mobile 3
                                </Text>

                                <View style={{
                                    flexDirection: "row",
                                    borderColor: "#DDD",
                                    borderWidth: 1,
                                    borderRadius: 8,
                                    overflow: 'hidden',
                                    backgroundColor: "#fff",
                                }}>
                                    {/* Country Code */}
                                    <View style={{
                                        width: "28%",
                                        backgroundColor: "#f5f5f5",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        borderRightWidth: 1,
                                        borderRightColor: "#DDD",
                                        paddingVertical: 12
                                    }}>
                                        <Text style={{
                                            fontSize: 14,
                                            color: "#666",
                                            fontFamily: "Inter-Regular"
                                        }}>
                                            +91
                                        </Text>
                                    </View>

                                    {/* Mobile Input */}
                                    <TextInput
                                        value={mobile3}
                                        placeholder="Alternate Number"
                                        placeholderTextColor="#999"
                                        onChangeText={setmobile3}
                                        keyboardType="numeric"
                                        maxLength={10}
                                        style={{
                                            flex: 1,
                                            fontSize: 14,
                                            color: "#333",
                                            paddingVertical: 12,
                                            paddingHorizontal: 12,
                                            fontFamily: "Inter-Regular",
                                        }}
                                    />
                                </View>
                            </View>

                        </View>

                        {/* State & Birth Place Row */}
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
                            <View style={{ width: '48%' }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>State Name</Text>
                                <TouchableOpacity
                                    onPress={() => setStateModal(true)}
                                    style={{
                                        borderRadius: 8,
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        backgroundColor: "white",
                                        borderWidth: 1,
                                        borderColor: "#DDD",
                                        padding: 10,
                                        alignItems: "center"
                                    }}
                                >
                                    <Text style={{ color: state ? "#333" : "#999", fontSize: 14, fontFamily: "Inter-Regular" }}>
                                        {state || "Select"}
                                    </Text>
                                    <Image source={downimg} style={{ height: 16, width: 16 }} />
                                </TouchableOpacity>
                            </View>

                            <View style={{ width: '48%' }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>Birth Place</Text>
                                <TextInput
                                    value={birthplace}
                                    placeholderTextColor="#999"
                                    placeholder='Birth Place'
                                    onChangeText={setBirthplace}
                                    style={{
                                        borderColor: "#DDD",
                                        borderWidth: 1,
                                        fontSize: 14,
                                        color: "#333",
                                        borderRadius: 8,
                                        padding: 10,
                                        fontFamily: "Inter-Regular",
                                        backgroundColor: "white"
                                    }}
                                />
                            </View>
                        </View>

                        {/* Residence Address - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Residence Address</Text>
                            <TextInput
                                value={residencialAddress1}
                                placeholderTextColor="#999"
                                placeholder='Residence Address'
                                onChangeText={setResidencialAddress1}
                                style={{
                                    borderColor: "#DDD",
                                    borderWidth: 1,
                                    fontSize: 14,
                                    color: "#333",
                                    borderRadius: 8,
                                    padding: 10,
                                    fontFamily: "Inter-Regular",
                                    backgroundColor: "white"
                                }}
                            />
                        </View>

                        {/* Residence Landmark - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Residence Landmark</Text>
                            <TextInput
                                value={residenceLandmark}
                                placeholderTextColor="#999"
                                placeholder='Landmark'
                                onChangeText={setResidenceLandmark}
                                style={{
                                    borderColor: "#DDD",
                                    borderWidth: 1,
                                    fontSize: 14,
                                    color: "#333",
                                    borderRadius: 8,
                                    padding: 10,
                                    fontFamily: "Inter-Regular",
                                    backgroundColor: "white"
                                }}
                            />
                        </View>

                        {/* Office Address - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Office Address</Text>
                            <TextInput
                                value={officeAddress1}
                                placeholderTextColor="#999"
                                placeholder='Office Address'
                                onChangeText={setOfficeAddress1}
                                style={{
                                    borderColor: "#DDD",
                                    borderWidth: 1,
                                    fontSize: 14,
                                    color: "#333",
                                    borderRadius: 8,
                                    padding: 10,
                                    fontFamily: "Inter-Regular",
                                    backgroundColor: "white"
                                }}
                            />
                        </View>

                        {/* Office Landmark - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Office Landmark</Text>
                            <TextInput
                                value={officelandmark}
                                placeholderTextColor="#999"
                                placeholder='Office Landmark'
                                onChangeText={setOfficeLandmark}
                                style={{
                                    borderColor: "#DDD",
                                    borderWidth: 1,
                                    fontSize: 14,
                                    color: "#333",
                                    borderRadius: 8,
                                    padding: 10,
                                    fontFamily: "Inter-Regular",
                                    backgroundColor: "white"
                                }}
                            />
                        </View>

                        {/* Native Address - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Native Address</Text>
                            <TextInput
                                value={NativeAddress1}
                                placeholderTextColor="#999"
                                placeholder='Native Address'
                                onChangeText={setNativeAddress1}
                                style={{
                                    borderColor: "#DDD",
                                    borderWidth: 1,
                                    fontSize: 14,
                                    color: "#333",
                                    borderRadius: 8,
                                    padding: 10,
                                    fontFamily: "Inter-Regular",
                                    backgroundColor: "white"
                                }}
                            />
                        </View>

                        {/* Nanihal Surname - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Nanihal Surname</Text>
                            <TextInput
                                value={nanihal}
                                placeholderTextColor="#999"
                                placeholder='Maternal Surname'
                                onChangeText={setNanihal}
                                style={{
                                    borderColor: "#DDD",
                                    borderWidth: 1,
                                    fontSize: 14,
                                    color: "#333",
                                    borderRadius: 8,
                                    padding: 10,
                                    fontFamily: "Inter-Regular",
                                    backgroundColor: "white"
                                }}
                            />
                        </View>

                        {/* Panth & Guru Row */}
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
                            <View style={{ width: '96%' }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>Panth</Text>
                                <TouchableOpacity
                                    onPress={() => setPanthModal(true)}
                                    style={{
                                        borderRadius: 8,
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        backgroundColor: "white",
                                        borderWidth: 1,
                                        borderColor: "#DDD",
                                        padding: 10,
                                        alignItems: "center"
                                    }}
                                >
                                    <Text style={{ color: panth ? "#333" : "#999", fontSize: 14, fontFamily: "Inter-Regular" }}>
                                        {panth || "Select"}
                                    </Text>
                                    <Image source={downimg} style={{ height: 16, width: 16 }} />
                                </TouchableOpacity>
                            </View>


                        </View>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>

                            <View style={{ width: '96%' }}>
                                <Text style={{
                                    fontSize: 14,
                                    color: "#4D3951",
                                    fontFamily: 'Inter-SemiBold',
                                    marginBottom: 6
                                }}>Guru</Text>
                                <TouchableOpacity
                                    onPress={() => setGuruModal(true)}
                                    style={{
                                        borderRadius: 8,
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                        backgroundColor: "white",
                                        borderWidth: 1,
                                        borderColor: "#DDD",
                                        padding: 10,
                                        alignItems: "center"
                                    }}
                                >
                                    <Text style={{ color: guru ? "#333" : "#999", fontSize: 14, fontFamily: "Inter-Regular" }}>
                                        {guru || "Select"}
                                    </Text>
                                    <Image source={downimg} style={{ height: 16, width: 16 }} />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Social Details Section Header */}
                        <View style={{ marginBottom: 16, borderTopWidth: 1, borderTopColor: "#EEE", paddingTop: 16 }}>
                            <Text style={{
                                fontSize: 18,
                                color: "#4D3951",
                                fontFamily: 'Inter-Bold',
                                marginBottom: 4,
                                textAlign: 'center'
                            }}>Social Details</Text>
                        </View>

                        {/* Email - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Email ID</Text>
                            <TextInput
                                value={email}
                                placeholderTextColor="#999"
                                placeholder='Email Address'
                                onChangeText={setemail}
                                style={{
                                    borderColor: "#DDD",
                                    borderWidth: 1,
                                    fontSize: 14,
                                    color: "#333",
                                    borderRadius: 8,
                                    padding: 10,
                                    fontFamily: "Inter-Regular",
                                    backgroundColor: "white"
                                }}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>

                        {/* Website - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Website</Text>
                            <TextInput
                                value={website}
                                placeholderTextColor="#999"
                                placeholder="e.g www.abc.com"
                                onChangeText={setWebsite}
                                style={{
                                    borderColor: "#DDD",
                                    borderWidth: 1,
                                    fontSize: 14,
                                    color: "#333",
                                    borderRadius: 8,
                                    padding: 10,
                                    fontFamily: "Inter-Regular",
                                    backgroundColor: "white"
                                }}
                                autoCapitalize="none"
                            />
                        </View>

                        {/* YouTube Link - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>YouTube Link</Text>
                            <TextInput
                                value={youtubelink}
                                placeholderTextColor="#999"
                                placeholder='Youtube Link'
                                onChangeText={setYoutubelink}
                                style={{
                                    borderColor: "#DDD",
                                    borderWidth: 1,
                                    fontSize: 14,
                                    color: "#333",
                                    borderRadius: 8,
                                    padding: 10,
                                    fontFamily: "Inter-Regular",
                                    backgroundColor: "white"
                                }}
                                autoCapitalize="none"
                            />
                        </View>

                        {/* Instagram Link - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Instagram Link</Text>
                            <TextInput
                                value={instagramlink}
                                placeholderTextColor="#999"
                                placeholder='Instagram Link'
                                onChangeText={setInstagramlink}
                                style={{
                                    borderColor: "#DDD",
                                    borderWidth: 1,
                                    fontSize: 14,
                                    color: "#333",
                                    borderRadius: 8,
                                    padding: 10,
                                    fontFamily: "Inter-Regular",
                                    backgroundColor: "white"
                                }}
                                autoCapitalize="none"
                            />
                        </View>

                        {/* Facebook Link - Single Line */}
                        <View style={{ marginBottom: 16 }}>
                            <Text style={{
                                fontSize: 14,
                                color: "#4D3951",
                                fontFamily: 'Inter-SemiBold',
                                marginBottom: 6
                            }}>Facebook Link</Text>
                            <TextInput
                                value={facebooklink}
                                placeholderTextColor="#999"
                                placeholder='Facebook Link'
                                onChangeText={setFacebooklink}
                                style={{
                                    borderColor: "#DDD",
                                    borderWidth: 1,
                                    fontSize: 14,
                                    color: "#333",
                                    borderRadius: 8,
                                    padding: 10,
                                    fontFamily: "Inter-Regular",
                                    backgroundColor: "white"
                                }}
                                autoCapitalize="none"
                            />
                        </View>
                    </View>
                </ScrollView>

                {/* Sticky Update Button */}
                <View style={{
                    position: 'absolute',
                    bottom: 5,
                    left: 0,
                    right: 0,
                    backgroundColor: 'transparent',
                    padding: 16,
                    elevation: 5,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: -2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 3,
                    zIndex: 999
                }}>
                    {loading ? (
                        <ActivityIndicator size="large" color="#fe0000" />
                    ) : (
                        <TouchableOpacity
                            onPress={validator}
                            style={{
                                paddingHorizontal: 30,
                                paddingVertical: 14,
                                borderRadius: 8,
                                backgroundColor: "#fe0000", // Fully opaque
                                alignItems: "center",
                                elevation: 3,
                                shadowColor: "#000",
                                shadowOffset: { width: 0, height: 2 },
                                shadowOpacity: 0.25,
                                shadowRadius: 3.84,
                                zIndex: 1000
                            }}
                        >
                            <Text style={{ color: "white", fontSize: 18, fontFamily: "Inter-Bold" }}>Update Profile</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {/* City Modal */}
                <CommonModal
                    visible={cityModal}
                    onClose={() => { setCityModal(false); setCitySearchText(''); }}
                    title="Select City"
                    searchPlaceholder="Search City..."
                    searchValue={citySearchText}
                    onSearchChange={setCitySearchText}
                    data={datatoShow}
                    renderItem={renderCityItem}
                />

                {/* State Modal */}
                <CommonModal
                    visible={stateModal}
                    onClose={() => { setStateModal(false); setStateSearchText(''); }}
                    title="Select State"
                    searchPlaceholder="Search State..."
                    searchValue={stateSearchText}
                    onSearchChange={setStateSearchText}
                    data={statedatatoShow}
                    renderItem={renderStateItem}
                />

                {/* Native City Modal */}
                <CommonModal
                    visible={nativeCityModal}
                    onClose={() => { setNativeCityModal(false); setNativeCitySearchText(''); }}
                    title="Select Native City"
                    searchPlaceholder="Search Native City..."
                    searchValue={nativeCitySearchText}
                    onSearchChange={setNativeCitySearchText}
                    data={nativedatatoShow}
                    renderItem={renderNativeCityItem}
                />

                {/* Surname Modal */}
                <CommonModal
                    visible={surnameModal}
                    onClose={() => { setSurnameModal(false); setSurnameSearchText(''); }}
                    title="Select Surname (Gotra)"
                    searchPlaceholder="Search Surname..."
                    searchValue={surnameSearchText}
                    onSearchChange={setSurnameSearchText}
                    data={surnameList}
                    renderItem={renderSurnameItem}
                    keyExtractor={(item) => item.surname}
                />

                {/* Marital Status Modal */}
                <CommonModal
                    visible={maritalstatusModal}
                    onClose={() => setmaritalStatusModal(false)}
                    title="Select Marital Status"
                    data={maritalStatusList}
                    renderItem={renderMaritalStatusItem}
                />

                {/* Add this with other modal components at the bottom */}
                <CommonModal
                    visible={professionModal}
                    onClose={() => {
                        setProfessionModal(false);
                        setProfessionSearchText('');
                    }}
                    title="Select Profession"
                    searchPlaceholder="Search Profession..."
                    searchValue={professionSearchText}
                    onSearchChange={setProfessionSearchText}
                    data={
                        !professionSearchText
                            ? professions
                            : professions.filter(p =>
                                p.manage_members_type_name
                                    .toLowerCase()
                                    .includes(professionSearchText.toLowerCase())
                            )
                    }
                    renderItem={renderProfessionItem}
                    keyExtractor={(item) => item.manage_members_type_id}
                />


                {/* Blood Group Modal */}
                <CommonModal
                    visible={bloodGroupModal}
                    onClose={() => setBloodGroupModal(false)}
                    title="Select Blood Group"
                    data={bloodGroupList}
                    renderItem={renderBloodGroupItem}
                />

                {/* Guru Modal */}
                <CommonModal
                    visible={guruModal}
                    onClose={() => { setGuruModal(false); setGuruSearchText(''); }}
                    title="Select Guru"
                    searchPlaceholder="Search Guru..."
                    searchValue={guruSearchText}
                    onSearchChange={setGuruSearchText}
                    data={!guruSearchText
                        ? gurus
                        : gurus.filter(g => g.guru_name.toLowerCase().includes(guruSearchText.toLowerCase()))
                    }
                    renderItem={renderGuruItem}
                    keyExtractor={(item) => item.guru_name}
                />


                {/* Panth Modal */}
                <CommonModal
                    visible={panthModal}
                    onClose={() => { setPanthModal(false); setPanthSearchText(''); }}
                    title="Select Panth"
                    searchPlaceholder="Search Panth..."
                    searchValue={panthSearchText}
                    onSearchChange={setPanthSearchText}
                    data={panths} // filter logic thik se lagana
                    renderItem={renderPanthItem}
                    keyExtractor={(item) => item.panth_name}
                />

            </View>
        </KeyboardAvoidingView>
    )
}

export default EditProfile