import { View, Text, ScrollView, TextInput, Button, TouchableOpacity, Modal, StyleSheet, FlatList, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header2 from '../../Common/Header2'
import DateTimePicker from '@react-native-community/datetimepicker'
import { useNavigation, useRoute } from '@react-navigation/native';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';

const Registration2 = () => {
    const colorHead = "black";
    const colorVal = "gray";
    const route = useRoute();
    const navigation = useNavigation();
    const [myDateMarraige, setmyDateMarraige] = useState(new Date())
    const [datechecker, setdatechecker] = useState(false);
    const calender = require("../../../assets/calendar.png");
    const closelogo = require("../../../assets/close.png");
    const [open, setOpen] = useState(false)
    const [nanihal, setNanihal] = useState(null)
    const [qualification, setQualification] = useState(null);
    const [profession, setProfession] = useState(null);
    const [stateModal, setStateModal] = useState(null);
    const [state, setState] = useState("Select State")
    const stateList = [{ "state": "Gujarat" }, { "state": "Rajasthan" }]

    const [professionModal, setProfessionModal] = useState(false);
    const [professions, setProfessions] = useState([]);
    const [professionSearchText, setProfessionSearchText] = useState('');

    const [birthplace, setBirthplace] = useState(null);
    const [mobile2, setmobile2] = useState(null);
    const [mobile3, setmobile3] = useState(null);
    const [email, setemail] = useState(null);
    const [website, setWebsite] = useState(null)
    const [socialConnection, setSocialConnection] = useState(null);
    const [officeAddress1, setOfficeAddress1] = useState(null);
    const [officelandmark, setOfficeLandmark] = useState(null);
    const [residencialAddress1, setResidencialAddress1] = useState(null);
    const [residenceLandmark, setResidenceLandmark] = useState(null);
    const [guru, setGuru] = useState(null);
    const [panth, setPanth] = useState(null);
    const [guruModal, setGuruModal] = useState([]);
    const [gurus, setGurus] = useState([]);
    const [guruSearchText, setGuruSearchText] = useState('');
    const [filteredGurus, setFilteredGurus] = useState(gurus);
    const [panthSearchText, setPanthSearchText] = useState('');
    const [filteredpanth, setFilteredPanths] = useState(panths);
    const [panthModal, setPanthModal] = useState([]);
    const [panths, setPanths] = useState([]);
    const [youtubelink, setYoutubelink] = useState(null);
    const [instagramlink, setInstagramlink] = useState(null);
    const [facebooklink, setFacebooklink] = useState(null);
    const id = route.params.id;
    const downimg = require("../../../assets/downarrow.png");

    const moveToHome = async () => {
        navigation.reset({
            index: 0,
            routes: [{ name: 'MyApp' }],
        });
    }

    const [gender, setGender] = useState(null);
    const [doner, setdoner] = useState(null);

    const [maritalstatusModal, setmaritalStatusModal] = useState(false);
    const [maritalStatus, setMaritalStatus] = useState(null);
    const maritalStatusList = [{ "Status": "Married" }, { "Status": "Single" }]


    const [bloodGroupModal, setBloodGroupModal] = useState(false);
    const [bloodGroup, setBloodGroup] = useState()
    const bloodGroupList = [{ "group": "A+" }, { "group": "A-" }, { "group": "B+" }, { "group": "B-" }, { "group": "AB+" }, { "group": "AB-" }, { "group": "O+" }, { "group": "O-" }]



    const [myBirthDate, setMyBirthDate] = useState(new Date());
    const [birthModal, setBirthModal] = useState(false);
    const [birthdatechecker, setbirthdatechecker] = useState(false);

    const fetchProfessionList = async () => {
        try {
            const response = await fetch(API_ENDPOINTS.PROFESSION_LIST_PROFILE, {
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

    const UpdateUserDetail = async () => {
        const response = await fetch(API_ENDPOINTS.SECOND_REGISTRATION, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                member_id: id,
                member_gender: gender,
                member_mobile_no2: mobile2,
                member_mobile_no3: mobile3,
                member_blood_group: bloodGroup,
                member_address: residencialAddress1,
                member_state_name: state,
                member_marital_status: maritalStatus,
                member_education: qualification,
                member_marrige_date: datechecker ? myDateMarraige : null,
                member_nanihal: nanihal,
                member_profession: profession,
                member_ofiice_address: officeAddress1,
                member_office_landmark: officelandmark,
                member_email_id: email,
                member_place_landmark: residenceLandmark,
                member_dob: birthdatechecker ? myBirthDate : null,
                member_website: website,
                member_social_link: socialConnection,
                member_panth: panth,
                member_guru: guru,
                member_youtube_link: youtubelink,
                member_instagram_link: instagramlink,
                member_facebook_link: facebooklink,
                member_blood_donor: doner,
                member_birth_place: birthplace
            }),
        });
        const result = await response.json();
        if (result.code == "200") {
            moveToHome();
        }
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

    useEffect(() => {
        fetchgurulist();
        fetchpanthlist();
        fetchProfessionList();
    }, []);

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

    useEffect(() => {
        if (!guruSearchText) {
            setFilteredGurus(gurus);
        } else {
            const filtered = gurus.filter(guru =>
                guru.guru_name.toLowerCase().includes(guruSearchText.toLowerCase())
            );
            setFilteredGurus(filtered);
        }
    }, [guruSearchText]);


    useEffect(() => {
        if (!panthSearchText) {
            setFilteredPanths(panths);
        } else {
            const filtered = panths.filter(panth =>
                panth.panth_name.toLowerCase().includes(panthSearchText.toLowerCase())
            );
            setFilteredPanths(filtered);
        }
    }, [panthSearchText]);

    const handleDateChange = (setter, setModal) => (event, date) => {
        setModal(false); // Close the picker
        if (date) {
            setter(date); // Update the date state
        }
    };

    const formatDate = (date) => {
        if (!date) return 'Please choose date';
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };

    return (
        <View>
            <Header2 />
            <ScrollView>
                <View style={{ alignItems: "flex-end", paddingHorizontal: 10, paddingVertical: 5 }}><TouchableOpacity onPress={moveToHome} style={{ paddingHorizontal: 12, paddingVertical: 6, backgroundColor: "#e35b13", borderRadius: 5 }}><Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>Skip</Text></TouchableOpacity></View>

                <View style={{ padding: 15, backgroundColor: "white", width: "95%", alignSelf: "center", borderRadius: 5, gap: 5 }}>


                    <View style={{ marginTop: 10 }}>
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Gender</Text>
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
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Blood Donor</Text>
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
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Marital Status</Text>
                        <View>
                            <TouchableOpacity onPress={() => setmaritalStatusModal(true)} style={{ borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 5 }}>
                                <Text style={{ color: 'gray', fontSize: 15, fontFamily: "Inter-Medium" }}>{maritalStatus ? maritalStatus : "Select Marital Status"}</Text>
                                <Image source={downimg} style={{ height: 15, width: 15 }} />
                            </TouchableOpacity>
                        </View>
                    </View>


                    <View style={{ marginTop: 10 }}>
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Blood Group</Text>
                        <View>
                            <TouchableOpacity onPress={() => setBloodGroupModal(true)} style={{ borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", alignItems: "center", color: colorHead, borderRadius: 5, paddingHorizontal: 5, paddingVertical: 5 }}>
                                <Text style={{ color: 'gray', fontSize: 15, fontFamily: "Inter-Medium" }}>{bloodGroup ? bloodGroup : "Select Blood Group"}</Text>
                                <Image source={downimg} style={{ height: 15, width: 15 }} />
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
                                        (<Text style={{ fontFamily: "Inter-Regular" }}>Birth Date: {formatDate(myBirthDate || routeDob)}</Text>)
                                        :
                                        (<Text style={{ fontFamily: "Inter-Regular" }}>Please choose Birth date</Text>)
                                    }
                                </Text>
                            </View>
                            <Image source={downimg} style={{ height: 15, width: 15 }} />
                        </TouchableOpacity>

                        {birthModal && (
                            <DateTimePicker
                                mode="date"
                                value={myBirthDate || new Date()}
                                onChange={handleDateChange(setMyBirthDate, setBirthModal)}
                                display="default"
                            />
                        )}
                    </View>


                    <View style={{ marginTop: 5 }}>
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Qualification</Text>
                        <TextInput placeholder='Enter Qualification' placeholderTextColor={"gray"} onChangeText={(qual) => setQualification(qual)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 15, color: colorHead, borderRadius: 5, paddingHorizontal: 5, paddingVertical: 0, fontFamily: "Inter-Regular" }} />
                    </View>

                    {/* Profession - Single Line */}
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
                            />
                        )}
                    </View>


                    <View style={{ marginTop: 5 }}>
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Mobile 2</Text>
                        <View style={{ flexDirection: "row", alignItems: "center", width: "100%", borderColor: "gray", borderWidth: 1, borderRadius: 5 }}>
                            <Text style={{ width: "15%", color: colorHead, fontSize: 15, textAlign: "center", fontFamily: "Inter-Regular" }}>+91 </Text>
                            <TextInput placeholderTextColor={"gray"} placeholder='Alternate mobile number' onChangeText={(num2) => setmobile2(num2)} keyboardType='numeric' style={{ fontSize: 15, color: colorHead, width: "90%", paddingHorizontal: 5, paddingVertical: 0, fontFamily: "Inter-Regular" }} />
                        </View>
                    </View>

                    <View style={{ marginTop: 5 }}>
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Mobile 3</Text>
                        <View style={{ flexDirection: "row", alignItems: "center", width: "100%", borderColor: "gray", borderWidth: 1, borderRadius: 5 }}>
                            <Text style={{ width: "15%", color: colorHead, fontSize: 15, textAlign: "center", fontFamily: "Inter-Regular" }}>+91 </Text>
                            <TextInput placeholderTextColor={"gray"} placeholder='Alternate mobile number' onChangeText={(num3) => setmobile3(num3)} keyboardType='numeric' style={{ fontSize: 15, color: colorHead, width: "90%", paddingHorizontal: 5, paddingVertical: 0, fontFamily: "Inter-Regular" }} />
                        </View>
                    </View>

                    <View style={{ marginTop: 5 }}>
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Email ID</Text>
                        <TextInput placeholder='Enter Email Address' placeholderTextColor={"gray"} onChangeText={(mail) => setemail(mail)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 15, color: colorHead, borderRadius: 5, paddingHorizontal: 5, paddingVertical: 0, fontFamily: "Inter-Regular" }} />
                    </View>

                    <View style={{ marginTop: 5 }}>
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>State Name</Text>

                        <TouchableOpacity style={{ gap: 10, borderRadius: 5, flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderWidth: 1, borderColor: "gray", alignItems: "center", paddingHorizontal: 5, padding: 5, paddingRight: 20, paddingVertical: 5, fontFamily: "Inter-Regular" }} onPress={() => setStateModal(true)}>
                            <Text style={{ color: "black", fontSize: 15, fontFamily: "Inter-Regular" }}>{state}</Text>
                            <Image source={downimg} style={{ height: 15, width: 15 }} />

                        </TouchableOpacity>
                    </View>

                    <View style={{ marginTop: 5 }}>
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Birth Place</Text>
                        <TextInput placeholder='Enter Birth Place' placeholderTextColor={"gray"} onChangeText={(bp) => setBirthplace(bp)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 15, color: colorVal, borderRadius: 5, paddingHorizontal: 5, paddingVertical: 0, fontFamily: "Inter-Regular" }} />
                    </View>

                    <View style={{ marginTop: 5 }}>
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Residence Address</Text>
                        <TextInput placeholder='Enter Residence Address' placeholderTextColor={"gray"} onChangeText={(ra1) => setResidencialAddress1(ra1)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 15, color: colorVal, borderRadius: 5, paddingHorizontal: 5, paddingVertical: 0, fontFamily: "Inter-Regular" }} />
                    </View>


                    <View style={{ marginTop: 5 }}>
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Residence Landmark</Text>
                        <TextInput placeholder='LandMark' placeholderTextColor={"gray"} onChangeText={(rl) => setResidenceLandmark(rl)} style={{ borderColor: "gray", borderWidth: 1, borderRadius: 5, paddingHorizontal: 5, paddingVertical: 0, fontSize: 15, color: colorVal, fontFamily: "Inter-Regular" }} />
                    </View>

                    <View style={{ marginTop: 5 }}>
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Office Address</Text>
                        <TextInput placeholder='Enter Office Address' placeholderTextColor={"gray"} onChangeText={(oa1) => setOfficeAddress1(oa1)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 15, color: colorVal, borderRadius: 5, paddingHorizontal: 5, paddingVertical: 0, fontFamily: "Inter-Regular" }} />
                    </View>

                    <View style={{ marginTop: 5 }}>
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Office Landmark</Text>
                        <TextInput placeholder='Enter Office Landmark' placeholderTextColor={"gray"} onChangeText={(ol) => setOfficeLandmark(ol)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 15, color: colorVal, borderRadius: 5, paddingHorizontal: 5, paddingVertical: 0, fontFamily: "Inter-Regular" }} />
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

                    <View style={{ marginTop: 5 }}>
                        <Text style={{ color: colorHead, fontSize: 18, fontFamily: 'Inter-Medium' }}>Website</Text>
                        <TextInput placeholder="Enter Website (e.g www.abc.com)" placeholderTextColor={"gray"} onChangeText={(web) => setWebsite(web)} style={{ borderColor: "gray", borderWidth: 1, fontSize: 15, color: colorHead, borderRadius: 5, paddingHorizontal: 5, paddingVertical: 0, fontFamily: "Inter-Regular" }} />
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

                    <View style={{ alignItems: "center", marginTop: 10, marginBottom: 100 }}>
                        <TouchableOpacity onPress={UpdateUserDetail} style={{ paddingHorizontal: 15, paddingVertical: 5, borderRadius: 5, backgroundColor: "#e35b13", alignItems: "center" }}><Text style={{ color: "white", fontSize: 20, fontFamily: "Inter-SemiBold" }}>Save</Text></TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            <Modal
                animationType="slide"
                transparent={true}
                visible={stateModal}
                onRequestClose={() => { setStateModal(!stateModal) }}>
                <View style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1 }}>

                    <TouchableOpacity activeOpacity={1} onPress={() => setStateModal(false)} style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.7)" }}>
                        <View style={style.optionvalue}>
                            <View style={[style.listVal, { borderBlockColor: "black", borderBottomWidth: 2 }]}>
                                <Text style={{ color: "black", fontSize: 20, paddingLeft: 10, fontFamily: "Inter-SemiBold" }}>Select State</Text>
                            </View>
                            <FlatList
                                data={stateList}
                                renderItem={({ item, index }) => (
                                    <TouchableOpacity style={style.listVal} onPress={() => { setState(item.state); setStateModal(!stateModal) }}>
                                        <View>
                                            <Text style={{ color: "gray", fontSize: 18, paddingLeft: 10, fontFamily: "Inter-Regular" }}>{item.state}</Text>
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
            common modal nahi modal banao okay fast
        </View>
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
        height: 300,
        backgroundColor: "white",
        width: "90%",
        alignSelf: "center",
        borderRadius: 5,
        alignSelf: "center",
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

export default Registration2