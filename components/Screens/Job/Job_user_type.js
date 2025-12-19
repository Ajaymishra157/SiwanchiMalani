import { View, Text, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import HeaderwithBack from '../../Common/HeaderwithBack'
import { useNavigation } from '@react-navigation/native'

const Job_user_type = () => {
    const selectedicon = require("../../../assets/check.png");
    const maleIcon = require("../../../assets/man.png");
    const needjobicon = require("../../../assets/male1.png")
    const [usertype, setUsertype] = useState(null);
    const navigation = useNavigation();
    const [error, seterror] = useState(false);

    const moveToForm = () => {
        if (usertype === "Recruiter") {
            navigation.navigate("Navigation_Job_Post", { screen: "JobPost" });
        } else if (usertype === "NeedJob") {
            navigation.navigate("Navigation_Job", { screen: "HomeScreen_Job" });
        } else {
            seterror(true);
        }
    };
    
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
                            usertype == "Recruiter" ? (<View style={{ alignItems: "center" }}>
                                <Image source={selectedicon} style={{ height: 20, width: 20 }} />
                            </View>) : <View style={{ height: 20, width: 20 }}></View>
                        }


                        <TouchableOpacity onPress={() => setUsertype('Recruiter')} >
                            <Image source={maleIcon} style={{ height: 115, width: 115, }} />
                        </TouchableOpacity>
                        <Text style={{ color: usertype == "Recruiter" ? "#0A87FF" : "#000", fontFamily: "Inter-Bold" }}>Recruiter</Text>
                    </View>

                    <View style={{ alignItems: "center", marginVertical: 5 }}>
                        {
                            usertype == "NeedJob" ? (<View style={{ alignItems: "center" }}>
                                <Image source={selectedicon} style={{ height: 20, width: 20 }} />
                            </View>) : <View style={{ height: 20, width: 20 }}></View>
                        }
                        <TouchableOpacity onPress={() => setUsertype('NeedJob')} style={{ shadowColor: "red", elevation: 5, shadowRadius: 5, shadowOffset: 5 }}>
                            <Image source={needjobicon} style={{ height: 115, width: 115 }} />
                        </TouchableOpacity>
                        <Text style={{ color: usertype == "NeedJob" ? "#0A87FF" : "#000", fontFamily: "Inter-Bold", marginTop:4 }}>Need Job</Text>
                    </View>


                </View>

                {
                    error?( <View>
                        <Text style={{ color: "red", fontSize: 15, fontFamily: "Inter-Regular" }}>Please select a user type</Text>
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

export default Job_user_type