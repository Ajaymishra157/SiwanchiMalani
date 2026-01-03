import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';

const JobListComponent = ({ job_title, job_company_name, job_experience, job_required_skills, onArrowPress }) => {
    const jobtitlelogo2 = require("../../../assets/titleblack.png");
    const rightArrow = require("../../../assets/right-arrow.png");
    const experinceLogo2 = require("../../../assets/qualityblack.png");
    const skilllogo2 = require("../../../assets/skillblack.png");

    return (
        <View
            style={{
                margin: 8,
                padding: 15,
                backgroundColor: '#fff',
                borderRadius: 12,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.1,
                shadowRadius: 5,
                elevation: 5,
                gap: 10,
            }}
        >
            {/* Title & Company */}
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image source={jobtitlelogo2} style={{ height: 30, width: 30, tintColor: '#ff7f50' }} />
                <View style={{ marginLeft: 10 }}>
                    <Text style={{ fontFamily: 'Inter-Bold', fontSize: 16, color: '#333' }}>
                        {job_title || ''}
                    </Text>
                    <Text style={{ fontFamily: 'Inter-Regular', fontSize: 14, color: '#666', marginTop: 2 }}>
                        {job_company_name}
                    </Text>
                </View>
            </View>

            {/* Arrow Button - Absolute */}
            <TouchableOpacity
                onPress={onArrowPress}
                style={{
                    position: 'absolute',
                    right: 15,
                    top: '50%',
                    transform: [{ translateY: -11 }], // arrow height / 2 to vertically center
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: 5,
                }}
            >
                <Image source={rightArrow} style={{ height: 22, width: 22, tintColor: 'black' }} />
            </TouchableOpacity>

            {/* Experience & Skills */}
            <View style={{ marginTop: 10, gap: 8 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Image source={experinceLogo2} style={{ height: 22, width: 22, tintColor: '#1e90ff' }} />
                    <Text style={{ fontFamily: 'Inter-Regular', fontSize: 14, color: '#555' }}>
                        Experience: {job_experience || 'N/A'}
                    </Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Image source={skilllogo2} style={{ height: 22, width: 22, tintColor: '#32cd32' }} />
                    <Text style={{ fontFamily: 'Inter-Regular', fontSize: 14, color: '#555' }}>
                        Skills: {job_required_skills || 'N/A'}
                    </Text>
                </View>
            </View>
        </View>

    );
};

export default JobListComponent;
