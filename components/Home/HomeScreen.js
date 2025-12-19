import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import SearchBar from '../Common/SearchBar';
import Header from '../Common/Header';



const HomeScreen = () => {
    const searchlogo = require("../../assets/search.png");
    const newslogo = require("../../assets/news.png");
    const gallerylogo = require("../../assets/gallery.png");

    const emergencylogo = require("../../assets/emergency.png");
    const ourteamlogo = require("../../assets/our_team.png");
    const aboutuslogo = require("../../assets/about_us.png");


    const matrimoniallogo = require("../../assets/matrimonial.png");
    const joblogo = require("../../assets/job.png");
    const memberlistlogo = require("../../assets/member_list.png");

    const advancesearchlogo = require("../../assets/advance_search.png");


    const navigation = useNavigation();

    const moveToMemberList = () => {
        navigation.navigate("Navigation_MemberList");
    }

    const moveToEmergencyNavigation = () => {
        navigation.navigate("Navigation_Emergency");
    }

    const moveToNews = () => {
        navigation.navigate("Navigation_News");

    }

    const moveToAboutUs = () => {
        navigation.navigate("NavigationAboutUs");
    }

    const moveToGallery = () => {
        navigation.navigate("NavigationGallery");
    }

    const moveToAdvanceSearch = () => {
        navigation.navigate("NavigationAdvanceSearch");
    }

    const moveToOurTeam = () => {
        navigation.navigate("NavigationOurTeam");
    }

    const moveToJob = () => {
        navigation.navigate("Navigation_Job");
    }

    const moveToMatrimonial = () => {
        navigation.navigate('Navigation_Matrimonial');
    }


    return (
        <View style={{ flex: 1, backgroundColor: "white" }}>
            <Header />
            <SearchBar placeholder="Search Members" img={searchlogo} />

            <View>

                <ScrollView>
                    <View style={{ gap: 15, marginTop: 10 }}>
                        <View style={{ flexDirection: "row", width: "100%", alignSelf: "center" }}>


                            <View style={{ width: "33%", alignItems: "center", justifyContent: "center" }}>
                                <TouchableOpacity onPress={moveToNews} style={{ alignItems: "center", gap: 5 }}>
                                    <Image source={newslogo} style={{ height: 45, width: 45 }} />
                                    <Text style={{ color: "gray", fontFamily: 'Inter-Medium', fontSize: 14 }}>NEWS</Text>
                                </TouchableOpacity>
                            </View>


                            <View style={{ width: "33%", alignItems: "center", justifyContent: "center" }}>
                                <TouchableOpacity onPress={moveToGallery} style={{ alignItems: "center", gap: 5 }}><Image source={gallerylogo} style={{ height: 45, width: 45 }} /><Text style={{ color: "gray", fontFamily: 'Inter-Medium', fontSize: 14 }}>GALLERY</Text></TouchableOpacity>
                            </View>

                            <View style={{ width: "33%", alignItems: "center", justifyContent: "center" }}>
                                <TouchableOpacity onPress={moveToEmergencyNavigation} style={{ alignItems: "center", gap: 5 }}>
                                    <Image source={emergencylogo} style={{ height: 45, width: 45 }} /><Text style={{ color: "gray", fontFamily: 'Inter-Medium', fontSize: 14 }}>HELPLINE</Text>
                                </TouchableOpacity>
                            </View>



                        </View>

                        <View style={{ flexDirection: "row", width: "100%", alignSelf: "center" }}>

                            <View style={{ width: "33%", alignItems: "center", justifyContent: "center" }}>
                                <TouchableOpacity onPress={moveToOurTeam} style={{ alignItems: "center", gap: 5 }}>
                                    <Image source={ourteamlogo} style={{ height: 45, width: 45 }} /><Text style={{ color: "gray", fontFamily: 'Inter-Medium', fontSize: 14 }}>OUR TEAM</Text>
                                </TouchableOpacity>
                            </View>


                            <View style={{ width: "33%", alignItems: "center", justifyContent: "center" }}>
                                <TouchableOpacity onPress={moveToAboutUs} style={{ alignItems: "center", gap: 5 }}>

                                    <Image source={aboutuslogo} style={{ height: 45, width: 45 }} /><Text style={{ color: "gray", fontFamily: 'Inter-Medium', fontSize: 14 }}>ABOUT US</Text>
                                </TouchableOpacity>
                            </View>


                            <View style={{ width: "33%", alignItems: "center", justifyContent: "center" }}>
                                <TouchableOpacity onPress={moveToMatrimonial} style={{ alignItems: "center", gap: 5 }}>
                                    <Image source={matrimoniallogo} style={{ height: 45, width: 45 }} /><Text style={{ color: "gray", fontFamily: 'Inter-Medium', fontSize: 14 }}>MATRIMONIAL</Text>

                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={{ flexDirection: "row", width: "100%", alignSelf: "center" }}>

                            <View style={{ width: "33%", alignItems: "center", justifyContent: "center" }}>
                                <TouchableOpacity onPress={moveToJob} style={{ alignItems: "center", gap: 5 }}>

                                    <Image source={joblogo} style={{ height: 45, width: 45 }} /><Text style={{ color: "gray", fontFamily: 'Inter-Medium', fontSize: 14 }}>JOB</Text>
                                </TouchableOpacity>
                            </View>


                            <View style={{ width: "33%", alignItems: "center", justifyContent: "center" }}>
                                <TouchableOpacity onPress={moveToMemberList} style={{ alignItems: "center", gap: 5 }}>

                                    <Image source={memberlistlogo} style={{ height: 45, width: 45 }} /><Text style={{ color: "gray", fontFamily: 'Inter-Medium', fontSize: 14 }}>MEMBER LIST</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={{ width: "33%", alignItems: "center", justifyContent: "center" }}>
                                <TouchableOpacity onPress={moveToAdvanceSearch} style={{ alignItems: "center", gap: 5 }}>

                                    <Image source={advancesearchlogo} style={{ height: 45, width: 45 }} />

                                    <View style={{ alignItems: "center" }}>
                                        <Text style={{ color: "gray", fontFamily: 'Inter-Medium', fontSize: 14 }}>ADVANCE</Text>
                                        <Text style={{ color: "gray", fontFamily: 'Inter-Medium', fontSize: 14 }}>SEARCH</Text>
                                    </View>

                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </ScrollView>

            </View>


        </View>
    )
}

export default HomeScreen