import { View, Text, ScrollView, TextInput, TouchableOpacity, Modal, StyleSheet, FlatList, KeyboardAvoidingView, Platform, Keyboard } from 'react-native'
import React, { useEffect, useState } from 'react'
import Header2 from '../../Common/Header2'
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';


const Registration = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const id = route.params.id;

    // Form states
    const [firstname, setfirstname] = useState('');
    const [secondName, setsecondName] = useState('');
    const [surname, setsurname] = useState('');

    // Dropdown states
    const [surnameList, setSurnameList] = useState([]);
    console.log("fetch surname list do na", surnameList);
    const [originalsurnamelist, setOriginalsurnamelist] = useState([]);
    const [city, setcity] = useState('Please select...');
    const [Nativecity, setNativecity] = useState('Please select...');

    // Modal states
    const [surnameModal, setSurnameModal] = useState(false);
    const [cityModal, setCityModal] = useState(false);
    const [nativeCityModal, setNativeCityModal] = useState(false);

    // Search states
    const [surnameSearch, setSurnameSearch] = useState('');
    const [citySearch, setCitySearch] = useState('');
    const [nativeCitySearch, setNativeCitySearch] = useState('');

    // Error states
    const [firstnameerror, setFirstNameError] = useState(false);
    const [middleNameError, setMiddleNameError] = useState(false);
    const [lastNameError, setLastNameError] = useState(false);
    const [cityerror, setCityError] = useState(false);
    const [nativecityError, setNativeCityError] = useState(false);

    const [keyboardVisible, setKeyboardVisible] = useState(false);

    const [userId, setUserID] = useState(null);

    // City data
    // const cityList = [
    //     "Surat", "Baroda", "Ahmedabad", "Kach", "Gandhinagar", "Hyderabad",
    //     "Mumbai", "Pune", "Chennai", "Bengaluru", "Kochi", "Kolkata",
    //     "Agra", "Ayodhya", "Varanashi", "Kullu", "Muri", "Ranchi",
    //     "Jalandhar", "Amritsar", "Patna", "Bhagalpur"
    // ].map(city => ({ City: city }));

    // const nativeCityList = [
    //     "Surat", "Baroda", "Ahmedabad", "Kach", "Gandhinagar",
    //     "Kullu", "Muri", "Ranchi", "Jalandhar", "Amritsar",
    //     "Patna", "Bhagalpur"
    // ].map(city => ({ City: city }));

    const [cityList, setCityList] = useState([]);
    const [nativeCityList, setNativeCityList] = useState([]);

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



    useEffect(() => {
        fetchcitylist();
    }, []);

    // Colors
    const colors = {
        primary: '#fe0000',
        primaryDark: '#fe0000',
        text: '#1a1a1a',
        textLight: '#666',
        border: '#ddd',
        background: '#f8f9fa',
        error: '#dc3545',
        white: '#fff',
        modalBackground: 'rgba(0, 0, 0, 0.5)'
    };

    useFocusEffect(
        React.useCallback(() => {
            const fetchid = async () => {
                const storedUserId = await AsyncStorage.getItem('userId');
                setUserID(storedUserId);
            };
            fetchid();
            if (userId) {
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'MyApp' }],
                });
            }
        }, [userId])
    );

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
            setKeyboardVisible(true);
        });
        const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
            setKeyboardVisible(false);
        });

        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, []);

    // Filter functions
    const getFilteredCities = () => {
        if (!citySearch) return cityList;
        return cityList.filter(item =>
            item.city.toLowerCase().includes(citySearch.toLowerCase())
        );
    };


    const getFilteredNativeCities = () => {
        if (!nativeCitySearch) return nativeCityList;
        return nativeCityList.filter(item =>
            item.city.toLowerCase().includes(nativeCitySearch.toLowerCase())
        );
    };

    const getFilteredSurnames = () => {
        if (!surnameSearch) return surnameList;
        return surnameList.filter(item =>
            item.surname.toLowerCase().includes(surnameSearch.toLowerCase())
        );
    };

    const goTonextform = async () => {
        const response = await fetch(API_ENDPOINTS.FIRST_HALF_REGISTRATION, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                member_id: id,
                member_name: firstname,
                member_middel_name: secondName,
                member_last_name: surname,
                member_city_name: city,
                member_native_place: Nativecity,
            }),
        });
        const result = await response.json();
        if (result.code == "200") {
            await AsyncStorage.setItem("isUserLoggedIN", "Yes");
            await AsyncStorage.setItem("userId", id);
            navigation.navigate("Registration2", { id });
        }
    };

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

        if (city === "Please select...") {
            setCityError(true);
            isValid = false;
        } else {
            setCityError(false);
        }

        if (Nativecity === "Please select...") {
            setNativeCityError(true);
            isValid = false;
        } else {
            setNativeCityError(false);
        }

        if (isValid) {
            goTonextform();
        }
    };

    const fetchSurnameList = async () => {
        const response = await fetch(API_ENDPOINTS.SURNAME_LIST_PROFILE, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({}),
        });
        const result = await response.json();
        if (result.code == "200") {
            setOriginalsurnamelist(result.Payload);
            setSurnameList(result.payload);
        } else {
            console.log("code 400");
        }
    };

    useEffect(() => {
        fetchSurnameList();
    }, []);



    const renderCityItem = ({ item, isNative = false }) => {
        const isSelected = isNative ? Nativecity === item.city : city === item.city;

        const onPress = () => {
            if (isNative) {
                setNativecity(item.city);
                setNativeCityModal(false);
                setNativeCitySearch('');
            } else {
                setcity(item.city);
                setCityModal(false);
                setCitySearch('');
            }
        };

        return (
            <TouchableOpacity
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 15,
                    marginHorizontal: 10,
                    marginVertical: 5,
                    borderRadius: 10,
                    backgroundColor: isSelected ? colors.primary + '15' : colors.white,
                    borderWidth: 1,
                    borderColor: isSelected ? colors.primary : colors.border,
                }}
                onPress={onPress}
            >
                <View style={{
                    width: 20,
                    height: 20,
                    borderRadius: 10,
                    borderWidth: 2,
                    borderColor: isSelected ? colors.primary : colors.border,
                    marginRight: 12,
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    {isSelected && (
                        <View style={{
                            width: 10,
                            height: 10,
                            borderRadius: 5,
                            backgroundColor: colors.primary,
                        }} />
                    )}
                </View>
                <Text style={{
                    fontSize: 16,
                    fontFamily: "Inter-Medium",
                    color: isSelected ? colors.primary : colors.text,
                }}>
                    {item.city} {/* ✅ lowercase to match API */}
                </Text>
            </TouchableOpacity>
        );
    };


    const renderSurnameItem = ({ item }) => {
        const isSelected = surname === item.surname;
        return (
            <TouchableOpacity
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    padding: 15,
                    marginHorizontal: 10,
                    marginVertical: 5,
                    borderRadius: 10,
                    backgroundColor: isSelected ? colors.primary + '15' : colors.white,
                    borderWidth: 1,
                    borderColor: isSelected ? colors.primary : colors.border,
                }}
                onPress={() => {
                    setsurname(item.surname);
                    setSurnameModal(false);
                    setSurnameSearch('');
                }}
            >
                <View style={{
                    width: 20,
                    height: 20,
                    borderRadius: 10,
                    borderWidth: 2,
                    borderColor: isSelected ? colors.primary : colors.border,
                    marginRight: 12,
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    {isSelected && (
                        <View style={{
                            width: 10,
                            height: 10,
                            borderRadius: 5,
                            backgroundColor: colors.primary,
                        }} />
                    )}
                </View>
                <Text style={{
                    fontSize: 16,
                    fontFamily: "Inter-Medium",
                    color: isSelected ? colors.primary : colors.text,
                }}>
                    {item.surname}
                </Text>
            </TouchableOpacity>
        );
    };

    return (

        <View style={{ backgroundColor: colors.white }}>
            <Header2 />

            <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps='handled'
                contentContainerStyle={{ paddingBottom: keyboardVisible ? 100 : 50, flexGrow: 1, }}
            >
                <View style={{
                    padding: 20,
                    backgroundColor: colors.white,
                }}>
                    {/* Form Header */}
                    <View style={{ marginBottom: 25, justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{
                            fontSize: 24,
                            fontFamily: "Inter-Bold",
                            color: colors.text,
                            marginBottom: 5,
                        }}>
                            Complete Your Profile
                        </Text>
                        <Text style={{
                            fontSize: 14,
                            fontFamily: "Inter-Regular",
                            color: colors.textLight,
                        }}>
                            Please Provide Your Basic Information to continue
                        </Text>
                    </View>

                    {/* Full Name Section */}
                    <View style={{ marginBottom: 25 }}>
                        <Text style={{
                            fontSize: 16,
                            fontFamily: "Inter-SemiBold",
                            color: colors.text,
                            marginBottom: 12,
                        }}>
                            Full Name
                        </Text>

                        {/* Surname Dropdown */}
                        <TouchableOpacity
                            style={{
                                borderWidth: 1,
                                borderColor: lastNameError ? colors.error : colors.border,
                                borderRadius: 12,
                                paddingHorizontal: 16,
                                paddingVertical: 14,
                                marginBottom: lastNameError ? 2 : 12,
                                backgroundColor: colors.background,
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                            }}
                            onPress={() => setSurnameModal(true)}
                        >
                            <Text style={{
                                fontSize: 16,
                                fontFamily: "Inter-Regular",
                                color: surname ? colors.text : colors.textLight,
                            }}>
                                {surname || "Select surname (gotra)"}
                            </Text>
                            <Ionicons
                                name={surnameModal ? 'chevron-up' : 'chevron-down'}
                                size={22}
                                color={colors.textLight}
                            />

                        </TouchableOpacity>

                        {lastNameError && (
                            <Text style={{
                                color: colors.error,
                                fontSize: 12,
                                fontFamily: "Inter-Regular",
                                marginBottom: 10, paddingLeft: 10
                            }}>
                                Please select surname (gotra)
                            </Text>
                        )}
                        {/* First Name Input */}
                        <View style={{
                            borderWidth: 1,
                            borderColor: firstnameerror ? colors.error : colors.border,
                            borderRadius: 12,
                            marginBottom: firstnameerror ? 2 : 12,
                            overflow: 'hidden',
                        }}>
                            <TextInput
                                value={firstname}
                                onChangeText={(fn) => {
                                    setfirstname(fn);
                                    if (fn) setFirstNameError(false);
                                }}
                                placeholder="First Name"
                                placeholderTextColor={colors.textLight}
                                style={{
                                    paddingHorizontal: 16,
                                    paddingVertical: 14,
                                    fontSize: 16,
                                    fontFamily: "Inter-Regular",
                                    color: colors.text,
                                    backgroundColor: colors.white,
                                }}
                            />
                        </View>

                        {firstnameerror && (
                            <Text style={{
                                color: colors.error,
                                fontSize: 12,
                                fontFamily: "Inter-Regular",
                                marginBottom: 10, paddingLeft: 10
                            }}>
                                Please enter first name
                            </Text>
                        )}

                        {/* Middle Name Input */}
                        <View style={{
                            borderWidth: 1,
                            borderColor: middleNameError ? colors.error : colors.border,
                            borderRadius: 12,
                            overflow: 'hidden',
                        }}>
                            <TextInput
                                value={secondName}
                                onChangeText={(sn) => {
                                    setsecondName(sn);
                                    if (sn) setMiddleNameError(false);
                                }}
                                placeholder="Father/Husband Name"
                                placeholderTextColor={colors.textLight}
                                style={{
                                    paddingHorizontal: 16,
                                    paddingVertical: 14,
                                    fontSize: 16,
                                    fontFamily: "Inter-Regular",
                                    color: colors.text,
                                    backgroundColor: colors.white,
                                }}
                            />
                        </View>

                        {middleNameError && (
                            <Text style={{
                                color: colors.error,
                                fontSize: 12,
                                fontFamily: "Inter-Regular",
                                marginBottom: 2, paddingLeft: 10
                            }}>
                                Please enter father/husband name
                            </Text>
                        )}


                    </View>

                    {/* City Dropdown */}
                    <View style={{ marginBottom: 25 }}>
                        <Text style={{
                            fontSize: 16,
                            fontFamily: "Inter-SemiBold",
                            color: colors.text,
                            marginBottom: 12,
                        }}>
                            Current City
                        </Text>

                        <TouchableOpacity
                            style={{
                                borderWidth: 1,
                                borderColor: cityerror ? colors.error : colors.border,
                                borderRadius: 12,
                                paddingHorizontal: 16,
                                paddingVertical: 14,
                                backgroundColor: colors.background,
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: cityerror ? 2 : 10
                            }}
                            onPress={() => setCityModal(true)}
                        >
                            <Text style={{
                                fontSize: 16,
                                fontFamily: "Inter-Regular",
                                color: city === "Please select..." ? colors.textLight : colors.text,
                            }}>
                                {city}
                            </Text>
                            <Ionicons
                                name={cityModal ? 'chevron-up' : 'chevron-down'}
                                size={22}
                                color={colors.textLight}
                            />

                        </TouchableOpacity>

                        {cityerror && (
                            <Text style={{
                                color: colors.error,
                                fontSize: 12,
                                fontFamily: "Inter-Regular",
                                marginBottom: 2, paddingLeft: 10
                            }}>
                                Please select city
                            </Text>
                        )}
                    </View>

                    {/* Native City Dropdown */}
                    <View style={{ marginBottom: 30 }}>
                        <Text style={{
                            fontSize: 16,
                            fontFamily: "Inter-SemiBold",
                            color: colors.text,
                            marginBottom: 12,
                        }}>
                            Native City
                        </Text>

                        <TouchableOpacity
                            style={{
                                borderWidth: 1,
                                borderColor: nativecityError ? colors.error : colors.border,
                                borderRadius: 12,
                                paddingHorizontal: 16,
                                paddingVertical: 14,
                                backgroundColor: colors.background,
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                marginBottom: nativecityError ? 2 : 5
                            }}
                            onPress={() => setNativeCityModal(true)}
                        >
                            <Text style={{
                                fontSize: 16,
                                fontFamily: "Inter-Regular",
                                color: Nativecity === "Please select..." ? colors.textLight : colors.text,
                            }}>
                                {Nativecity}
                            </Text>
                            <Ionicons
                                name={nativeCityModal ? 'chevron-up' : 'chevron-down'}
                                size={22}
                                color={colors.textLight}
                            />
                        </TouchableOpacity>

                        {nativecityError && (
                            <Text style={{
                                color: colors.error,
                                fontSize: 12,
                                fontFamily: "Inter-Regular",
                                marginBottom: 2, paddingLeft: 10
                            }}>
                                Please select native city
                            </Text>
                        )}
                    </View>

                    {/* Submit Button */}
                    <TouchableOpacity
                        style={{
                            backgroundColor: colors.primary,
                            borderRadius: 12,
                            paddingVertical: 8,
                            alignItems: 'center',
                            shadowColor: colors.primary,
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 0.3,
                            shadowRadius: 8,
                            elevation: 5,
                        }}
                        onPress={validator}
                        activeOpacity={0.9}
                    >
                        <Text style={{
                            color: colors.white,
                            fontSize: 18,
                            fontFamily: "Inter-Bold",
                        }}>
                            Save and Continue
                        </Text>


                    </TouchableOpacity>
                </View>
            </ScrollView>


            {/* City Modal */}
            <Modal
                visible={cityModal}
                transparent
                animationType="slide"
                onRequestClose={() => setCityModal(false)}
            >
                <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                        setCityModal(false);
                        setCitySearch('');
                    }}
                    style={{ flex: 1, backgroundColor: colors.modalBackground }}
                >
                    <TouchableOpacity
                        activeOpacity={1}
                        style={{
                            backgroundColor: colors.white,
                            maxHeight: '70%',
                            marginTop: 'auto',
                            borderTopLeftRadius: 22,
                            borderTopRightRadius: 22,
                            paddingBottom: 20,
                            position: 'relative', // 🔑 for cross icon
                        }}
                    >
                        {/* ❌ Cross Icon */}
                        <TouchableOpacity
                            onPress={() => {
                                setCityModal(false);
                                setCitySearch('');
                            }}
                            style={{
                                position: 'absolute',
                                top: 10,
                                right: 10,
                                zIndex: 20,
                                backgroundColor: colors.background,
                                borderRadius: 20,
                                padding: 6,
                            }}
                            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        >
                            <Ionicons name="close" size={22} color={colors.text} />
                        </TouchableOpacity>

                        {/* Header */}
                        <View
                            style={{
                                paddingVertical: 14,
                                paddingHorizontal: 20,
                                borderBottomWidth: 1,
                                borderBottomColor: colors.border,
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 18,
                                    fontFamily: 'Inter-SemiBold',
                                    color: colors.text,
                                }}
                            >
                                Select City
                            </Text>
                        </View>

                        {/* Search */}
                        <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    borderWidth: 1,
                                    borderColor: colors.border,
                                    borderRadius: 14,
                                    backgroundColor: colors.background,
                                    paddingHorizontal: 12,
                                    height: 48,
                                }}
                            >
                                <Ionicons
                                    name="search-outline"
                                    size={20}
                                    color={colors.textLight}
                                    style={{ marginRight: 8 }}
                                />

                                <TextInput
                                    placeholder="Search city..."
                                    placeholderTextColor={colors.textLight}
                                    value={citySearch}
                                    onChangeText={setCitySearch}
                                    style={{
                                        flex: 1,
                                        fontSize: 15,
                                        fontFamily: 'Inter-Regular',
                                        color: colors.text,
                                        paddingVertical: 0,
                                    }}
                                />

                                {citySearch.length > 0 && (
                                    <TouchableOpacity
                                        onPress={() => setCitySearch('')}
                                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                    >
                                        <Ionicons
                                            name="close-circle"
                                            size={20}
                                            color={colors.textLight}
                                        />
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>

                        {/* List */}
                        <FlatList
                            keyboardShouldPersistTaps="handled"
                            data={getFilteredCities()}
                            renderItem={({ item }) => renderCityItem({ item })}
                            keyExtractor={(item, index) => `city-${index}`}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ paddingBottom: 20 }}
                        />
                    </TouchableOpacity>
                </TouchableOpacity>
            </Modal>




            {/* Native City Modal */}
            <Modal
                visible={nativeCityModal}
                transparent
                animationType="slide"
                onRequestClose={() => setNativeCityModal(false)}
            >
                <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                        setNativeCityModal(false);
                        setNativeCitySearch('');
                    }}
                    style={{ flex: 1, backgroundColor: colors.modalBackground }}
                >
                    <TouchableOpacity
                        activeOpacity={1}
                        style={{
                            backgroundColor: colors.white,
                            maxHeight: '70%',
                            marginTop: 'auto',
                            borderTopLeftRadius: 22,
                            borderTopRightRadius: 22,
                            paddingBottom: 20,
                            position: 'relative', // 🔑 for cross
                        }}
                    >
                        {/* ❌ Cross Icon */}
                        <TouchableOpacity
                            onPress={() => {
                                setNativeCityModal(false);
                                setNativeCitySearch('');
                            }}
                            style={{
                                position: 'absolute',
                                top: 10,
                                right: 10,
                                zIndex: 20,
                                backgroundColor: colors.background,
                                borderRadius: 20,
                                padding: 6,
                            }}
                            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        >
                            <Ionicons name="close" size={22} color={colors.text} />
                        </TouchableOpacity>

                        {/* Header */}
                        <View
                            style={{
                                paddingVertical: 14,
                                paddingHorizontal: 20,
                                borderBottomWidth: 1,
                                borderBottomColor: colors.border,
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 18,
                                    fontFamily: 'Inter-SemiBold',
                                    color: colors.text,
                                }}
                            >
                                Select Native City
                            </Text>
                        </View>

                        {/* Search */}
                        <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    borderWidth: 1,
                                    borderColor: colors.border,
                                    borderRadius: 14,
                                    backgroundColor: colors.background,
                                    paddingHorizontal: 12,
                                    height: 48,
                                }}
                            >
                                <Ionicons
                                    name="search-outline"
                                    size={20}
                                    color={colors.textLight}
                                    style={{ marginRight: 8 }}
                                />

                                <TextInput
                                    placeholder="Search native city..."
                                    placeholderTextColor={colors.textLight}
                                    value={nativeCitySearch}
                                    onChangeText={setNativeCitySearch}
                                    style={{
                                        flex: 1,
                                        fontSize: 15,
                                        fontFamily: 'Inter-Regular',
                                        color: colors.text,
                                        paddingVertical: 0,
                                    }}
                                />

                                {nativeCitySearch.length > 0 && (
                                    <TouchableOpacity
                                        onPress={() => setNativeCitySearch('')}
                                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                    >
                                        <Ionicons
                                            name="close-circle"
                                            size={20}
                                            color={colors.textLight}
                                        />
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>

                        {/* List */}
                        <FlatList
                            keyboardShouldPersistTaps="handled"
                            data={getFilteredNativeCities()}
                            renderItem={({ item }) =>
                                renderCityItem({ item, isNative: true })
                            }
                            keyExtractor={(item, index) => `native-${index}`}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ paddingBottom: 20 }}
                        />
                    </TouchableOpacity>
                </TouchableOpacity>
            </Modal>



            {/* Surname Modal */}

            <Modal
                visible={surnameModal}
                transparent
                animationType="slide"
                onRequestClose={() => setSurnameModal(false)}
            >
                <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => {
                        setSurnameModal(false);
                        setSurnameSearch('');
                    }}
                    style={{
                        flex: 1,
                        backgroundColor: colors.modalBackground,
                    }}
                >




                    <TouchableOpacity
                        activeOpacity={1}
                        style={{
                            backgroundColor: colors.white,
                            maxHeight: '70%',
                            marginTop: 'auto',
                            borderTopLeftRadius: 22,
                            borderTopRightRadius: 22,
                            paddingBottom: 20,
                            position: 'relative', // 👈 REQUIRED
                        }}
                    >
                        {/* ❌ CROSS ICON (TOP RIGHT) */}
                        <TouchableOpacity
                            onPress={() => {
                                setSurnameModal(false);
                                setSurnameSearch('');
                            }}
                            style={{
                                position: 'absolute',
                                top: 10,
                                right: 10,
                                zIndex: 20,
                                backgroundColor: colors.background,
                                borderRadius: 20,
                                padding: 6,
                            }}
                            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        >
                            <Ionicons name="close" size={22} color={colors.text} />
                        </TouchableOpacity>

                        {/* Header */}
                        <View
                            style={{
                                paddingVertical: 14,
                                paddingHorizontal: 20,
                                borderBottomWidth: 1,
                                borderBottomColor: colors.border,
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 18,
                                    fontFamily: 'Inter-SemiBold',
                                    color: colors.text,
                                }}
                            >
                                Select Surname
                            </Text>
                        </View>

                        {/* Search */}
                        {/* Search */}
                        <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
                            <View
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    borderWidth: 1,
                                    borderColor: colors.border,
                                    borderRadius: 14,
                                    backgroundColor: colors.background,
                                    paddingHorizontal: 12,
                                    height: 48,
                                }}
                            >
                                {/* Search Icon */}
                                <Ionicons
                                    name="search-outline"
                                    size={20}
                                    color={colors.textLight}
                                    style={{ marginRight: 8 }}
                                />

                                {/* Input */}
                                <TextInput
                                    placeholder="Search surname..."
                                    placeholderTextColor={colors.textLight}
                                    value={surnameSearch}
                                    onChangeText={setSurnameSearch}
                                    style={{
                                        flex: 1,
                                        fontSize: 15,
                                        fontFamily: 'Inter-Regular',
                                        color: colors.text,
                                        paddingVertical: 0, // IMPORTANT
                                    }}
                                />

                                {/* Clear Icon */}
                                {surnameSearch.length > 0 && (
                                    <TouchableOpacity
                                        onPress={() => setSurnameSearch('')}
                                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                                    >
                                        <Ionicons
                                            name="close-circle"
                                            size={20}
                                            color={colors.textLight}
                                        />
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>


                        {/* List */}
                        <FlatList
                            keyboardShouldPersistTaps="handled"
                            data={getFilteredSurnames()}
                            renderItem={renderSurnameItem}
                            keyExtractor={(item, index) => `surname-${index}`}
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{
                                paddingBottom: 20,
                            }}
                        />
                    </TouchableOpacity>
                </TouchableOpacity>
            </Modal>


        </View>

    )
}

export default Registration