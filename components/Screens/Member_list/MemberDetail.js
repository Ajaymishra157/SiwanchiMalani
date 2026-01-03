import { View, Text, ScrollView, Image, Share, Modal, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import Component_SingleMember from './Component_SingleMember'
import { useNavigation, useRoute } from '@react-navigation/native'
import DetailComponent from './MemberDetailComponent/DetailComponent'

import HeaderwithBack from '../../Common/HeaderwithBack'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { API_ENDPOINTS } from '../../Constant/ApiConstant'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';




const MemberDetail = () => {
    const headlogo = require("../../../assets/logoAppNobg.png");
    const hamburger = require("../../../assets/backArrow.png");
    const arrowleft = require("../../../assets/arrowleft.png");
    const share = require('../../../assets/share.png');
    const [memberDetail, setMemberDetail] = useState(null);
    const route = useRoute();
    const user_id = route.params.userid;
    const [detailFamilyswitch, setDetailFamilySwitch] = useState("Detail");
    const navigation = useNavigation();
    const [isLoggedIn, setIsLoggedIn] = useState(false);




    const [imageModalVisible, setImageModalVisible] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [selectedLetter, setSelectedLetter] = useState(null);

    const openImageModal = (img, letter) => {
        setSelectedImage(img);
        setSelectedLetter(letter);
        setImageModalVisible(true);
    };


    const closeImageModal = () => {
        setImageModalVisible(false);
        setSelectedImage(null);
    };



    const fetchUserDetail = async (user_id) => {
        const response = await fetch(API_ENDPOINTS.MEMBER_DETAIL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ member_id: user_id }),
        });
        const result = await response.json();
        if (result.code == 200) {
            setMemberDetail(result.payload[0]);
        }
    }

    useEffect(() => {
        fetchUserDetail(user_id);
    }, [user_id])

    const [familyData, setFamilyData] = useState(null);


    const fetchUserFamilyDetail = async () => {
        const response = await fetch(API_ENDPOINTS.MEMBER_FAMILY_DETAIL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ member_id: user_id }),
        });
        const result = await response.json();
        if (result.code == 200) {
            setFamilyData(result.payload);
        }
    }

    const checkLoginStatus = async () => {
        const token = await AsyncStorage.getItem('userId');
        setIsLoggedIn(!!token);
    }

    useEffect(() => {
        checkLoginStatus()
    }, [])

    const moveToMemberDetail = (userid) => {
        const key = `MemberDetail_${userid}`;
        navigation.navigate({
            name: 'MemberDetail',
            params: { userid },
            key,
        });
    }

    const handlepdfshare = async () => {
        const options = {
            title: 'Share Member Details',
            message: 'Check out this member detail!',
        };
        try {
            await Share.share(options);
        } catch (error) {
            console.error('Error sharing message:', error);

        }
    };

    const formatDateTime = (dateTimeString) => {
        if (!dateTimeString) return "";

        const dt = new Date(dateTimeString); // "2000-11-01 00:00:00"

        const day = String(dt.getDate()).padStart(2, '0');       // 01
        const month = String(dt.getMonth() + 1).padStart(2, '0'); // 11 (month is 0-indexed)
        const year = dt.getFullYear();                            // 2000

        const hours = String(dt.getHours()).padStart(2, '0');     // 00
        const minutes = String(dt.getMinutes()).padStart(2, '0'); // 00
        const seconds = String(dt.getSeconds()).padStart(2, '0'); // 00

        return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
    };


    if (!memberDetail) {
        return (<></>)
    }
    else {
        return (
            <View style={{ flex: 1 }}>
                <View style={{ backgroundColor: "white", paddingVertical: 6, justifyContent: 'space-between', flexDirection: 'row', paddingHorizontal: 10 }}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 5, padding: 6 }}>
                        <Image source={hamburger} style={{ height: 20, width: 20 }} />
                    </TouchableOpacity>
                    <Image source={headlogo} style={{ height: 40, width: 120 }} />

                    <TouchableOpacity onPress={handlepdfshare} style={{ marginTop: 3, padding: 6 }}>
                        <Image source={share} style={{ height: 25, width: 25, tintColor: '#000' }} />
                    </TouchableOpacity>
                </View>
                <ScrollView contentContainerStyle={{ paddingBottom: 30 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                    {/* Member Header */}
                    <View style={{ marginTop: 10 }}>
                        {memberDetail && (
                            <Component_SingleMember
                                id={memberDetail.id}
                                name={memberDetail.member_name}
                                city={memberDetail.city}
                                img={memberDetail.member_image}
                                phone_no={memberDetail.member_mobile_no1}
                                isLoggedIn={isLoggedIn}
                                onImagePress={openImageModal}
                            />
                        )}
                    </View>

                    {/* Tabs */}
                    <View style={{ flexDirection: "row", marginHorizontal: 5, marginTop: 5 }}>
                        {/* Details Tab */}
                        <TouchableOpacity
                            onPress={() => setDetailFamilySwitch("Detail")}
                            style={{
                                flex: 1,
                                alignItems: "center",
                                paddingVertical: 10,
                                backgroundColor: detailFamilyswitch === "Detail" ? "#ffffff" : "#f5f5f5",
                                borderTopLeftRadius: 10,
                                borderTopRightRadius: detailFamilyswitch === "Detail" ? 10 : 0,
                                borderBottomWidth: 0

                            }}
                        >
                            <Text style={{ color: detailFamilyswitch === "Detail" ? "black" : "black", fontFamily: "Inter-SemiBold" }}>
                                Details
                            </Text>
                        </TouchableOpacity>

                        {/* Address Tab */}
                        <TouchableOpacity
                            onPress={() => setDetailFamilySwitch("Address")}
                            style={{
                                flex: 1,
                                alignItems: "center",
                                paddingVertical: 10,
                                backgroundColor: detailFamilyswitch === "Address" ? "#ffffff" : "#f5f5f5",
                                borderTopLeftRadius: detailFamilyswitch === "Address" ? 10 : 0,
                                borderTopRightRadius: detailFamilyswitch === "Address" ? 10 : 0,
                                borderBottomWidth: 0
                            }}
                        >
                            <Text style={{ color: detailFamilyswitch === "Address" ? "black" : "black", fontFamily: "Inter-SemiBold" }}>
                                Address
                            </Text>
                        </TouchableOpacity>

                        {/* Family Tab */}
                        <TouchableOpacity
                            onPress={() => { setDetailFamilySwitch("FamilyDetail"); fetchUserFamilyDetail(); }}
                            style={{
                                flex: 1,
                                alignItems: "center",
                                paddingVertical: 10,
                                backgroundColor: detailFamilyswitch === "FamilyDetail" ? "#ffffff" : "#f5f5f5",
                                borderTopRightRadius: 10,
                                borderBottomWidth: 0
                            }}
                        >
                            <Text style={{ color: detailFamilyswitch === "FamilyDetail" ? "black" : "black", fontFamily: "Inter-SemiBold" }}>
                                Family
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Card Content (Connected to Tabs) */}
                    <View
                        style={{
                            backgroundColor: "#fff",
                            borderBottomLeftRadius: 10,
                            borderBottomRightRadius: 10,

                            marginHorizontal: 5,
                            marginTop: -1, // connect tab and card visually
                            padding: 10,


                            borderWidth: 0


                        }}
                    >
                        {/* Details Content */}
                        {detailFamilyswitch === "Detail" && (
                            <>
                                {memberDetail &&
                                    (
                                        memberDetail.gender ||
                                        memberDetail.date_of_birth ||
                                        memberDetail.marital_status ||
                                        memberDetail.blood_group ||
                                        memberDetail.blood_doner ||
                                        memberDetail.member_education ||
                                        memberDetail.member_profession ||
                                        memberDetail.email_id ||
                                        memberDetail.member_website ||
                                        memberDetail.member_nanihal
                                    ) ? (
                                    <>
                                        <DetailComponent propname="Gender" propval={memberDetail.gender} />
                                        <DetailComponent propname="Date Of Birth" propval={formatDateTime(memberDetail.date_of_birth)} />
                                        <DetailComponent propname="Marital Status" propval={memberDetail.marital_status} />
                                        <DetailComponent propname="Blood Group" propval={memberDetail.blood_group} />
                                        <DetailComponent propname="Blood Donor" propval={memberDetail.blood_doner} />
                                        <DetailComponent propname="Qualification" propval={memberDetail.member_education} />
                                        <DetailComponent propname="Profession" propval={memberDetail.member_profession} />
                                        <DetailComponent propname="Email" propval={memberDetail.email_id} />
                                        <DetailComponent propname="Website" propval={memberDetail.member_website} />
                                        <DetailComponent propname="Nanihal" propval={memberDetail.member_nanihal} />
                                    </>
                                ) : (
                                    <View style={{ padding: 10, alignItems: "center", marginTop: 20 }}>
                                        <Text style={{ fontSize: 14, color: "#555", fontFamily: "Inter-SemiBold" }}>
                                            No data found
                                        </Text>
                                    </View>
                                )
                                }
                            </>
                        )}


                        {/* Address Content */}
                        {detailFamilyswitch === "Address" && (
                            <>
                                {memberDetail &&
                                    (
                                        memberDetail.member_ofiice_address ||
                                        memberDetail.address ||
                                        memberDetail.native_place
                                    ) ? (
                                    <View>
                                        {/* Office Address */}
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                paddingVertical: 12,
                                                borderBottomWidth: 1,
                                                borderBottomColor: '#E5E7EB',
                                            }}
                                        >
                                            <View
                                                style={{
                                                    width: 40,
                                                    height: 40,
                                                    borderRadius: 20,
                                                    backgroundColor: '#3B82F620',
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                }}
                                            >
                                                <Ionicons name="business" size={22} color="#3B82F6" />
                                            </View>
                                            <View style={{ marginLeft: 12, flex: 1 }}>
                                                <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#374151', marginBottom: 2 }}>
                                                    Office Address
                                                </Text>
                                                <Text style={{ fontSize: 15, fontFamily: 'Inter-Regular', color: '#3B82F6' }}>
                                                    {memberDetail.member_ofiice_address || '----'}
                                                </Text>
                                            </View>
                                        </View>

                                        {/* Residence */}
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                paddingVertical: 12,
                                                borderBottomWidth: 1,
                                                borderBottomColor: '#E5E7EB',
                                            }}
                                        >
                                            <View
                                                style={{
                                                    width: 40,
                                                    height: 40,
                                                    borderRadius: 20,
                                                    backgroundColor: '#10B98120',
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                }}
                                            >
                                                <Ionicons name="home" size={22} color="#10B981" />
                                            </View>
                                            <View style={{ marginLeft: 12, flex: 1 }}>
                                                <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#374151', marginBottom: 2 }}>
                                                    Residence
                                                </Text>
                                                <Text style={{ fontSize: 15, fontFamily: 'Inter-Regular', color: '#10B981' }}>
                                                    {memberDetail.address || '----'}
                                                </Text>
                                            </View>
                                        </View>

                                        {/* Native City */}
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                alignItems: 'center',
                                                paddingVertical: 12,
                                            }}
                                        >
                                            <View
                                                style={{
                                                    width: 40,
                                                    height: 40,
                                                    borderRadius: 20,
                                                    backgroundColor: '#F59E0B20',
                                                    justifyContent: 'center',
                                                    alignItems: 'center',
                                                }}
                                            >
                                                <Ionicons name="location" size={22} color="#F59E0B" />
                                            </View>
                                            <View style={{ marginLeft: 12, flex: 1 }}>
                                                <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#374151', marginBottom: 2 }}>
                                                    Native City
                                                </Text>
                                                <Text style={{ fontSize: 15, fontFamily: 'Inter-Regular', color: '#F59E0B' }}>
                                                    {memberDetail.native_place || '----'}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                ) : (
                                    <View style={{ padding: 10, alignItems: "center", marginTop: 20 }}>
                                        <Text style={{ fontSize: 14, color: "#555", fontFamily: "Inter-SemiBold" }}>
                                            No data found
                                        </Text>
                                    </View>
                                )
                                }
                            </>
                        )}





                        {/* Family Content */}
                        {detailFamilyswitch === "FamilyDetail" && (
                            <View
                                style={{

                                }}
                            >
                                {isLoggedIn ? (
                                    familyData && familyData.length > 0 ? (
                                        familyData.map((item, index) => (
                                            <TouchableOpacity
                                                key={index}
                                                onPress={() => moveToMemberDetail(item.id)}
                                            >
                                                <View
                                                    style={{
                                                        flexDirection: 'row',
                                                        alignItems: 'center',
                                                        paddingVertical: 12,
                                                        borderBottomWidth: index !== familyData.length - 1 ? 1 : 0,
                                                        borderBottomColor: '#E5E7EB',
                                                    }}
                                                >
                                                    {/* Icon */}
                                                    <View
                                                        style={{
                                                            width: 40,
                                                            height: 40,
                                                            borderRadius: 20,
                                                            backgroundColor: '#EC489920', // light pink
                                                            justifyContent: 'center',
                                                            alignItems: 'center',
                                                        }}
                                                    >
                                                        <Ionicons name="person" size={22} color="#EC4899" />
                                                    </View>

                                                    {/* Name, City, Phone */}
                                                    <View style={{ marginLeft: 12, flex: 1 }}>
                                                        <Text style={{ fontSize: 14, fontFamily: 'Inter-SemiBold', color: '#374151', marginBottom: 2 }}>
                                                            {item.family_member_name}
                                                        </Text>
                                                        <Text style={{ fontSize: 13, fontFamily: 'Inter-Regular', color: '#6B7280' }}>
                                                            {item.city} | {item.mobile_no1}
                                                        </Text>
                                                    </View>

                                                    {/* Arrow */}
                                                    <View style={{ marginLeft: 5 }}>
                                                        <Image source={require("../../../assets/arrowleft.png")} style={{ height: 10, width: 11 }} />
                                                    </View>
                                                </View>
                                            </TouchableOpacity>
                                        ))
                                    ) : (
                                        <View style={{ padding: 5, alignItems: 'center', marginTop: 20 }}>
                                            <Text style={{ fontSize: 14, color: '#555', fontFamily: 'Inter-SemiBold' }}>
                                                No data found
                                            </Text>
                                        </View>
                                    )
                                ) : (
                                    <View style={{ padding: 5, alignItems: 'center', marginTop: '50%' }}>
                                        <Text style={{ fontSize: 16, color: 'red', fontFamily: 'Inter-SemiBold' }}>
                                            Must login to view family details
                                        </Text>
                                    </View>
                                )}
                            </View>
                        )}

                    </View>
                </ScrollView>

                <Modal
                    visible={imageModalVisible}
                    transparent
                    animationType="fade"
                    onRequestClose={closeImageModal}
                >
                    <TouchableOpacity
                        activeOpacity={1}
                        onPress={closeImageModal}
                        style={{
                            flex: 1,
                            backgroundColor: 'rgba(0,0,0,0.85)',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        <View
                            style={{
                                width: 300,
                                height: 300,
                                borderRadius: 150,
                                backgroundColor: '#fff',
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            {selectedImage ? (
                                <Image
                                    source={{ uri: selectedImage }}
                                    style={{
                                        width: 280,
                                        height: 280,
                                        borderRadius: 140,
                                    }}
                                    resizeMode="cover"
                                />
                            ) : (
                                <View
                                    style={{
                                        width: 280,
                                        height: 280,
                                        borderRadius: 140,
                                        backgroundColor: '#ef4444',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                    }}
                                >
                                    <Text
                                        style={{
                                            fontSize: 72,
                                            color: '#fff',
                                            fontFamily: 'Inter-Bold',
                                        }}
                                    >
                                        {selectedLetter}
                                    </Text>
                                </View>
                            )}
                        </View>
                    </TouchableOpacity>
                </Modal>


            </View>
        )
    }
}

export default MemberDetail