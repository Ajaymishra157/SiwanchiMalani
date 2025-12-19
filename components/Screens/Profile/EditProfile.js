import { View, Text, ScrollView, TextInput, TouchableOpacity, Modal, StyleSheet, FlatList, ActivityIndicator, Image, KeyboardAvoidingView } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header2 from '../../Common/Header2'
import { useNavigation, useRoute } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker'
import { format, parseISO } from 'date-fns';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';


const EditProfile = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const calender = require("../../../assets/calendar.png");
    const downimg = require("../../../assets/downarrow.png");
    const closelogo = require("../../../assets/close.png");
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


    const [cityModal, setCityModal] = useState(null);
    const [city, setcity] = useState(routeCityName)
    const cityList = [{ "City": "Surat" }, { "City": "Baroda" }, { "City": "Ahmedabad" }, { "City": "Kach" }, { "City": "Gandhinagar" }, { "City": "Hyderabad" }, { "City": "Mumbai" }, { "City": "Pune" }, { "City": "Chennai" }, { "City": "Bengaluru" }, { "City": "Kochi" }, { "City": "Kolkata" }, { "City": "Agra" }, { "City": "Ayodhya" }, { "City": "Varanashi" }, { "City": "Kullu" }, { "City": "Muri" }, { "City": "Ranchi" }, { "City": "Jalandhar" }, { "City": "Amritsar" }, { "City": "Patna" }, { "City": "Bhagalpur" }]
    const [nativeCityModal, setNativeCityModal] = useState(false);
    const [Nativecity, setNativecity] = useState(routeNativeCityName)
    const nativeCityList = [{ "City": "Surat" }, { "City": "Baroda" }, { "City": "Ahmedabad" }, { "City": "Kach" }, { "City": "Gandhinagar" }, { "City": "Kullu" }, { "City": "Muri" }, { "City": "Ranchi" }, { "City": "Jalandhar" }, { "City": "Amritsar" }, { "City": "Patna" }, { "City": "Bhagalpur" }]
    const colorHead = "black";
    const colorVal = "black";
    const [searchtext, setsearchText] = useState(null);
    const [datatoShow, setDataToShow] = useState([]);
    const [guruModal, setGuruModal] = useState([]);
    const [gurus, setGurus] = useState([]);
    const [guruSearchText, setGuruSearchText] = useState('');
    const [panthModal, setPanthModal] = useState([]);
    const [panths, setPanths] = useState([]);
    const [panthSearchText, setPanthSearchText] = useState('');

    const [maritalstatusModal, setmaritalStatusModal] = useState(false);
    const [maritalStatus, setMaritalStatus] = useState(routeMaritalStatus);
    const maritalStatusList = [{ "Status": "Married" }, { "Status": "Single" }]

    const [bloodGroupModal, setBloodGroupModal] = useState(false);
    const [bloodGroup, setBloodGroup] = useState(routeBloodGroup)
    const bloodGroupList = [{ "group": "A+" }, { "group": "A-" }, { "group": "B+" }, { "group": "B-" }, { "group": "AB+" }, { "group": "AB-" }, { "group": "O+" }, { "group": "O-" }]

    const [myDateMarraige, setmyDateMarraige] = useState(routeMarriageDate ? new Date(routeMarriageDate) : null);
    const [open, setOpen] = useState(false)

    const [myBirthDate, setMyBirthDate] = useState(routeDob ? new Date(routeDob) : null);
    const [birthModal, setBirthModal] = useState(false);
    const [openTimePicker, setOpenTimePicker] = useState(false);
    const [birthplace, setBirthplace] = useState(routebirthplace);

    const [nanihal, setNanihal] = useState(routeNanihal)
    const [qualification, setQualification] = useState(routeQualification);
    const [profession, setProfession] = useState(routeProfession);

    const [stateModal, setStateModal] = useState(false);
    const [statesearchtext, setstatesearchText] = useState(null);
    const [statedatatoShow, setstateDataToShow] = useState([]);
    const [state, setState] = useState(routeStateName)
    const stateList = [{ "state": "Gujarat" }, { "state": "Rajasthan" }]

    const [mobile2, setmobile2] = useState(routeMobile1);
    const [mobile3, setmobile3] = useState(routeMobile2);
    const [email, setemail] = useState(routeEmail);
    const [website, setWebsite] = useState(routeWebsite)
    const [officeAddress1, setOfficeAddress1] = useState(routeOfficeAddress);
    const [officelandmark, setOfficeLandmark] = useState(routeofficelandmark);
    const [residencialAddress1, setResidencialAddress1] = useState(routeResidenceAddress);
    const [residenceLandmark, setResidenceLandmark] = useState(routeresidenceLandmark);
    const [NativeAddress1, setNativeAddress1] = useState(routeNativeAddress);
    const [guru, setGuru] = useState(routeGuru);
    const [panth, setPanth] = useState(routePanth);
    const [gender, setGender] = useState(routeGender);
    const [doner, setdoner] = useState(routeBloodDoner);

    useEffect(() => {
        if (!statesearchtext) {
            setstateDataToShow(stateList)
        }
        else {
            const filteredCities = stateList.filter(state =>
                state.state.toLowerCase().includes(statesearchtext.toLowerCase())
            );
            setstateDataToShow(filteredCities)
        }

    }, [statesearchtext])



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
            setLoading(true);
            UpdateUserDetail();
        }
    }

    const UpdateUserDetail = async () => {
        const response = await fetch(API_ENDPOINTS.UPDATE_USER_PROFILE, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                member_id: userId, member_name: firstname, member_middel_name: secondName, member_last_name: surname,
                member_gender: gender, member_mobile_no2: mobile2, member_mobile_no3: mobile3, member_blood_group: bloodGroup, member_address: residencialAddress1,
                member_city_name: city, member_state_name: state, member_marital_status: maritalStatus, member_education: qualification,
                member_marrige_date: myDateMarraige, member_nanihal: nanihal, member_profession: profession, member_ofiice_address: officeAddress1, member_office_landmark: officelandmark,
                member_email_id: email, member_birth_place: birthplace, member_native_place: Nativecity, member_native_addrress: NativeAddress1
                , member_place_landmark: residenceLandmark, member_dob: myBirthDate, member_website: website, member_youtube_link: youtubelink, member_instagram_link: instagramlink,
                member_facebook_link: facebooklink, member_panth: panth, member_guru: guru, member_blood_donor: doner
            }),
        });
        const result = await response.json();
        if (result.code == "200") {
            navigation.navigate("HomeProfle");
        } setLoading(false);
    }

    const fetchgurulist = async () => {
        const response = await fetch(API_ENDPOINTS.GURU_LIST, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
            }),
        });
        const result = await response.json();
        if (result.code == "200") {
            setGurus(result.payload);
        }
    }

    const fetchpanthlist = async () => {
        const response = await fetch(API_ENDPOINTS.PANTH_LIST, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
            }),
        });
        const result = await response.json();
        if (result.code == "200") {
            setPanths(result.payload);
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
            setSurnameList(result.payload);
        } else {
            console.log("code 400");
        }
    };

    useEffect(() => {
        fetchgurulist();
        fetchpanthlist();
        fetchSurnameList();
    }, []);

    const handleDateChange = (setter, setModal) => (event, date) => {
        setModal(false); // Close the picker
        if (date) {
            setter(date); // Update the date state
        }
    };

    const handleBirthdateChange = (setter, setModal, isTime = false) => (event, date) => {
        if (date) {
            if (isTime) {
                const updatedDate = new Date(myBirthDate || new Date()); // Ensure myBirthDate is not null
                updatedDate.setUTCHours(date.getUTCHours(), date.getUTCMinutes()); // Use UTC methods
                setter(updatedDate);
            } else {
                setter(new Date(date.getTime())); // Convert date to local time
                setOpenTimePicker(true); // Open time picker after selecting the date
            }
        }
        setModal(false);
    };

    const formatDate = (date) => {
        if (!date) return 'Please choose date';
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };

    const formatDateTime = (dateTime) => {
        if (!dateTime) return 'Please choose date and time';

        // Create a Date object from the input dateTime
        const localDateTime = parseISO(dateTime);

        // Format the local date and time
        return format(localDateTime, 'dd-MM-yyyy hh:mm a');
    };

    return (
        <KeyboardAvoidingView style={{ flex: 1 }}>
            <View style={{ flex: 1 }}>
                <Header2 />
                <View style={{ alignItems: "center", marginTop: 10 }}>
                    {loading ? (
                        <ActivityIndicator size="large" color="#e35b13" />
                    ) : (
                        <TouchableOpacity onPress={validator} style={{ paddingHorizontal: 15, paddingVertical: 5, borderRadius: 5, backgroundColor: "#e35b13", alignItems: "center" }}><Text style={{ color: "white", fontSize: 20, fontFamily: "Inter-Bold" }}>Update Profile</Text></TouchableOpacity>
                    )}
                </View>
                <ScrollView keyboardShouldPersistTaps="handled">
                    <View style={{ gap: 10, padding: 15, backgroundColor: "white", width: "95%", alignSelf: "center", marginTop: 10, borderRadius: 5 }}>
                        <View>
                            <Text style={{ color: colorHead, fontSize: 20, fontFamily: "Inter-SemiBold", textAlign: 'center', marginBottom: 5 }}>Personal Profile</Text>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Full Name</Text>

                            <View style={{ marginTop: 10, borderWidth: 1, borderRadius: 5, borderColor: "gray" }}>
                                <TouchableOpacity onPress={() => status !== "Approve" && setSurnameModal(true)} disabled={status === "Approve"} style={{ borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: status === "Approve" ? "#f0f0f0" : "white", borderBottomColor: "gray", borderBottomWidth: 1, padding: 5, paddingVertical: 10, alignItems: "center", paddingRight: 20 }}>
                                    <Text style={{ color: colorVal, fontSize: 17, fontFamily: "Inter-Regular" }}>{surname ? surname : "Select Surname(Gotra)"}</Text>
                                    <Image source={require("../../../assets/downarrow.png")} style={{ height: 20, width: 20 }} />
                                </TouchableOpacity>
                                <TextInput value={firstname} placeholderTextColor={"gray"} editable={status !== "Approve"} placeholder='First Name' onChangeText={(fn) => setfirstname(fn)} style={{ borderBottomColor: "gray", borderBottomWidth: 1, fontSize: 17, color: colorVal, fontFamily: "Inter-Regular", backgroundColor: status === "Approve" ? "#f0f0f0" : "white" }} />
                                <TextInput value={secondName} placeholderTextColor={"gray"} editable={status !== "Approve"} placeholder='Father/Husband Name' onChangeText={(sn) => setsecondName(sn)} style={{ fontSize: 17, color: colorVal, fontFamily: "Inter-Regular", backgroundColor: status === "Approve" ? "#f0f0f0" : "white" }} />
                            </View>

                            {
                                firstnameerror ? <Text style={{ color: "red", fontSize: 12, fontFamily: "Inter-Regular" }}>Please enter first name</Text> : middleNameError ? <Text style={{ color: "red", fontSize: 12, fontFamily: "Inter-Regular" }}>Please enter middle name</Text> : lastNameError ? <Text style={{ color: "red", fontSize: 12, fontFamily: "Inter-Regular" }}>Please enter last name</Text> : <></>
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

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Gender</Text>
                            <View>
                                <View style={{ flexDirection: "row", gap: 50 }}>
                                    <TouchableOpacity onPress={() => setGender("Male")} style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                                        <View style={{ height: 15, width: 15, borderRadius: 8, borderWidth: 1, borderColor: "gray", justifyContent: "center", alignItems: "center" }}>
                                            {
                                                gender == "Male" ? <View style={{ backgroundColor: "#e35b13", height: 10, width: 10, borderRadius: 5 }}></View> : <></>
                                            }
                                        </View>
                                        <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-SemiBold" }}>Male</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity onPress={() => setGender("Female")} style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                                        <View style={{ height: 15, width: 15, borderRadius: 8, borderWidth: 1, borderColor: "gray", justifyContent: "center", alignItems: "center" }}>
                                            {
                                                gender == "Female" ? <View style={{ backgroundColor: "#e35b13", height: 10, width: 10, borderRadius: 5 }}></View> : <></>
                                            }
                                        </View>
                                        <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-SemiBold" }}>Female</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>


                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Blood Donor</Text>
                            <View>
                                <View style={{ flexDirection: "row", gap: 50 }}>
                                    <TouchableOpacity onPress={() => setdoner("Yes")} style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                                        <View style={{ height: 15, width: 15, borderRadius: 8, borderWidth: 1, borderColor: "gray", justifyContent: "center", alignItems: "center" }}>
                                            {
                                                doner == "Yes" ? <View style={{ backgroundColor: "#e35b13", height: 10, width: 10, borderRadius: 5 }}></View> : <></>
                                            }
                                        </View>
                                        <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-SemiBold" }}>Yes</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity onPress={() => setdoner("No")} style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                                        <View style={{ height: 15, width: 15, borderRadius: 8, borderWidth: 1, borderColor: "gray", justifyContent: "center", alignItems: "center" }}>
                                            {
                                                doner == "No" ? <View style={{ backgroundColor: "#e35b13", height: 10, width: 10, borderRadius: 5 }}></View> : <></>
                                            }
                                        </View>
                                        <Text style={{ color: "black", fontSize: 16, fontFamily: "Inter-SemiBold" }}>No</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Qualification</Text>
                            <TextInput value={qualification} placeholderTextColor={"gray"} placeholder='Enter Qualification' onChangeText={(qual) => setQualification(qual)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 17, color: colorHead, borderRadius: 5, paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Profession</Text>
                            <TextInput value={profession} placeholderTextColor={"gray"} placeholder='Enter Profession' onChangeText={(prof) => setProfession(prof)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 17, color: colorHead, borderRadius: 5, paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                        </View>


                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Marital Status</Text>
                            <View>
                                <TouchableOpacity onPress={() => setmaritalStatusModal(true)} style={{ borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 5, fontFamily: "Inter-Regular" }}>
                                    <Text style={{ color: 'gray', fontSize: 18, fontFamily: "Inter-SemiBold" }}>{maritalStatus ? maritalStatus : "Select Marital Status"}</Text>
                                    <Image source={downimg} style={{ height: 20, width: 20 }} />
                                </TouchableOpacity>
                            </View>
                        </View>


                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Blood Group</Text>
                            <View>
                                <TouchableOpacity onPress={() => setBloodGroupModal(true)} style={{ borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 5 }}>
                                    <Text style={{ color: 'gray', fontSize: 18, fontFamily: "Inter-SemiBold" }}>{bloodGroup ? bloodGroup : "Select Blood Group"}</Text>
                                    <Image source={downimg} style={{ height: 20, width: 20 }} />
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={{ gap: 5, marginTop: 10, justifyContent: "space-between" }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Date of Birth</Text>
                            <TouchableOpacity style={{ gap: 10, borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 5 }} onPress={() => setBirthModal(true)}>
                                <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginLeft: 5 }}>
                                    <Image source={calender} style={{ height: 15, width: 15 }} />
                                    <Text style={{ color: "black", fontSize: 17, fontFamily: "Inter-Regular" }}>
                                        {(myBirthDate || routeDob) ?
                                            (<Text style={{ fontFamily: "Inter-Regular", fontSize: 15 }}>Birth Date: {formatDateTime(myBirthDate || routeDob)}</Text>)
                                            :
                                            (<Text style={{ fontFamily: "Inter-Regular", fontSize: 15 }}>Please choose Birth date</Text>)
                                        }
                                    </Text>
                                </View>
                                <Image source={downimg} style={{ height: 15, width: 15 }} />
                            </TouchableOpacity>

                            {birthModal && (
                                <DateTimePicker
                                    mode="date"
                                    value={myBirthDate || new Date()}
                                    onChange={handleBirthdateChange(setMyBirthDate, setBirthModal)}
                                    display="default"
                                />
                            )}

                            {openTimePicker && (
                                <DateTimePicker
                                    mode="time"
                                    value={myBirthDate || new Date()}
                                    onChange={handleBirthdateChange(setMyBirthDate, setOpenTimePicker, true)}
                                    display="default"
                                />
                            )}
                        </View>

                        {/* Marriage Date Section */}
                        <View style={{ gap: 5, marginTop: 10, justifyContent: "space-between" }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Marriage Date</Text>
                            <TouchableOpacity style={{ gap: 10, borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 8 }} onPress={() => setOpen(true)}>
                                <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginLeft: 5 }}>
                                    <Image source={calender} style={{ height: 15, width: 15 }} />
                                    <Text style={{ color: "black", fontSize: 17, fontFamily: "Inter-Regular" }}>
                                        {(myDateMarraige || routeMarriageDate) ?
                                            (<Text style={{ fontFamily: "Inter-Regular", fontSize: 15 }}>Marriage Date: {formatDate(myDateMarraige || routeMarriageDate)}</Text>)
                                            :
                                            (<Text style={{ fontFamily: "Inter-Regular" }}>Please choose marriage date</Text>)
                                        }
                                    </Text>
                                </View>
                                <Image source={downimg} style={{ height: 15, width: 15 }} />
                            </TouchableOpacity>

                            {open && (
                                <DateTimePicker
                                    mode="date"
                                    value={myDateMarraige || new Date()}
                                    onChange={handleDateChange(setmyDateMarraige, setOpen)}
                                    display="default"
                                    onDismiss={() => setMarriageModal(false)}
                                />
                            )}
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Mobile 2</Text>
                            <View style={{ flexDirection: "row", alignItems: "center", width: "100%", borderColor: "gray", borderWidth: 1, borderRadius: 5 }}>
                                <Text style={{ width: "15%", color: colorHead, fontSize: 17, textAlign: "center", fontFamily: "Inter-Regular" }}>+91 </Text>
                                <TextInput value={mobile2} placeholder='Enter Alternative Number' placeholderTextColor='gray' onChangeText={(num2) => setmobile2(num2)} keyboardType='numeric' maxLength={10} style={{ fontSize: 17, color: colorHead, width: "90%", paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                            </View>
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Mobile 3</Text>
                            <View style={{ flexDirection: "row", alignItems: "center", width: "100%", borderColor: "gray", borderWidth: 1, borderRadius: 5 }}>
                                <Text style={{ width: "15%", color: colorHead, fontSize: 17, textAlign: "center", fontFamily: "Inter-Regular" }}>+91 </Text>
                                <TextInput value={mobile3} placeholder='Enter Alternative Number' placeholderTextColor='gray' onChangeText={(num3) => setmobile3(num3)} keyboardType='numeric' maxLength={10} style={{ fontSize: 17, color: colorHead, width: "90%", paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                            </View>
                        </View>

                        <View style={{ gap: 10, marginTop: 10, justifyContent: "space-between" }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>State Name</Text>

                            <TouchableOpacity style={{ gap: 10, borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 5, paddingHorizontal: 5 }} onPress={() => setStateModal(true)}>
                                <Text style={{ color: "black", fontSize: 17, fontFamily: "Inter-Regular" }}>{state ? state : "Select State..."}</Text>
                                <Image source={downimg} style={{ height: 15, width: 15 }} />
                            </TouchableOpacity>
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Birth Place</Text>
                            <TextInput value={birthplace} placeholderTextColor={"gray"} placeholder='Enter Birth Place' onChangeText={(bp) => setBirthplace(bp)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 17, color: colorVal, borderRadius: 5, paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Residence Address</Text>
                            <TextInput value={residencialAddress1} placeholderTextColor={"gray"} placeholder='Enter Residence Address' onChangeText={(ra1) => setResidencialAddress1(ra1)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 17, color: colorVal, borderRadius: 5, paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                        </View>


                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Residence Landmark</Text>
                            <TextInput value={residenceLandmark} placeholderTextColor={"gray"} placeholder='LandMark' onChangeText={(rl) => setResidenceLandmark(rl)} style={{ borderColor: "gray", borderWidth: 1, borderRadius: 5, paddingVertical: 5, fontSize: 17, color: colorVal, fontFamily: "Inter-Regular" }} />
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Office Address</Text>
                            <TextInput value={officeAddress1} placeholderTextColor={"gray"} placeholder='Enter Office Address' onChangeText={(oa1) => setOfficeAddress1(oa1)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 17, color: colorVal, borderRadius: 5, paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Office LandMark</Text>
                            <TextInput value={officelandmark} placeholderTextColor={"gray"} placeholder='Enter Office Landmark' onChangeText={(oal) => setOfficeLandmark(oal)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 17, color: colorVal, borderRadius: 5, paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Native Address</Text>
                            <TextInput value={NativeAddress1} placeholderTextColor={"gray"} placeholder='Native Address' onChangeText={(na1) => setNativeAddress1(na1)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 17, color: colorVal, borderRadius: 5, paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Nanihal Surname</Text>
                            <TextInput value={nanihal} placeholderTextColor={"gray"} placeholder='Enter Nanihal (Meternal Surname)' onChangeText={(nani) => setNanihal(nani)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 17, color: colorHead, borderRadius: 5, paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                        </View>

                        <View style={{ justifyContent: "space-between" }}>
                            <Text style={{ color: 'black', fontSize: 18, fontFamily: "Inter-SemiBold" }}>Panth</Text>
                            <TouchableOpacity
                                style={{ gap: 10, borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 5, paddingHorizontal: 5 }}
                                onPress={() => setPanthModal(true)}
                            >
                                <Text style={{ color: "black", fontSize: 17, fontFamily: "Inter-Regular" }}>{panth ? panth : "Select Panth..."}</Text>
                                <Image source={downimg} style={{ height: 15, width: 15 }} />
                            </TouchableOpacity>
                        </View>

                        <View style={{ justifyContent: "space-between" }}>
                            <Text style={{ color: 'black', fontSize: 18, fontFamily: "Inter-SemiBold" }}>Guru</Text>
                            <TouchableOpacity
                                style={{ gap: 10, borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 5, paddingHorizontal: 5 }}
                                onPress={() => setGuruModal(true)}
                            >
                                <Text style={{ color: "black", fontSize: 17, fontFamily: "Inter-Regular" }}>{guru ? guru : "Select Guru..."}</Text>
                                <Image source={downimg} style={{ height: 15, width: 15 }} />
                            </TouchableOpacity>
                        </View>

                        <Text style={{ color: colorHead, fontSize: 20, fontFamily: "Inter-SemiBold", textAlign: 'center', marginTop: 10 }}>Social Details</Text>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Email ID</Text>
                            <TextInput value={email} placeholderTextColor={"gray"} placeholder='Enter Email Address' onChangeText={(mail) => setemail(mail)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 17, color: colorHead, borderRadius: 5, paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                        </View>

                        <View>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Website</Text>
                            <TextInput value={website} placeholderTextColor={"gray"} placeholder="Enter Website (e.g www.abc.com)" onChangeText={(web) => setWebsite(web)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 17, color: colorHead, borderRadius: 5, paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                        </View>


                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Youtube Link</Text>
                            <TextInput value={youtubelink} placeholderTextColor={"gray"} placeholder='e.g Youtube Link' onChangeText={(wl) => setYoutubelink(wl)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 17, color: colorHead, borderRadius: 5, paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Instagram Link</Text>
                            <TextInput value={instagramlink} placeholderTextColor={"gray"} placeholder='e.g Instagram Link' onChangeText={(il) => setInstagramlink(il)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 17, color: colorHead, borderRadius: 5, paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                        </View>

                        <View style={{ marginTop: 10 }}>
                            <Text style={{ color: colorHead, fontSize: 18, fontFamily: "Inter-SemiBold" }}>Facebook Link</Text>
                            <TextInput value={facebooklink} placeholderTextColor={"gray"} placeholder='e.g Facebook Link' onChangeText={(fb) => setFacebooklink(fb)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 17, color: colorHead, borderRadius: 5, paddingVertical: 5, fontFamily: "Inter-Regular" }} />
                        </View>

                    </View>


                    <Modal
                        animationType="slide"
                        transparent={true}
                        visible={bloodGroupModal}
                        onRequestClose={() => { setBloodGroupModal(!bloodGroupModal) }}>
                        <View style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1 }}>
                            <TouchableOpacity activeOpacity={1} style={{ flex: 1, justifyContent: "flex-end", alignItems: "center", backgroundColor: "rgba(0,0,0,0.7)" }}>
                                <View style={{ alignItems: "flex-end", width: "90%", marginBottom: 10 }}>
                                    <TouchableOpacity onPress={() => setBloodGroupModal(false)} >
                                        <Image source={closelogo} style={{ height: 30, width: 30 }} />
                                    </TouchableOpacity>
                                </View>
                                <View style={{ borderColor: "gray", borderWidth: 1, height: 350, width: "90%", backgroundColor: "white", paddingVertical: 10, borderRadius: 5 }}>
                                    <FlatList
                                        data={bloodGroupList}
                                        renderItem={({ item, index }) => (
                                            <TouchableOpacity style={{ paddingLeft: 20, width: "100%", alignSelf: "center", height: 50, borderBottomWidth: 1, justifyContent: "center", backgroundColor: bloodGroup == item.group ? "#e35b13" : "white", borderBlockColor: "#DBDDE0" }} onPress={() => { setBloodGroup(item.group); setBloodGroupModal(!bloodGroupModal); }}>
                                                <View>
                                                    <Text style={{ color: bloodGroup == item.group ? "white" : "black", fontSize: 18, paddingLeft: 10, fontFamily: "Inter-Regular" }}>{item.group}</Text>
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
                        visible={maritalstatusModal}
                        onRequestClose={() => { setmaritalStatusModal(!maritalstatusModal) }}>
                        <View style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1 }}>
                            <TouchableOpacity activeOpacity={1} style={{ flex: 1, justifyContent: "flex-end", alignItems: "center", backgroundColor: "rgba(0,0,0,0.7)" }}>
                                <View style={{ alignItems: "flex-end", width: "90%", marginBottom: 10 }}>
                                    <TouchableOpacity onPress={() => setmaritalStatusModal(false)} >
                                        <Image source={closelogo} style={{ height: 30, width: 30 }} />
                                    </TouchableOpacity>
                                </View>
                                <View style={{ borderColor: "gray", borderWidth: 1, height: 350, width: "90%", backgroundColor: "white", paddingVertical: 10, borderRadius: 5 }}>
                                    <FlatList
                                        data={maritalStatusList}
                                        renderItem={({ item, index }) => (
                                            <TouchableOpacity style={{ paddingLeft: 20, width: "100%", alignSelf: "center", height: 50, borderBottomWidth: 1, justifyContent: "center", backgroundColor: maritalStatus == item.Status ? "#e35b13" : "white", borderBlockColor: "#DBDDE0" }} onPress={() => { setMaritalStatus(item.Status); setmaritalStatusModal(!maritalstatusModal); }}>
                                                <View>
                                                    <Text style={{ color: maritalStatus == item.Status ? "white" : "black", fontSize: 18, paddingLeft: 10, fontFamily: "Inter-Regular" }}>{item.Status}</Text>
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
                        visible={stateModal}
                        onRequestClose={() => { setStateModal(!stateModal) }}>
                        <View style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1 }}>
                            <TouchableOpacity activeOpacity={1} style={{ flex: 1, justifyContent: "flex-end", alignItems: "center", backgroundColor: "rgba(0,0,0,0.7)" }}>
                                <View style={{ alignItems: "flex-end", width: "90%", marginBottom: 10 }}>
                                    <TouchableOpacity onPress={() => setStateModal(false)} >
                                        <Image source={closelogo} style={{ height: 30, width: 30 }} />
                                    </TouchableOpacity>
                                </View>

                                <View style={{ borderColor: "gray", borderWidth: 1, height: 350, width: "90%", backgroundColor: "white", paddingVertical: 10, borderRadius: 5 }}>

                                    <View style={{ width: "90%", alignSelf: "center", marginBottom: 10 }}>
                                        <TextInput onChangeText={(txt) => setstatesearchText(txt)} placeholder='Search State' placeholderTextColor={"white"} style={{ fontSize: 18, color: "white", borderRadius: 20, borderColor: "white", borderWidth: 1, marginTop: 10, backgroundColor: "#e35b13", fontWeight: "800", paddingLeft: 20, fontFamily: "Inter-Regular" }} />
                                    </View>

                                    <FlatList
                                        data={statedatatoShow}
                                        renderItem={({ item, index }) => (
                                            <TouchableOpacity style={{ paddingLeft: 20, width: "100%", alignSelf: "center", height: 50, borderBottomWidth: 1, justifyContent: "center", backgroundColor: state == item.state ? "#e35b13" : "white", borderBlockColor: "#DBDDE0" }} onPress={() => { setState(item.state); setStateModal(!stateModal); setstatesearchText(null) }}>
                                                <View>
                                                    <Text style={{ color: state == item.state ? "white" : "black", fontSize: 18, paddingLeft: 10, fontFamily: "Inter-Regular" }}>{item.state}</Text>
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
                                        <TextInput onChangeText={(txt) => setsearchText(txt)} placeholder='Search City' placeholderTextColor={"white"} style={{ fontSize: 18, color: "white", borderRadius: 20, borderColor: "white", borderWidth: 1, marginTop: 10, backgroundColor: "#e35b13", fontWeight: "800", paddingLeft: 20 }} />
                                    </View>

                                    <FlatList
                                        data={datatoShow}
                                        renderItem={({ item, index }) => (
                                            <TouchableOpacity style={{ paddingLeft: 20, width: "100%", alignSelf: "center", height: 50, borderBottomWidth: 1, justifyContent: "center", backgroundColor: city == item.City ? "#e35b13" : "white", borderBlockColor: "#DBDDE0", fontFamily: "Inter-Regular" }} onPress={() => { setcity(item.City); setCityModal(!cityModal); setsearchText(null) }}>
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
                                        <TextInput onChangeText={(txt) => setNativeSearch(txt)} placeholder='Search City' placeholderTextColor={"white"} style={{ fontSize: 18, color: "white", borderRadius: 20, borderColor: "white", borderWidth: 1, marginTop: 10, backgroundColor: "#e35b13", fontWeight: "800", paddingLeft: 20, fontFamily: "Inter-Regular" }} />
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

                    {/* guru model */}
                    <Modal
                        animationType="slide"
                        transparent={true}
                        visible={guruModal}
                        onRequestClose={() => { setGuruModal(!guruModal); }}
                    >
                        <View style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1 }}>
                            <TouchableOpacity activeOpacity={1} style={{ flex: 1, justifyContent: "flex-end", alignItems: "center", backgroundColor: "rgba(0,0,0,0.7)" }}>
                                <View style={{ alignItems: "flex-end", width: "90%", marginBottom: 10 }}>
                                    <TouchableOpacity onPress={() => setGuruModal(false)}>
                                        <Image source={closelogo} style={{ height: 30, width: 30 }} />
                                    </TouchableOpacity>
                                </View>
                                <View style={{ borderColor: "gray", borderWidth: 1, height: 350, width: "90%", backgroundColor: "white", paddingVertical: 10, borderRadius: 5 }}>
                                    <View style={{ width: "90%", alignSelf: "center", marginBottom: 10 }}>
                                        <TextInput
                                            onChangeText={(txt) => setGuruSearchText(txt)}
                                            placeholder='Search Guru'
                                            placeholderTextColor={"white"}
                                            style={{ fontSize: 18, color: "white", borderRadius: 20, borderColor: "white", borderWidth: 1, marginTop: 10, backgroundColor: "#e35b13", fontWeight: "800", paddingLeft: 20, fontFamily: "Inter-Regular" }}
                                        />
                                    </View>
                                    <FlatList
                                        data={!guruSearchText ? gurus : gurus.filter(guru => guru.guru_name.toLowerCase().includes(guruSearchText.toLowerCase()))}
                                        renderItem={({ item }) => (
                                            <TouchableOpacity
                                                style={{ paddingLeft: 20, width: "100%", alignSelf: "center", height: 50, borderBottomWidth: 1, justifyContent: "center", backgroundColor: guru === item.guru_name ? "#e35b13" : "white", borderBlockColor: "#DBDDE0" }}
                                                onPress={() => { setGuru(item.guru_name); setGuruModal(false); setGuruSearchText(''); }}
                                            >
                                                <View>
                                                    <Text style={{ color: guru === item.guru_name ? "white" : "black", fontSize: 18, paddingLeft: 10, fontFamily: "Inter-Regular" }}>{item.guru_name}</Text>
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
                        visible={panthModal}
                        onRequestClose={() => { setPanthModal(!panthModal); }}
                    >
                        <View style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1 }}>
                            <TouchableOpacity activeOpacity={1} style={{ flex: 1, justifyContent: "flex-end", alignItems: "center", backgroundColor: "rgba(0,0,0,0.7)" }}>
                                <View style={{ alignItems: "flex-end", width: "90%", marginBottom: 10 }}>
                                    <TouchableOpacity onPress={() => setPanthModal(false)}>
                                        <Image source={closelogo} style={{ height: 30, width: 30 }} />
                                    </TouchableOpacity>
                                </View>
                                <View style={{ borderColor: "gray", borderWidth: 1, height: 350, width: "90%", backgroundColor: "white", paddingVertical: 10, borderRadius: 5 }}>
                                    <View style={{ width: "90%", alignSelf: "center", marginBottom: 10 }}>
                                        <TextInput
                                            onChangeText={(txt) => setPanthSearchText(txt)}
                                            placeholder='Search Panth'
                                            placeholderTextColor={"white"}
                                            style={{ fontSize: 18, color: "white", borderRadius: 20, borderColor: "white", borderWidth: 1, marginTop: 10, backgroundColor: "#e35b13", fontWeight: "800", paddingLeft: 20, fontFamily: "Inter-Regular" }}
                                        />
                                    </View>
                                    <FlatList
                                        data={!panthSearchText ? panths : panths.filter(panth => panth.panth_name.toLowerCase().includes(panthSearchText.toLowerCase()))}
                                        renderItem={({ item }) => (
                                            <TouchableOpacity
                                                style={{ paddingLeft: 20, width: "100%", alignSelf: "center", height: 50, borderBottomWidth: 1, justifyContent: "center", backgroundColor: panth === item.panth_name ? "#e35b13" : "white", borderBlockColor: "#DBDDE0" }}
                                                onPress={() => { setPanth(item.panth_name); setPanthModal(false); setPanthSearchText(''); }}
                                            >
                                                <View>
                                                    <Text style={{ color: panth === item.panth_name ? "white" : "black", fontSize: 18, paddingLeft: 10, fontFamily: "Inter-Regular" }}>{item.panth_name}</Text>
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
        </KeyboardAvoidingView>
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

export default EditProfile