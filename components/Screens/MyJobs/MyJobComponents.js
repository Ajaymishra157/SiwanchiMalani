import { View, Text, Image, TouchableOpacity, Alert } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';


const MyJobComponents = (props) => {
    const navigation = useNavigation();
    const jobtitleLogo = require("../../../assets/jobtitle.png");
    const edit = require("../../../assets/edit.png");
    const deletepng = require("../../../assets/bin.png");
    const calender = require("../../../assets/calendarblack.png");
    const id = props.id;
    const onDelete = props.onDelete;
    const jobTitle = props.title;
    const companyName = props.companyName;
    const entrydate = props.date;
    const jobtitlelogo2 = require("../../../assets/titleblack.png");


    const deleteJob = async () => {
        const response = await fetch(API_ENDPOINTS.JOB_DELETE, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ job_id: id }),
        });
        const result = await response.json();
        if (result.code == "200") {
            onDelete(id)
        }
        else {
        }

    }

    const handleDelete = () => {
        Alert.alert(
            'Confirm Deletion',
            'Are you sure to delete the job with id = ' + id + '?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'OK', onPress: () => deleteJob() },
            ],
            { cancelable: false }
        );
    };

    const handleEdit = () => {
        Alert.alert(
            'Confirm Edit',
            'Are you sure to edit the job with id = ' + id + '?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Yes', onPress: () => moveToUpdate() },
            ],
            { cancelable: false }
        );
    };

    const moveToUpdate = () => {
        navigation.navigate("UpdateJob", { id });
    }

    return (
        <View>
            <View style={{ gap: 5, margin: 5, backgroundColor: "white", padding: 5, shadowColor: "gray", elevation: 5, borderRadius: 5, flexDirection: "row", justifyContent: "space-between" }}>
                <View>
                    <View style={{ flexDirection: "row", gap: 5 }}>
                        <View style={{ alignItems: "center", justifyContent: "center", }}>
                            <Image source={jobtitlelogo2} style={{ height: 40, width: 40 }} />
                        </View>

                        <View>
                            <View><Text style={{ color: "gray", fontFamily: "Inter-Bold", fontSize: 14 }}>{jobTitle}</Text></View>
                            <View><Text style={{ color: "gray", fontFamily: "Inter-Regular", fontSize: 13 }}>{companyName}</Text></View>
                            <View><Text style={{ color: "gray", fontFamily: "Inter-Regular", fontSize: 12 }}>Jobid : ({id})</Text></View>

                        </View>
                    </View>

                    <View style={{ flexDirection: "row", gap: 5 }}>
                        <View><Image source={calender} style={{ height: 20, width: 20 }} /></View>
                        <View><Text style={{ color: "gray", fontFamily: "Inter-Regular" }}>Posted on : {entrydate.substring(0, 10)}</Text></View>
                    </View>
                </View>


                <View style={{ gap: 5, justifyContent: "space-between" }}>
                    <TouchableOpacity onPress={handleEdit}><Image source={edit} style={{ height: 30, width: 30 }} /></TouchableOpacity>
                    <TouchableOpacity onPress={handleDelete}><Image source={deletepng} style={{ height: 30, width: 30 }} /></TouchableOpacity>
                </View>



            </View>
        </View>
    )
}

export default MyJobComponents