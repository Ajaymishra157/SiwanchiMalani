import { View, Text, ScrollView, Image, Share } from 'react-native'
import React, { useEffect, useState } from 'react'
import Component_SingleMember from './Component_SingleMember'
import { useNavigation, useRoute } from '@react-navigation/native'
import DetailComponent from './MemberDetailComponent/DetailComponent'
import { TouchableOpacity } from 'react-native-gesture-handler'
import HeaderwithBack from '../../Common/HeaderwithBack'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { API_ENDPOINTS } from '../../Constant/ApiConstant'



const MemberDetail = () => {
    const headlogo = require("../../../assets/logoAppNobg.png");
    const hamburger = require("../../../assets/backArrow.png");
    const share = require('../../../assets/share.png');
    const [memberDetail, setMemberDetail] = useState(null);
    const route = useRoute();
    const user_id = route.params.userid;
    const [detailFamilyswitch, setDetailFamilySwitch] = useState("Detail");
    const navigation = useNavigation();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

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
                <View style={{ marginTop: 10 }}>
                    {
                        memberDetail ? <Component_SingleMember id={memberDetail.id} name={memberDetail.member_name} city={memberDetail.city} img={memberDetail.member_image} phone_no={memberDetail.member_mobile_no1} isLoggedIn={isLoggedIn} /> : <></>
                    }
                </View>

                <ScrollView>
                    <View style={{ paddingTop: 10, paddingBottom: 5 }}>
                        <View style={{ flexDirection: "row", justifyContent: "space-evenly" }}>
                            <TouchableOpacity onPress={() => setDetailFamilySwitch("Detail")} style={{ paddingHorizontal: 15, paddingVertical: 5, borderRadius: 5, backgroundColor: detailFamilyswitch == "Detail" ? "black" : "white" }}>
                                <Text style={{ color: detailFamilyswitch == "Detail" ? "white" : "black", fontFamily: "Inter-SemiBold" }}>Details</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setDetailFamilySwitch("Address")} style={{ paddingHorizontal: 15, paddingVertical: 5, borderRadius: 5, backgroundColor: detailFamilyswitch == "Address" ? "black" : "white" }}>
                                <Text style={{ color: detailFamilyswitch == "Address" ? "white" : "black", fontFamily: "Inter-SemiBold" }}>Address</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => { setDetailFamilySwitch("FamilyDetail"); fetchUserFamilyDetail() }} style={{ paddingHorizontal: 15, paddingVertical: 5, borderRadius: 5, backgroundColor: detailFamilyswitch == "FamilyDetail" ? "black" : "white" }}>
                                <Text style={{ color: detailFamilyswitch == "FamilyDetail" ? "white" : "black", fontFamily: "Inter-SemiBold" }}>Family Details</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {
                        detailFamilyswitch == "Detail" ? (
                            <><View style={{ padding: 5 }}>
                                <View style={{ backgroundColor: "#D6D6D6", alignItems: "center", padding: 5, borderRadius: 5 }}><Text style={{ fontSize: 16, color: "black", fontFamily: "Inter-SemiBold" }}>DETAILS</Text></View>
                            </View>

                                <DetailComponent propname={"Gender"} propval={memberDetail.gender} />
                                <DetailComponent propname={"Date Of Birth"} propval={memberDetail.date_of_birth} />
                                <DetailComponent propname={"Marital Status"} propval={memberDetail.marital_status} />
                                <DetailComponent propname={"Blood Group"} propval={memberDetail.blood_group} />
                                <DetailComponent propname={"Blood Donor"} propval={memberDetail.blood_doner} />
                                <DetailComponent propname={"Qualification"} propval={memberDetail.member_education} />
                                <DetailComponent propname={"Profession"} propval={memberDetail.member_profession} />
                                <DetailComponent propname={"Business Category"} propval={""} />
                                <DetailComponent propname={"Email"} propval={memberDetail.email_id} />
                                <DetailComponent propname={"Website"} propval={memberDetail.member_website} />
                                <DetailComponent propname={"Other Community"} propval={memberDetail.member_website} />
                                <DetailComponent propname={"Nanihal"} propval={memberDetail.member_nanihal} />
                                <DetailComponent propname={"Representative"} propval={memberDetail.member_website} />
                            </>
                        ) : <></>
                    }

                    {detailFamilyswitch == "Address" && (
                        <>
                            <View style={{ padding: 5 }}>
                                <View style={{ backgroundColor: "#D6D6D6", alignItems: "center", padding: 5, borderRadius: 5 }}>
                                    <Text style={{ fontSize: 16, color: "black", fontFamily: "Inter-SemiBold" }}>ADDRESS</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: "row", backgroundColor: "white", margin: 5, borderRadius: 10, shadowColor: "gray", elevation: 5 }}>
                                <View style={{ width: "30%", padding: 5 }}>
                                    <Text style={{ color: "black", fontSize: 12, fontFamily: "Inter-SemiBold" }}>Office Address :</Text>
                                </View>
                                <View style={{ width: "70%", padding: 5 }}>
                                    <Text style={{ fontSize: 12, color: "#505050", fontFamily: "Inter-Regular" }}>{memberDetail.member_ofiice_address}</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: "row", backgroundColor: "white", margin: 5, borderRadius: 10, shadowColor: "gray", elevation: 5 }}>
                                <View style={{ width: "30%", padding: 5 }}>
                                    <Text style={{ color: "black", fontSize: 12, fontFamily: "Inter-SemiBold" }}>Residence :</Text>
                                </View>
                                <View style={{ width: "70%", padding: 5 }}>
                                    <Text style={{ fontSize: 12, color: "#505050", fontFamily: "Inter-Regular" }}>{memberDetail.address}</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: "row", backgroundColor: "white", margin: 5, borderRadius: 10, shadowColor: "gray", elevation: 5 }}>
                                <View style={{ width: "30%", padding: 5 }}>
                                    <Text style={{ color: "black", fontSize: 12, fontFamily: "Inter-SemiBold" }}>Native City :</Text>
                                </View>
                                <View style={{ width: "70%", padding: 5 }}>
                                    <Text style={{ fontSize: 12, color: "#505050", fontFamily: "Inter-Regular" }}>{memberDetail.native_place}</Text>
                                </View>
                            </View>
                        </>
                    )}



                    {detailFamilyswitch == "FamilyDetail" && (
                        isLoggedIn ? (
                            familyData ? familyData.map((item, index) => (
                                <TouchableOpacity key={index} onPress={() => moveToMemberDetail(item.id)} style={{ marginTop: 5 }}>
                                    <Component_SingleMember
                                        name={item.family_member_name}
                                        city={item.city}
                                        phone_no={item.mobile_no1}
                                        id={item.id}
                                        img={item.family_member_image}
                                    />
                                </TouchableOpacity>
                            )) : null
                        ) : (
                            <View style={{ padding: 5, alignItems: "center", marginTop: "50%" }}>
                                <Text style={{ fontSize: 16, color: "red", fontFamily: "Inter-SemiBold" }}>Must login to view family details</Text>
                            </View>
                        )
                    )}
                </ScrollView>
            </View>
        )
    }
}

export default MemberDetail