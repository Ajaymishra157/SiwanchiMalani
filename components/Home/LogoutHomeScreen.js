import { View, Text, Image, TextInput, ScrollView, TouchableOpacity, Modal, KeyboardAvoidingView, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SearchBar from '../Common/SearchBar';
import SmsRetriever from 'react-native-sms-retriever';
import Header2 from '../Common/Header2';
import { API_ENDPOINTS } from '../Constant/ApiConstant';


const LogoutHomeScreen = () => {
    const searchlogo = require("../../assets/search.png");
    const [otpModal, setOtpModal] = useState(false);
    const [mobileno, setMobileNo] = useState(null);
    const [otp, setOtp] = useState(null);
    const [myOTP, setMyOTP] = useState(null);
    const [loader, setloader] = useState(false);
    const newslogo = require("../../assets/news.png");
    const gallerylogo = require("../../assets/gallery.png");
    const emergencylogo = require("../../assets/emergency.png");
    const ourteamlogo = require("../../assets/our_team.png");
    const aboutuslogo = require("../../assets/about_us.png");
    const matrimoniallogo = require("../../assets/matrimonial.png");
    const joblogo = require("../../assets/job.png");
    const memberlistlogo = require("../../assets/member_list.png");
    const advancesearchlogo = require("../../assets/advance_search.png");
    const [invalidOTP, setInvalidOTP] = useState(false);
    const [invalidMob, setinvalidMob] = useState(false);
    const navigation = useNavigation();


    const mobilenumbervalidator = () => {
        if (mobileno && mobileno.length == 10) {
            mobileNumberSender()
        }
        else {
            setinvalidMob(true)
        }
    };

    // useEffect(() => {
    //     onPhoneNumberPressed(); // Automatically trigger SMS Retriever when the screen mounts
    // }, []);

    // const onPhoneNumberPressed = async () => {
    //     try {
    //         const phoneNumber = await SmsRetriever.requestPhoneNumber(); // Trigger SMS Retriever
    //         console.log(phoneNumber);
    //         if (phoneNumber) {
    //             const extractedNumber = phoneNumber.replace('+91', '').trim(); // Extract number
    //             setMobileNo(extractedNumber); // Set the extracted number to the input
    //         }
    //     } catch (error) {
    //         console.log(JSON.stringify(error));
    //     }
    // };

    const mobileNumberSender = async () => {
        if (mobileno) {
            setloader(true);
            setinvalidMob(false);
            const response = await fetch(API_ENDPOINTS.LOGIN_MOBILE, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ member_mobile_no1: mobileno }),
            });
            const result = await response.json();
            if (result.code == "200" || result.code == "201") {
                setMyOTP(result.Payload.member_otp);
                setloader(false);
                setOtpModal(true);
            }
            else {
                setloader(false);

            }
        }
        else {
            setinvalidMob(true)
        }
    }

    const otpVerifier = async () => {
        setloader(true);

        if (otp) {
            const response = await fetch(API_ENDPOINTS.OTP_VERIFY, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ member_mobile_no1: mobileno, member_otp: otp }),
            });
            const result = await response.json();
            if (result.code == "200") {
                setloader(false);
                setInvalidOTP(false);
                setOtpModal(false);
                setMobileNo(null);
                const userId = result.Payload.id;

                navigation.navigate("Registration", { id: userId });
            }
            else if (result.code == "201") {
                setloader(false);
                setInvalidOTP(false);
                setOtpModal(false);
                setMobileNo(null);
                const userId = result.Payload.id;
                await AsyncStorage.setItem("isUserLoggedIN", "Yes");
                await AsyncStorage.setItem("userId", userId);

                navigation.reset({
                    index: 0,
                    routes: [{ name: 'MyApp' }],
                });

            }
            else {
                setloader(false);
                setInvalidOTP(true);
            }
        }
        else {
            setloader(false);
            setInvalidOTP(true);
        }
    }

    return (
        <View style={{ flex: 1, backgroundColor: "white" }}>
            <Header2 />
            <SearchBar placeholder="Search Members" img={searchlogo} />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView>
                    <View style={{ gap: 15, marginTop: 10 }}>
                        <View style={{ flexDirection: "row", width: "100%", alignSelf: "center" }}>
                            <View style={{ width: "33%", justifyContent: "flex-end" }}>
                                {/* <TouchableOpacity onPress={() => navigation.navigate("Registration", { id: 5 })} style={{ alignItems: "center", gap: 5 }}> */}
                                <TouchableOpacity onPress={() => navigation.navigate("Navigation_News")} style={{ alignItems: "center", gap: 5 }}>
                                    <Image source={newslogo} style={{ height: 45, width: 45 }} /><Text style={{ color: "gray", fontSize: 14, fontFamily: 'Inter-Medium' }}>NEWS</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={{ width: "33%", justifyContent: "flex-end" }}>
                                <TouchableOpacity style={{ alignItems: "center", gap: 5 }} onPress={() => navigation.navigate("NavigationGallery")}><Image source={gallerylogo} style={{ height: 45, width: 45 }} /><Text style={{ color: "gray", fontSize: 14, fontFamily: 'Inter-Medium' }}>GALLERY</Text></TouchableOpacity>
                            </View>

                            <View style={{ width: "33%", justifyContent: "flex-end" }}>
                                <TouchableOpacity style={{ alignItems: "center", gap: 5 }} onPress={() => navigation.navigate("Navigation_Emergency")}>
                                    <Image source={emergencylogo} style={{ height: 45, width: 45 }} /><Text style={{ color: "gray", fontSize: 14, fontFamily: 'Inter-Medium' }}>HELPLINE</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={{ flexDirection: "row", width: "100%", alignSelf: "center" }}>
                            <View style={{ width: "33%", justifyContent: "flex-end" }}>
                                <TouchableOpacity style={{ alignItems: "center", gap: 5 }} onPress={() => navigation.navigate("NavigationOurTeam")}>
                                    <Image source={ourteamlogo} style={{ height: 45, width: 45 }} /><Text style={{ color: "gray", fontSize: 14, fontFamily: 'Inter-Medium' }}>OUR TEAM</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={{ width: "33%", justifyContent: "flex-end" }}>
                                <TouchableOpacity style={{ alignItems: "center", gap: 5 }}>
                                    <Image source={aboutuslogo} style={{ height: 50, width: 49 }} /><Text style={{ color: "gray", fontSize: 14, fontFamily: 'Inter-Medium' }}>ABOUT US</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={{ width: "33%", justifyContent: "flex-end" }}>
                                <TouchableOpacity style={{ alignItems: "center", gap: 5 }}>
                                    <Image source={matrimoniallogo} style={{ height: 45, width: 45 }} />
                                    <Text style={{ color: "gray", fontSize: 14, fontFamily: 'Inter-Medium' }}>MATRIMONIAL</Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                        <View style={{ flexDirection: "row", width: "100%", alignSelf: "center" }}>

                            <View style={{ width: "33%", justifyContent: "flex-end" }}>
                                <TouchableOpacity style={{ alignItems: "center", gap: 5, }}>
                                    <Image source={joblogo} style={{ height: 45, width: 45 }} />
                                    <Text style={{ color: "gray", fontSize: 14, fontFamily: 'Inter-Medium' }}>JOB</Text>
                                </TouchableOpacity>
                            </View>


                            <View style={{ width: "33%" }}>
                                <TouchableOpacity style={{ alignItems: "center", gap: 5 }} onPress={() => navigation.navigate("Navigation_MemberList")}>
                                    <Image source={memberlistlogo} style={{ height: 45, width: 30 }} /><Text style={{ color: "gray", fontSize: 14, fontFamily: 'Inter-Medium' }}>MEMBER LIST</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={{ width: "33%" }}>
                                <TouchableOpacity style={{ alignItems: "center", gap: 5 }}>
                                    <Image source={advancesearchlogo} style={{ height: 35, width: 35 }} />
                                    <View style={{ alignItems: "center" }}>
                                        <Text style={{ color: "gray", fontSize: 14, fontFamily: 'Inter-Medium' }}>ADVANCE</Text>
                                        <Text style={{ color: "gray", fontSize: 14, fontFamily: 'Inter-Medium' }}>SEARCH</Text>
                                    </View>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </ScrollView>



                <View style={{ backgroundColor: "white", margin: 10, paddingHorizontal: 20, shadowColor: "black", shadowOffset: 5, elevation: 8, width: "90%", alignSelf: "center", marginTop: 10, paddingVertical: 25, borderRadius: 5, marginBottom: 20 }}>
                    <View style={{ flexDirection: "row", borderRadius: 5, borderColor: "black", borderWidth: 2, }}>
                        <View style={{ borderRightColor: "black", borderRightWidth: 2, justifyContent: "center", paddingHorizontal: 8, paddingVertical: 5 }}><Text style={{ padding: 5, fontSize: 17, color: "black", fontFamily: 'Inter-Bold' }}>+91</Text></View>
                        <View><TextInput value={mobileno} onChangeText={(mob) => setMobileNo(mob)} keyboardType="numeric" placeholder='Enter Mobile No' placeholderTextColor={"gray"} style={{ marginLeft: 5, color: "black", fontSize: 14, fontFamily: 'Inter-Medium', width: "190%" }} maxLength={10} /></View>
                    </View>
                    {invalidMob ? <View><Text style={{ color: "red", fontSize: 13, fontFamily: 'Inter-Regular' }}>Invalid Mobile Number</Text></View> : <></>}

                    <View style={{ marginHorizontal: 35, marginTop: 35 }}><TouchableOpacity onPress={mobilenumbervalidator} style={{ backgroundColor: "#0F71BA", paddingHorizontal: 20, paddingVertical: 10, borderRadius: 7 }}>
                        <Text style={{ fontSize: 14, color: "white", textAlign: "center", fontFamily: 'Inter-SemiBold' }}>Login With OTP</Text>
                    </TouchableOpacity>

                    </View>
                </View>


            </KeyboardAvoidingView>

            {loader ? (
                <View style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <ActivityIndicator size="large" color="red" animating={loader} />
                </View>
            ) : <></>}

            <Modal
                animationType="slide"
                transparent={true}
                visible={otpModal}
                onRequestClose={() => { setOtpModal(false) }}>
                <View style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1, justifyContent: "center", alignItems: "center" }}>
                    <View style={{ width: "80%", backgroundColor: "white", paddingHorizontal: 20, paddingVertical: 20, borderRadius: 5 }}>
                        <Text style={{ color: "black", fontSize: 20, fontFamily: "Inter-Bold", fontFamily: 'Inter-Regular' }}>Enter OTP {myOTP} </Text>
                        {
                            invalidOTP ? <View><Text style={{ color: "red", fontSize: 14 }}>Invalid OTP</Text></View> : <></>
                        }
                        <TextInput keyboardType='numeric' onChangeText={(otp) => setOtp(otp)} placeholder='Enter OTP' style={{ borderBottomWidth: 1, borderBottomColor: "black", color: "black", padding: 5, fontFamily: 'Inter-Regular' }} placeholderTextColor={"gray"} />
                        <TouchableOpacity onPress={otpVerifier} style={{ borderRadius: 5, paddingHorizontal: 15, paddingVertical: 8, backgroundColor: otp && otp.length === 4 ? "#0F71BA" : "gray", marginTop: 10, alignSelf: "center" }}><Text style={{ color: "white", fontSize: 18, fontFamily: 'Inter-SemiBold' }}>Submit</Text></TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

export default LogoutHomeScreen