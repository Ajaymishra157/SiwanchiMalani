import { View, Text, Image } from 'react-native'
import React from 'react'
import { useRoute } from '@react-navigation/native';


const JobListComponent = (props) => {
    const jobtitleLogo = require("../../../assets/jobtitle.png");
    const rightArrow = require("../../../assets/right-arrow.png");
    const experinceLogo = require("../../../assets/quality.png");
    const skillLogo = require("../../../assets/skill.png");


    const skilllogo2 = require("../../../assets/skillblack.png");
    const jobtitlelogo2 = require("../../../assets/titleblack.png");
    const experinceLogo2 = require("../../../assets/qualityblack.png");


    const route = useRoute();
    const job_title = props.job_title;
    const job_company_name = props.job_company_name;
    const job_experience = props.job_experience;
    const job_required_skills = props.job_required_skills;

    return (
        <View style={{ gap: 5, margin:5, backgroundColor:"white", padding:10, shadowColor:"gray", elevation:5, borderRadius:5}}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center"}}>
                <View style={{ flexDirection: "row", gap: 5 }}>
                    <View style={{alignItems:"center", justifyContent:"center"}}><Image source={jobtitlelogo2} style={{ height: 25, width: 25 }} /></View>
                    <View>
                        <View><Text style={{  color: "gray", fontFamily:"Inter-Bold", fontSize:15 }}>{job_title?job_title:""}</Text></View>
                        <View><Text style={{ color: "gray", fontFamily:"Inter-SemiBold", fontSize:13 }}>{job_company_name}</Text></View>
                    </View>
                </View>
                <View><Image source={rightArrow} style={{ height: 30, width: 30 }} /></View>
            </View>


            <View style={{ width:"90%",}}>
                <View style={{flexDirection:"row", alignItems:"center", gap:5}}>
                    <View><Image source={experinceLogo2} style={{ height: 25, width: 25 }} /></View>
                    <View><Text style={{color: "gray", fontFamily:"Inter-Regular" }}>Experience : {job_experience}</Text></View>
                </View>
                <View style={{flexDirection:"row", alignItems:"center", gap:5}}>
                    <Image source={skilllogo2} style={{height:25, width:25}} />
                    <View><Text style={{  fontFamily:"Inter-Regular", color: "gray" }}>Skills : {job_required_skills} </Text></View>
                </View>
            </View>


        </View>
    )
}

export default JobListComponent