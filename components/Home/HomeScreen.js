import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import SearchBar from '../Common/SearchBar';
import Header from '../Common/Header';



const HomeScreen = () => {
    const searchlogo = require("../../assets/search.png");
    const newslogo = require("../../assets/newslogo.png");
    const gallerylogo = require("../../assets/album.png");
    const emergencylogo = require("../../assets/telephone.png");
    const ourteamlogo = require("../../assets/team.png");
    const aboutuslogo = require("../../assets/aboutus.png");
    const matrimoniallogo = require("../../assets/matrimoni.png");
    const joblogo = require("../../assets/office.png");
    const memberlistlogo = require("../../assets/member.png");
    const advancesearchlogo = require("../../assets/jobs.png");



    const navigation = useNavigation();

    const menuData = [
        { title: 'NEWS', img: newslogo, onPress: () => navigation.navigate("Navigation_News") },
        { title: 'GALLERY', img: gallerylogo, onPress: () => navigation.navigate("NavigationGallery") },
        { title: 'HELPLINE', img: emergencylogo, onPress: () => navigation.navigate("Navigation_Emergency") },

        { title: 'OUR TEAM', img: ourteamlogo, onPress: () => navigation.navigate("NavigationOurTeam") },
        { title: 'ABOUT US', img: aboutuslogo, onPress: () => navigation.navigate("NavigationAboutUs") },
        { title: 'MATRIMONIAL', img: matrimoniallogo, onPress: () => navigation.navigate("Navigation_Matrimonial") },

        { title: 'JOB', img: joblogo, onPress: () => navigation.navigate("Navigation_Job") },
        { title: 'MEMBER LIST', img: memberlistlogo, onPress: () => navigation.navigate("Navigation_MemberList") },
        { title: 'ADVANCE SEARCH', img: advancesearchlogo, onPress: () => navigation.navigate("NavigationAdvanceSearch") },
    ]


    return (
        <View style={{ flex: 1, backgroundColor: "white" }}>
            <Header />
            <SearchBar placeholder="Search Members" img={searchlogo} />

            <View>

                <ScrollView keyboardShouldPersistTaps='handled'>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 15 }}>
                        {menuData.map((item, index) => (
                            <View
                                key={index}
                                style={{
                                    width: '33%',
                                    paddingVertical: 18,

                                    // 👇 divider logic
                                    borderRightWidth: (index + 1) % 3 === 0 ? 0 : 0.5,
                                    borderBottomWidth: index < 6 ? 0.5 : 0,
                                    borderColor: '#E0E0E0',
                                }}
                            >
                                <TouchableOpacity
                                    onPress={item.onPress}
                                    style={{ alignItems: 'center', gap: 6 }}
                                >
                                    <Image
                                        source={item.img}
                                        style={{ width: 46, height: 46, resizeMode: 'contain' }}
                                    />
                                    <Text style={{
                                        color: 'gray',
                                        fontSize: 14,
                                        fontFamily: 'Inter-Medium',
                                        textAlign: 'center',
                                    }}>
                                        {item.title}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        ))}
                    </View>

                </ScrollView>

            </View>


        </View>
    )
}

export default HomeScreen