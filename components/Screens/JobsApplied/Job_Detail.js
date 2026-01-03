import { View, Text, Image, ScrollView, TouchableOpacity, Modal } from 'react-native'
import React, { useState, useEffect } from 'react'
import HeaderwithBack from '../../Common/HeaderwithBack'
import { useRoute, useNavigation } from '@react-navigation/native'
import DocumentPicker from 'react-native-document-picker'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_ENDPOINTS } from '../../Constant/ApiConstant'


const Job_Detail = () => {
    const [userId, setuserId] = useState(null);
    const navigation = useNavigation();
    const rightArrow = require("../../../assets/right-arrow.png");
    const location = require("../../../assets/location.png");
    const rupeelogo = require("../../../assets/rupee.png");
    const education = require("../../../assets/book.png");
    const star = require("../../../assets/star.png");
    const location2 = require("../../../assets/location2.png");
    const email = require("../../../assets/email.png");
    const skill2 = require("../../../assets/skill2.png");
    const phone = require("../../../assets/phone.png");
    const route = useRoute();
    const loadingGif = require("../../../assets/giphy.gif");
    const [loadingGifModal, setLoadingGifModal] = useState(false)
    const [modalSuccess, setModalSuccess] = useState(false)
    const successGif = require("../../../assets/giphy2.gif")
    const [data, setData] = useState(null);
    const id = route.params.id;

    const [appllied, setapplied] = useState(true);

    const fetchJobDetail = async () => {
        const response = await fetch(API_ENDPOINTS.JOB_DETAIL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ job_id: id, member_id: userId }),
        });
        const result = await response.json();
        if (result.code == "200") {
            setapplied(true)
            setData(result.payload[0]);
        }
        else if (result.code == "201") {
            setapplied(false);
            setData(result.payload[0]);
        }
    }

    useEffect(() => {
        const fetchData = async () => {
            const storedUserId = await AsyncStorage.getItem('userId');
            setuserId(storedUserId);
        };

        fetchData()
        if (userId && id) {
            fetchJobDetail()
        }
    }, [id, userId])


    const [singleFile, setSingleFile] = useState(null);

    const selectFile = async () => {
        try {
            const res = await DocumentPicker.pick({
                type: [DocumentPicker.types.allFiles],
            });

            uploadFile(res[0]);

        } catch (err) {
            if (DocumentPicker.isCancel(err)) {
                alert('Canceled');
            } else {
                alert('Unknown Error: ' + JSON.stringify(err));
                throw err;
            }
        }
    };



    const uploadFile = async (file) => {
        setLoadingGifModal(true)
        const formData = new FormData();
        formData.append('file', file);
        formData.append('member_id', userId);
        formData.append("job_id", id)

        try {
            const response = await fetch(API_ENDPOINTS.RESUME_UPLOAD, {
                method: 'POST',
                body: formData,
            });

            const result = await response.json();
            if (result) {
                setLoadingGifModal(false);
                successFunction();
            }
        } catch (error) {
            console.error('Error uploading file:', error);
        }
    };


    const successFunction = () => {
        setModalSuccess(true);
        const timeout = setTimeout(async () => {
            setModalSuccess(false);
            navigation.navigate("HomeScreen_Job");

        }, 2500);
        return () => clearTimeout(timeout);
    }



    if (!data) {
        return (
            <View style={{ flex: 1 }}>
                <HeaderwithBack />
            </View>
        )
    }

    else {
        return (
            <View style={{ flex: 1, backgroundColor: "white" }}>
                <HeaderwithBack />


                <View style={{ backgroundColor: "#4D3951" }}>
                    <View style={{ marginLeft: 10 }}>
                        <View style={{ marginVertical: 20, }}>
                            <Text style={{ color: "white", fontSize: 18, fontFamily: "Inter-Bold" }}>{data.job_title}</Text>
                            <Text style={{ color: "white", fontSize: 15, fontFamily: "Inter-SemiBold" }}>{data.job_company_name}</Text>
                        </View>
                        {
                            data.job_work_mood ?
                                <View style={{ flexDirection: "row", gap: 5 }}>
                                    <Image source={location} style={{ height: 20, width: 20 }} />
                                    <Text style={{ color: "white", fontSize: 14, fontFamily: "Inter-Regular" }}>{data.job_work_mood}</Text>
                                </View>
                                : <></>
                        }


                        {data.job_salary ?
                            <View style={{ flexDirection: "row", gap: 5 }}>
                                <Image source={rupeelogo} style={{ height: 20, width: 20 }} />
                                <Text style={{ color: "white", fontSize: 14, fontFamily: "Inter-Regular" }}>{data.job_salary} (Fixed + Incentive)</Text>
                            </View> : <></>
                        }

                        {
                            data.job_type ? <View style={{ alignItems: "flex-start", marginVertical: 10 }}>
                                <View style={{ backgroundColor: "white", paddingHorizontal: 6, paddingVertical: 3, borderRadius: 8 }}><Text style={{ color: "#4D3951", fontSize: 12, fontFamily: "Inter-Bold" }}>{data.job_type}</Text></View>
                            </View> : <></>
                        }


                    </View>
                </View>

                <View style={{ paddingVertical: 5, backgroundColor: "#F5F5F5" }}><View style={{ marginHorizontal: 10, alignItems: "flex-end" }}>
                    <Text style={{ color: "black", fontFamily: "Inter-Regular", fontSize: 12 }}>Posted on : {data.entrydate.substring(0, 10)}</Text>
                </View>
                </View>


                <ScrollView >
                    <View style={{ gap: 10, marginLeft: 10 }}>
                        <View><Text style={{ color: "black", fontFamily: "Inter-Bold", fontSize: 18 }}>Job Details</Text></View>

                        <View style={{ marginLeft: 10 }}>
                            <View style={{ flexDirection: "row", gap: 5 }}>
                                <Image source={skill2} style={{ height: 25, width: 25 }} />
                                <View>
                                    <Text style={{ color: "gray", fontFamily: "Inter-SemiBold", fontSize: 16 }}>Skills</Text>
                                    <Text style={{ color: "black", fontFamily: "Inter-Regular", fontSize: 16 }}>{data.job_required_skills}</Text>
                                </View>
                            </View>
                        </View>

                        <View style={{ marginLeft: 10 }}>
                            <View style={{ flexDirection: "row", gap: 5 }}>
                                <Image source={education} style={{ height: 25, width: 25 }} />
                                <View>
                                    <Text style={{ color: "gray", fontFamily: "Inter-SemiBold", fontSize: 16 }}>Education</Text>
                                    <Text style={{ color: "black", fontFamily: "Inter-Regular", fontSize: 16 }}>{data.job_qualification}</Text>
                                </View>
                            </View>
                        </View>

                        <View style={{ marginLeft: 10 }}>
                            <View style={{ flexDirection: "row", gap: 5 }}>
                                <Image source={star} style={{ height: 25, width: 25 }} />
                                <View>
                                    <Text style={{ color: "gray", fontFamily: "Inter-SemiBold", fontSize: 16 }}>Experience</Text>
                                    <Text style={{ color: "black", fontFamily: "Inter-Regular", fontSize: 16 }}>{data.job_experience}</Text>
                                </View>
                            </View>
                        </View>

                        <View style={{ marginLeft: 10 }}>
                            <View style={{ flexDirection: "row", gap: 5 }}>
                                <Image source={location2} style={{ height: 25, width: 25 }} />
                                <View>
                                    <Text style={{ color: "gray", fontFamily: "Inter-SemiBold", fontSize: 16 }}>Address</Text>
                                    <Text style={{ color: "black", fontFamily: "Inter-Regular", fontSize: 16 }}>{data.job_address}</Text>
                                </View>
                            </View>
                        </View>

                        <View><Text style={{ color: "black", fontFamily: "Inter-Bold", fontSize: 18 }}>Job Description</Text></View>
                        <View>
                            <Text style={{ color: "gray", fontFamily: "Inter-Regular", fontSize: 15 }}>{data.job_descrpation}</Text>
                        </View>

                        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                            <Image source={phone} style={{ height: 20, width: 20 }} />

                            <View style={{ flexDirection: "row" }}><Text style={{ color: "gray", fontFamily: "Inter-Regular", fontSize: 16 }}>Contact : </Text>
                                <Text style={{ color: "black", fontFamily: "Inter-Regular", fontSize: 16 }}>{data.job_mobile_no}</Text>
                            </View>

                        </View>

                        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
                            <Image source={email} style={{ height: 20, width: 20 }} />
                            <View style={{ flexDirection: "row" }}>
                                <Text style={{ color: "gray", fontFamily: "Inter-Regular", fontSize: 16 }}>Email : </Text>
                                <Text style={{ color: "black", fontFamily: "Inter-Regular", fontSize: 16 }}>{data.job_email_id}</Text>
                            </View>

                        </View>





                    </View>
                </ScrollView>

                {
                    appllied ?

                        <View style={{ alignItems: "center", marginVertical: 10 }}>
                            <TouchableOpacity onPress={selectFile} style={{ backgroundColor: "#4D3951", borderRadius: 5, paddingVertical: 5, paddingHorizontal: 25 }}><Text style={{ color: "white", fontFamily: "Inter-Bold", fontSize: 18 }}>Apply</Text></TouchableOpacity>
                        </View> :
                        <View style={{ alignItems: "center", marginVertical: 10 }}>
                            <TouchableOpacity activeOpacity={1} style={{ backgroundColor: "#4D3951", borderRadius: 5, paddingVertical: 5, paddingHorizontal: 25 }}><Text style={{ color: "white", fontFamily: "Inter-Bold", fontSize: 18 }}>Already Applied</Text></TouchableOpacity>
                        </View>



                }

                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={loadingGifModal}>
                    <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.8)", alignItems: "center", justifyContent: "center" }}>
                        <Image source={loadingGif} style={{ height: 150, width: 150 }} />
                    </View>
                </Modal>


                <Modal
                    animationType="slide"
                    transparent={true}
                    visible={modalSuccess}>
                    <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.8)", alignItems: "center", justifyContent: "center" }}>
                        <Image source={successGif} style={{ height: 150, width: 150 }} />
                    </View>
                </Modal>


            </View>
        )
    }
}

export default Job_Detail