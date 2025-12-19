import { View, Text, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import HeaderwithBack from '../../Common/HeaderwithBack'
import { useNavigation } from '@react-navigation/native'
import { useSafeAreaFrame } from 'react-native-safe-area-context'


const Home_Select_Gender = () => {

    const maleIcon = require("../../../assets/Frame4.png");
    const femaleIcon = require("../../../assets/Frame3.png");
    const selectedicon = require("../../../assets/check.png");
    const [gender, setgender] = useState(null);
    const navigation = useNavigation();
    const [error, seterror] = useState(false)

    const moveToForm = () => {
        if (gender) {
            navigation.navigate("Form_Filter", { "gender": gender });
        }
        else {
            seterror(true);
        }
    }


    return (
        <View style={{ backgroundColor: "white", flex: 1 }}>
            <HeaderwithBack />

            <View style={{ justifyContent: "space-evenly", alignItems: "center", flex: 1, borderTopWidth: 0.2, borderTopColor: "gray" }}>
                <View style={{}}>
                    <View>
                        <Text style={{ fontFamily: "Inter-Bold", color: "#656B79", fontSize: 25 }}>Looking for</Text>
                    </View>
                </View>


                <View style={{ flexDirection: "row", gap: 50 }}>
                    <View style={{ alignItems: "center", gap: 5 }}>

                        {
                            gender == "Male" ? (<View style={{ alignItems: "center" }}>
                                <Image source={selectedicon} style={{ height: 20, width: 20 }} />
                            </View>) : <View style={{ height: 20, width: 20 }}></View>
                        }


                        <TouchableOpacity onPress={() => setgender('Male')} >
                            <Image source={maleIcon} style={{ height: 115, width: 115, }} />
                        </TouchableOpacity>
                        <Text style={{ color: gender == "Male" ? "#0A87FF" : "#0A87FF", fontFamily: "Inter-Bold" }}>Male</Text>
                    </View>



                    <View style={{ alignItems: "center", marginVertical: 5 }}>
                        {
                            gender == "Female" ? (<View style={{ alignItems: "center" }}>
                                <Image source={selectedicon} style={{ height: 20, width: 20 }} />
                            </View>) : <View style={{ height: 20, width: 20 }}></View>
                        }
                        <TouchableOpacity onPress={() => setgender('Female')} style={{ shadowColor: "red", elevation: 5, shadowRadius: 5, shadowOffset: 5 }}>
                            <Image source={femaleIcon} style={{ height: 115, width: 115 }} />
                        </TouchableOpacity>
                        <Text style={{ color: gender == "Female" ? "#E92693" : "#E92693", fontFamily: "Inter-Bold" }}>Female</Text>
                    </View>


                </View>

                {
                    error?( <View>
                        <Text style={{ color: "red", fontSize: 15, fontFamily: "Inter-Regular" }}>Please select a gender</Text>
                    </View>):<View style={{ height:15 }}></View>
                }
               



                <View style={{ width: "100%" }}>
                    <View style={{ width: "100%", alignItems: "center" }}>
                        <TouchableOpacity onPress={moveToForm} style={{ backgroundColor: "#1485FD", width: "80%", paddingVertical: 10, alignItems: "center" }}>
                            <Text style={{ color: "white", fontSize: 18, fontFamily: "Inter-SemiBold" }}>NEXT</Text>
                        </TouchableOpacity>
                    </View>
                </View>

            </View>
        </View>
    )
}

export default Home_Select_Gender