import { View, Text, Image, TextInput, ScrollView, TouchableOpacity, Modal, KeyboardAvoidingView, ActivityIndicator, BackHandler } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SearchBar from '../Common/SearchBar';
import SmsRetriever from 'react-native-sms-retriever';
import Header2 from '../Common/Header2';
import { API_ENDPOINTS } from '../Constant/ApiConstant';
import RNExitApp from 'react-native-exit-app';


const LogoutHomeScreen = () => {
    const searchlogo = require("../../assets/search.png");
    const [otpModal, setOtpModal] = useState(false);
    const [mobileno, setMobileNo] = useState(null);
    const [otp, setOtp] = useState(null);
    const [myOTP, setMyOTP] = useState(null);
    const [loader, setloader] = useState(false);
    const newslogo = require("../../assets/newslogo.png");
    const gallerylogo = require("../../assets/album.png");
    const emergencylogo = require("../../assets/telephone.png");
    const ourteamlogo = require("../../assets/team.png");
    const aboutuslogo = require("../../assets/aboutus.png");
    const matrimoniallogo = require("../../assets/matrimoni.png");
    const joblogo = require("../../assets/office.png");
    const memberlistlogo = require("../../assets/member.png");
    const advancesearchlogo = require("../../assets/jobs.png");
    const [invalidOTP, setInvalidOTP] = useState(false);
    const [invalidMob, setinvalidMob] = useState(false);
    const navigation = useNavigation();

    const [CloseAppModal, setCloseAppModal] = useState(false)

    const dividerColor = "#eef1f5ff"; // light gray





    const mobilenumbervalidator = () => {
        if (mobileno && mobileno.length == 10) {
            mobileNumberSender()
        }
        else {
            setinvalidMob(true)
        }
    };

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


    const closeExitModal = () => {
        setCloseAppModal(false);

    }
    const confirmExit = () => {
        RNExitApp.exitApp();
    };

    useFocusEffect(
        useCallback(() => {
            const backAction = () => {

                setCloseAppModal(true); // Show modal on back press
                return true; // Prevent default behavior
            };

            BackHandler.addEventListener("hardwareBackPress", backAction);

            return () =>
                BackHandler.removeEventListener("hardwareBackPress", backAction);
        }, [])
    );

    return (
        <View style={{ flex: 1, backgroundColor: "white" }}>
            <Header2 />
            <SearchBar placeholder="Search Members" img={searchlogo} />
            <View

                style={{ flex: 1 }}
            >
                <ScrollView keyboardShouldPersistTaps='handled' contentContainerStyle={{ paddingBottom: 20 }}>
                    <View style={{}}>

                        {/* ROW 1 */}
                        <View style={{ flexDirection: "row", borderBottomWidth: 1, borderColor: dividerColor }}>
                            {[
                                { label: "NEWS", icon: newslogo, onPress: () => navigation.navigate("Navigation_News") },
                                { label: "GALLERY", icon: gallerylogo, onPress: () => navigation.navigate("NavigationGallery") },
                                { label: "HELPLINE", icon: emergencylogo, onPress: () => navigation.navigate("Navigation_Emergency") },
                            ].map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    onPress={item.onPress}
                                    style={{
                                        width: "33.33%",
                                        alignItems: "center",
                                        paddingVertical: 18,
                                        borderRightWidth: index !== 2 ? 1 : 0,
                                        borderColor: dividerColor,
                                    }}
                                >
                                    <Image source={item.icon} style={{ height: 45, width: 45 }} />
                                    <Text style={{ marginTop: 6, color: "gray", fontSize: 14, fontFamily: "Inter-Medium" }}>
                                        {item.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* ROW 2 */}
                        <View style={{ flexDirection: "row", borderBottomWidth: 1, borderColor: dividerColor }}>
                            {[
                                { label: "OUR TEAM", icon: ourteamlogo, onPress: () => navigation.navigate("NavigationOurTeam") },
                                { label: "ABOUT US", icon: aboutuslogo },
                                { label: "MATRIMONIAL", icon: matrimoniallogo },
                            ].map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    onPress={item.onPress}
                                    activeOpacity={0.7}
                                    style={{
                                        width: "33.33%",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        paddingVertical: 16,
                                        paddingHorizontal: 6, // 👈 important
                                        borderRightWidth: index !== 2 ? 1 : 0,
                                        borderColor: dividerColor,
                                    }}
                                >
                                    <Image
                                        source={item.icon}
                                        style={{ height: 45, width: 45, resizeMode: "contain" }}
                                    />

                                    <Text
                                        numberOfLines={2}           // 👈 allow wrap
                                        textAlign="center"
                                        style={{
                                            marginTop: 6,
                                            color: "gray",
                                            fontSize: 13,             // 👈 slight small
                                            textAlign: "center",
                                            fontFamily: "Inter-Medium",
                                            lineHeight: 16,
                                        }}
                                    >
                                        {item.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>


                        {/* ROW 3 */}
                        <View style={{ flexDirection: "row" }}>
                            {[
                                { label: "JOB", icon: joblogo },
                                { label: "MEMBER LIST", icon: memberlistlogo, onPress: () => navigation.navigate("Navigation_MemberList") },
                                { label: "ADVANCE\nSEARCH", icon: advancesearchlogo },
                            ].map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    onPress={item.onPress}
                                    style={{
                                        width: "33.33%",
                                        alignItems: "center",
                                        paddingVertical: 18,
                                        borderRightWidth: index !== 2 ? 1 : 0,
                                        borderColor: dividerColor,
                                    }}
                                >
                                    <Image source={item.icon} style={{ height: 40, width: 40 }} />
                                    <Text
                                        style={{
                                            marginTop: 6,
                                            color: "gray",
                                            fontSize: 14,
                                            fontFamily: "Inter-Medium",
                                            textAlign: "center",
                                        }}
                                    >
                                        {item.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                    </View>


                    {/* Glass Card */}
                    <View style={{
                        margin: 15,
                        padding: 8,

                        borderRadius: 18,
                        backgroundColor: '#fff', // 👈 transparent look
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 6 },
                        shadowOpacity: 0.25,
                        shadowRadius: 8,
                        elevation: 8,
                    }}>

                        {/* Title */}
                        <Text style={{
                            fontSize: 20,
                            fontFamily: 'Inter-SemiBold',
                            color: '#1E2A3A',
                            textAlign: 'center',

                        }}>
                            Login with OTP
                        </Text>

                        <Text style={{
                            fontSize: 14,
                            fontFamily: 'Inter-Regular',
                            color: '#666',
                            textAlign: 'center',
                            marginTop: 6,
                            marginBottom: 14
                        }}>
                            Enter your mobile number to receive OTP
                        </Text>

                        {/* Mobile Input */}
                        <View style={{
                            flexDirection: 'row',
                            borderWidth: 1,
                            borderColor: invalidMob ? 'red' : '#ddd',
                            borderRadius: 12,

                            overflow: 'hidden',
                            backgroundColor: 'rgba(255,255,255,0.6)'

                        }}>
                            <View style={{
                                paddingHorizontal: 14,
                                justifyContent: 'center',
                                backgroundColor: '#f4f4f4'
                            }}>
                                <Text style={{
                                    fontSize: 16,
                                    fontFamily: 'Inter-Medium',
                                    color: '#333'
                                }}>
                                    +91
                                </Text>
                            </View>

                            <TextInput
                                value={mobileno}
                                onChangeText={(t) => {
                                    setMobileNo(t);
                                    setinvalidMob(false);
                                }}
                                placeholder="Enter Mobile Number"
                                keyboardType="number-pad"
                                maxLength={10}
                                placeholderTextColor="#999"
                                style={{
                                    flex: 1,
                                    paddingHorizontal: 12,
                                    paddingVertical: 10,
                                    fontSize: 16,
                                    fontFamily: 'Inter-Regular',
                                    color: '#333'
                                }}
                            />
                        </View>

                        {invalidMob && (
                            <Text style={{
                                color: 'red',
                                fontSize: 12,
                                marginTop: 6,
                                fontFamily: 'Inter-Regular'
                            }}>
                                Invalid Mobile Number
                            </Text>
                        )}

                        {/* Get OTP Button */}
                        <TouchableOpacity
                            onPress={mobilenumbervalidator}
                            style={{
                                backgroundColor: '#fe0000',

                                borderRadius: 12,
                                paddingVertical: 12,
                                marginTop: 14,

                                shadowColor: '#fe0000',
                                shadowOpacity: 0.4,
                                shadowRadius: 6,
                                elevation: 4
                            }}
                        >
                            <Text style={{
                                color: '#fff',
                                textAlign: 'center',
                                fontSize: 16,
                                fontFamily: 'Inter-SemiBold'
                            }}>
                                Get OTP
                            </Text>
                        </TouchableOpacity>

                        {/* Divider */}
                        <View style={{
                            height: 1,
                            backgroundColor: '#e5e5e5',
                            marginVertical: 14

                        }} />

                        {/* Info Section */}
                        <View style={{ gap: 8 }}>
                            <View style={{
                                flexDirection: 'row',
                                alignItems: 'center'
                            }}>
                                <Text style={{
                                    color: '#007AFF',
                                    fontSize: 13,
                                    marginRight: 8
                                }}>
                                    ✓
                                </Text>
                                <Text style={{
                                    fontSize: 13,
                                    color: '#333',
                                    fontFamily: 'Inter-Regular'
                                }}>
                                    Register & Connect with Community
                                </Text>
                            </View>

                            <View style={{
                                flexDirection: 'row',
                                alignItems: 'center'
                            }}>
                                <Text style={{
                                    color: '#fe0000',
                                    fontSize: 13,
                                    marginRight: 8
                                }}>
                                    ✓
                                </Text>
                                <Text style={{
                                    fontSize: 13,
                                    color: '#333',
                                    fontFamily: 'Inter-Regular'
                                }}>
                                    Explore Features without Login
                                </Text>
                            </View>
                        </View>

                    </View>

                    {/* Privacy Policy Links */}
                    {/* <View style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        marginBottom: 20,
                        paddingHorizontal: 20
                    }}>
                        <TouchableOpacity>
                            <Text style={{
                                color: "#007AFF",
                                fontSize: 14,
                                fontFamily: 'Inter-Regular',
                                marginHorizontal: 10
                            }}>Privacy Policy</Text>
                        </TouchableOpacity>

                        <Text style={{
                            color: "#999",
                            fontSize: 14,
                            fontFamily: 'Inter-Regular'
                        }}>|</Text>

                        <TouchableOpacity>
                            <Text style={{
                                color: "#007AFF",
                                fontSize: 14,
                                fontFamily: 'Inter-Regular',
                                marginHorizontal: 10
                            }}>Terms & Conditions</Text>
                        </TouchableOpacity>
                    </View> */}
                </ScrollView>
            </View>

            {loader ? (
                <View style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: 0,
                    right: 0,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: "rgba(0,0,0,0.5)"
                }}>
                    <ActivityIndicator size="large" color="#007AFF" animating={loader} />
                </View>
            ) : null}

            <Modal
                animationType="slide"
                transparent={true}
                visible={otpModal}
                onRequestClose={() => { setOtpModal(false) }}>
                <View style={{
                    backgroundColor: "rgba(0,0,0,0.5)",
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center"
                }}>
                    <View style={{
                        width: "85%",
                        backgroundColor: "white",
                        paddingHorizontal: 25,
                        paddingVertical: 25,
                        borderRadius: 10
                    }}>
                        <Text style={{
                            color: "#333",
                            fontSize: 20,
                            fontFamily: 'Inter-SemiBold',
                            marginBottom: 15
                        }}>Enter OTP {myOTP}</Text>



                        <TextInput
                            keyboardType='numeric'
                            onChangeText={(otp) => setOtp(otp)}
                            placeholder='Enter OTP'
                            style={{
                                borderWidth: 1,
                                borderColor: "#ddd",
                                borderRadius: 5,
                                color: "#333",
                                paddingHorizontal: 15,
                                paddingVertical: 12,
                                fontSize: 16,
                                fontFamily: 'Inter-Regular',
                                marginBottom: 20
                            }}
                            placeholderTextColor={"#999"}
                            maxLength={6}
                        />
                        {invalidOTP ? (
                            <Text style={{
                                color: "red",
                                fontSize: 14,
                                fontFamily: 'Inter-Regular',
                                marginBottom: 10
                            }}>Invalid OTP</Text>
                        ) : null}

                        <TouchableOpacity
                            onPress={otpVerifier}
                            style={{
                                borderRadius: 5,
                                paddingHorizontal: 20,
                                paddingVertical: 12,
                                backgroundColor: otp && otp.length >= 4 ? "#fe0000" : "#ccc",
                                alignSelf: "stretch"
                            }}
                            disabled={!otp || otp.length < 4}
                        >
                            <Text style={{
                                color: "white",
                                fontSize: 16,
                                fontFamily: 'Inter-SemiBold',
                                textAlign: 'center'
                            }}>Submit</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            <Modal
                animationType="fade"
                transparent={true}
                visible={CloseAppModal}
                onRequestClose={closeExitModal}>
                <TouchableOpacity
                    style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    }}
                    onPress={closeExitModal}
                    activeOpacity={1}>
                    <View
                        style={{
                            backgroundColor: 'white',
                            padding: 20,
                            borderRadius: 8,
                            width: '80%',
                            alignItems: 'center',
                        }}
                        onStartShouldSetResponder={() => true} // Prevent modal from closing on content click
                        onTouchEnd={e => e.stopPropagation()}>
                        <Text style={{
                            fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: 'black', fontFamily: 'Inter-Medium'
                        }}>
                            Confirmation
                        </Text>
                        <Text style={{ fontSize: 14, marginBottom: 20, textAlign: 'center', color: 'black', fontFamily: 'Inter-Medium' }}>
                            Are you sure you want to Really Exit ?
                        </Text>

                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                width: '100%',
                            }}>
                            <TouchableOpacity
                                style={{
                                    backgroundColor: '#ddd',
                                    padding: 10,
                                    borderRadius: 5,
                                    width: '45%',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}
                                onPress={closeExitModal}>
                                <Text
                                    style={{
                                        color: 'black',
                                        fontWeight: 'bold',
                                        fontFamily: 'Inter-Regular',
                                    }}>
                                    No
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={{
                                    backgroundColor: '#f75353ff',
                                    padding: 10,
                                    borderRadius: 5,
                                    width: '45%',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}
                                onPress={confirmExit}>
                                <Text
                                    style={{
                                        color: 'white',
                                        fontWeight: 'bold',
                                        fontFamily: 'Inter-Regular',
                                    }}>
                                    Yes
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    )
}

export default LogoutHomeScreen