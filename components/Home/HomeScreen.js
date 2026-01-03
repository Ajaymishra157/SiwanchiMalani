import { View, Text, Image, ScrollView, TouchableOpacity, BackHandler, Modal } from 'react-native'
import React, { useCallback, useState } from 'react'
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import SearchBar from '../Common/SearchBar';
import Header from '../Common/Header';
import RNExitApp from 'react-native-exit-app';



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

    const [CloseAppModal, setCloseAppModal] = useState(false)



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
                                    borderBottomWidth: index < 9 ? 0.5 : 0,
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

export default HomeScreen