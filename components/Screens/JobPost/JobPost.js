import { View, Text, TextInput, TouchableOpacity, ScrollView, Modal, Image, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState, useEffect } from 'react'
import Header from '../../Common/Header'
import CheckBox from '@react-native-community/checkbox';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';

const JobPost = () => {
  const navigation = useNavigation();
  const [jobType, setJobType] = useState(null);
  const [nightShift, setNightShift] = useState(false)
  const [locationType, setlocationType] = useState(null);
  const [genderType, setgenderType] = useState(null);
  const [companyName, setCompanyName] = useState(null);
  const [designation, setDesignation] = useState(null);
  const [skills, setSkills] = useState(null);
  const [education, setEducation] = useState(null);
  const [experience, setExperience] = useState(null);
  const [contact, setContact] = useState(null);
  const [description, setDescription] = useState(null);
  const [address, setAddress] = useState(null);
  const [email, setEmail] = useState(null);
  const [salary1, setSalary1] = useState(null);
  const [salary2, setSalary2] = useState(null);
  const [city, setcity] = useState(null);

  const [modalLoading, setModalLoading] = useState(false);
  const [modalSuccess, setModalSuccess] = useState(false);
  const [userId, setuserId] = useState(null);
  const loadinggif = require("../../../assets/giphy.gif")
  const successgif = require("../../../assets/giphy2.gif");
  const [inValidFormData, setInvalidFormData] = useState(false);

  const [companyError, setCompanyError] = useState(false);
  const [designationError, setDesignationError] = useState(false);
  const [educationError, setEducationError] = useState(false);
  const [experienceerror, setexperienceerror] = useState(false);
  const [skillerror, setskillerror] = useState(false);
  const [contacterror, setcontacterror] = useState(false);
  const [loactionerror, setlocationerror] = useState(false)
  const [jobtypeerror, setJobtypeerror] = useState(false)
  const [descriptionerror, setdescriptionerror] = useState(false);
  const [gendererror, setgendererror] = useState(false);
  const [salary1error, setsalary1error] = useState(false);
  const [salary2error, setsalary2error] = useState(false);
  const [cityerror, setcityerror] = useState(false);
  const [invalidsalaryrange, setinvalidsalaryrange] = useState(false);

  const handleToggle = () => {
    setNightShift(!nightShift);
  };

  const validator = () => {
    if (!(companyName && designation && description && education && experience && skills && contact && locationType && jobType && salary1 && salary2 && genderType && city && contact.length == 10)) {

      if (salary1 - salary2 > 0) {
        setinvalidsalaryrange(true)
      }
      else {
        setinvalidsalaryrange(false)
      }

      if (!genderType) {
        setgendererror(true)
      }
      else {
        setgendererror(false)
      }

      if (!salary2) {
        setsalary2error(true)
      }
      else {
        setsalary2error(false)
      }

      if (!salary1) {
        setsalary1error(true)
      }
      else {
        setsalary1error(false)
      }

      if (!city) {
        setcityerror(true)
      }
      else {
        setcityerror(false)
      }

      if (!companyName) {
        setCompanyError(true)
      }
      else {
        setCompanyError(false)
      }

      if (!designation) {
        setDesignationError(true)
      }
      else {
        setDesignationError(false)
      }

      if (!education) {
        setEducationError(true)
      }
      else {
        setEducationError(false)
      }

      if (!experience) {
        setexperienceerror(true)
      }
      else {
        setexperienceerror(false)
      }

      if (!skills) {
        setskillerror(true)
      }
      else {
        setskillerror(false)
      }

      if (!contact) {
        setcontacterror(true)
      }
      else {
        if (contact.length != 10) {
          setcontacterror(true)
        }
        else {
          setcontacterror(false)
        }
      }

      if (!locationType) {
        setlocationerror(true)
      }
      else {
        setlocationerror(false)
      }

      if (!jobType) {
        setJobtypeerror(true)
      }
      else {
        setJobtypeerror(false)
      }
      if (!description) {
        setdescriptionerror(true)
      }
      else {
        setdescriptionerror(false)
      }
    }
    else {
      setCompanyError(false)
      setDesignationError(false)
      setEducationError(false)
      setexperienceerror(false)
      setskillerror(false)
      setcontacterror(false)
      setdescriptionerror(false)
      setJobtypeerror(false)
      setlocationerror(false)
      setinvalidsalaryrange(false)
      setgendererror(false)
      setsalary2error(false)
      setsalary1error(false)
      setcityerror(false)
      sendDataToServer()

    }
  }

  const sendDataToServer = async () => {
    if (companyName && designation && description && education && experience && skills && contact && city && locationType && salary1 && salary2 && jobType && genderType && contact.length == 10) {
      setInvalidFormData(false);
      setModalLoading(true)
      const nightshiftChange = nightShift ? "Yes" : "No";
      const response = await fetch(API_ENDPOINTS.JOB_CREATE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          member_id: userId,
          job_company_name: companyName,
          job_title: designation,
          job_descrpation: description,
          job_qualification: education,
          job_experience: experience,
          job_required_skills: skills,
          job_address: address,
          job_mobile_no: contact,
          job_email_id: email,
          job_work_mood: locationType,
          job_type: jobType,
          job_night_shift: nightshiftChange,
          job_salary: salary1,
          job_post_end_salary: salary2,
          job_post_city: city,
          job_post_person_gender: genderType
        }),
      });
      const result = await response.json();
      if (result.code == 200) {
        setModalLoading(false)
        setNightShift(false)
        setJobType(null);
        setlocationType(null);
        setCompanyName(null)
        setDesignation(null);
        setSkills(null);
        setEducation(null);
        setExperience(null);
        setContact(null);
        setDescription(null);
        setAddress(null);
        setEmail(null);
        setSalary1(null);
        setSalary2(null);
        setcity(null);
        setgenderType(null);
        successFunction()
      }
    } else {
      setInvalidFormData(true)
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      const storedUserId = await AsyncStorage.getItem('userId');
      setuserId(storedUserId);
    };
    fetchData()
  }, [])

  const successFunction = () => {
    setModalSuccess(true);
    setTimeout(() => {
      setModalSuccess(false);
      navigation.navigate("HomeScreen");
    }, 2500);
  }

  useFocusEffect(
    React.useCallback(() => {
      setCompanyError(false)
      setDesignationError(false)
      setEducationError(false)
      setexperienceerror(false)
      setskillerror(false)
      setcontacterror(false)
      setdescriptionerror(false)
      setJobtypeerror(false)
      setlocationerror(false)
      setsalary1error(false)
      setsalary2error(false)
      setgendererror(false)
      setcityerror(false)
    }, [])
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#F5F5F5' }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Header navigation={navigation} />


      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps='handled'
        showsVerticalScrollIndicator={false}
      >
        {/* Main Container */}
        <View style={{
          marginTop: 10,
          backgroundColor: "#fff",
          marginHorizontal: 8,
          borderRadius: 12,
          padding: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          elevation: 2,
        }}>

          {/* Header */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{
              fontSize: 20,
              color: "#4D3951",
              fontFamily: 'Inter-Bold',
              marginBottom: 4
            }}>Job Details</Text>
            <Text style={{
              fontSize: 12,
              color: "red",
              fontFamily: 'Inter-Medium'
            }}>* Marked Fields are Mandatory</Text>
          </View>

          {/* Company Name */}
          <View style={{ marginBottom: 16 }}>
            <Text style={{
              fontSize: 14,
              color: "#4D3951",
              fontFamily: 'Inter-SemiBold',
              marginBottom: 6
            }}>Company you're hiring for <Text style={{ color: "red" }}>*</Text></Text>
            <TextInput
              value={companyName}
              onChangeText={setCompanyName}
              placeholder='Company name'
              placeholderTextColor="#999"
              style={{
                color: "#333",
                borderWidth: 1,
                borderColor: companyError ? 'red' : "#DDD",
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
                fontSize: 14,
                fontFamily: 'Inter-Regular',
                backgroundColor: '#fff'
              }}
            />
            {companyError && <Text style={{ fontFamily: "Inter-Regular", color: "red", fontSize: 11, marginTop: 4 }}>Enter company name</Text>}
          </View>

          {/* Designation */}
          <View style={{ marginBottom: 16 }}>
            <Text style={{
              fontSize: 14,
              color: "#4D3951",
              fontFamily: 'Inter-SemiBold',
              marginBottom: 6
            }}>Job Title/ Designation <Text style={{ color: "red" }}>*</Text></Text>
            <TextInput
              value={designation}
              onChangeText={setDesignation}
              placeholder='e.g., Accountant'
              placeholderTextColor="#999"
              style={{
                color: "#333",
                borderWidth: 1,
                borderColor: designationError ? 'red' : "#DDD",
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
                fontSize: 14,
                fontFamily: 'Inter-Regular',
                backgroundColor: '#fff'
              }}
            />
            {designationError && <Text style={{ fontFamily: "Inter-Regular", color: "red", fontSize: 11, marginTop: 4 }}>Enter job title</Text>}
          </View>

          {/* Job Type */}
          <View style={{ marginBottom: 16 }}>
            <Text style={{
              fontSize: 14,
              color: "#4D3951",
              fontFamily: 'Inter-SemiBold',
              marginBottom: 6
            }}>Type of Job <Text style={{ color: "red" }}>*</Text></Text>
            <View style={{ flexDirection: "row", marginBottom: 8 }}>
              <TouchableOpacity
                onPress={() => setJobType("Full Time")}
                style={{
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderRadius: 20,
                  borderWidth: 1,
                  borderColor: jobType == "Full Time" ? "#4D3951" : "#DDD",
                  backgroundColor: jobType == "Full Time" ? "#4D3951" : "white",
                  marginRight: 10
                }}
              >
                <Text style={{
                  color: jobType == "Full Time" ? "white" : "#666",
                  fontSize: 13,
                  fontFamily: "Inter-Medium"
                }}>Full Time</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setJobType("Part Time")}
                style={{
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderRadius: 20,
                  borderWidth: 1,
                  borderColor: jobType == "Part Time" ? "#4D3951" : "#DDD",
                  backgroundColor: jobType == "Part Time" ? "#4D3951" : "white",
                  marginRight: 10
                }}
              >
                <Text style={{
                  color: jobType == "Part Time" ? "white" : "#666",
                  fontSize: 13,
                  fontFamily: "Inter-Medium"
                }}>Part Time</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setJobType("Both")}
                style={{
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderRadius: 20,
                  borderWidth: 1,
                  borderColor: jobType == "Both" ? "#4D3951" : "#DDD",
                  backgroundColor: jobType == "Both" ? "#4D3951" : "white"
                }}
              >
                <Text style={{
                  color: jobType == "Both" ? "white" : "#666",
                  fontSize: 13,
                  fontFamily: "Inter-Medium"
                }}>Both</Text>
              </TouchableOpacity>
            </View>
            {jobtypeerror && <Text style={{ fontFamily: "Inter-Regular", fontSize: 11, color: "red", marginTop: 4 }}>Select job type</Text>}

            {/* Night Shift */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
              <CheckBox
                disabled={false}
                value={nightShift}
                onValueChange={setNightShift}
                tintColors={{ true: '#4D3951', false: '#666' }}
                boxType="square"
                style={{ transform: [{ scale: 0.9 }], marginRight: 6 }}
              />
              <Text style={{ color: '#4D3951', fontSize: 13, fontFamily: "Inter-Regular" }}>Night shift job</Text>
            </View>
          </View>

          {/* Location Section */}
          <View style={{
            backgroundColor: '#F9F9F9',
            padding: 14,
            borderRadius: 10,
            marginBottom: 16
          }}>
            <Text style={{
              fontSize: 15,
              color: "#4D3951",
              fontFamily: "Inter-Bold",
              marginBottom: 12
            }}>Location</Text>

            {/* Location Type */}
            <View style={{ marginBottom: 16 }}>
              <Text style={{
                fontSize: 13,
                color: "#4D3951",
                fontFamily: "Inter-SemiBold",
                marginBottom: 6
              }}>Work Location <Text style={{ color: "red" }}>*</Text></Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                <TouchableOpacity
                  onPress={() => setlocationType("Work From Office")}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 7,
                    borderRadius: 18,
                    borderWidth: 1,
                    borderColor: locationType == "Work From Office" ? "#4D3951" : "#DDD",
                    backgroundColor: locationType == "Work From Office" ? "#4D3951" : "white"
                  }}
                >
                  <Text style={{
                    color: locationType == "Work From Office" ? "white" : "#666",
                    fontSize: 12,
                    fontFamily: "Inter-Medium"
                  }}>Work From Office</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setlocationType("Work From Home")}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 7,
                    borderRadius: 18,
                    borderWidth: 1,
                    borderColor: locationType == "Work From Home" ? "#4D3951" : "#DDD",
                    backgroundColor: locationType == "Work From Home" ? "#4D3951" : "white"
                  }}
                >
                  <Text style={{
                    color: locationType == "Work From Home" ? "white" : "#666",
                    fontSize: 12,
                    fontFamily: "Inter-Medium"
                  }}>Work From Home</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setlocationType("Field Job")}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 7,
                    borderRadius: 18,
                    borderWidth: 1,
                    borderColor: locationType == "Field Job" ? "#4D3951" : "#DDD",
                    backgroundColor: locationType == "Field Job" ? "#4D3951" : "white"
                  }}
                >
                  <Text style={{
                    color: locationType == "Field Job" ? "white" : "#666",
                    fontSize: 12,
                    fontFamily: "Inter-Medium"
                  }}>Field Job</Text>
                </TouchableOpacity>
              </View>
              {loactionerror && <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>Select location type</Text>}
            </View>

            {/* Gender */}
            <View>
              <Text style={{
                fontSize: 13,
                color: "#4D3951",
                fontFamily: "Inter-SemiBold",
                marginBottom: 6
              }}>Preferred Gender <Text style={{ color: "red" }}>*</Text></Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                <TouchableOpacity
                  onPress={() => setgenderType("Male")}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 7,
                    borderRadius: 18,
                    borderWidth: 1,
                    borderColor: genderType == "Male" ? "#4D3951" : "#DDD",
                    backgroundColor: genderType == "Male" ? "#4D3951" : "white"
                  }}
                >
                  <Text style={{
                    color: genderType == "Male" ? "white" : "#666",
                    fontSize: 12,
                    fontFamily: "Inter-Medium"
                  }}>Male</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setgenderType("Female")}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 7,
                    borderRadius: 18,
                    borderWidth: 1,
                    borderColor: genderType == "Female" ? "#4D3951" : "#DDD",
                    backgroundColor: genderType == "Female" ? "#4D3951" : "white"
                  }}
                >
                  <Text style={{
                    color: genderType == "Female" ? "white" : "#666",
                    fontSize: 12,
                    fontFamily: "Inter-Medium"
                  }}>Female</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setgenderType("Any")}
                  style={{
                    paddingHorizontal: 14,
                    paddingVertical: 7,
                    borderRadius: 18,
                    borderWidth: 1,
                    borderColor: genderType == "Any" ? "#4D3951" : "#DDD",
                    backgroundColor: genderType == "Any" ? "#4D3951" : "white"
                  }}
                >
                  <Text style={{
                    color: genderType == "Any" ? "white" : "#666",
                    fontSize: 12,
                    fontFamily: "Inter-Medium"
                  }}>Any</Text>
                </TouchableOpacity>
              </View>
              {gendererror && <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>Select gender</Text>}
            </View>
          </View>

          {/* Skills */}
          <View style={{ marginBottom: 16 }}>
            <Text style={{
              fontSize: 14,
              color: "#4D3951",
              fontFamily: "Inter-SemiBold",
              marginBottom: 6
            }}>Required Skills <Text style={{ color: "red" }}>*</Text></Text>
            <TextInput
              value={skills}
              onChangeText={setSkills}
              placeholder='e.g., Computer, Communication, etc.'
              placeholderTextColor="#999"
              style={{
                color: "#333",
                borderWidth: 1,
                borderColor: skillerror ? 'red' : "#DDD",
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
                fontSize: 14,
                fontFamily: 'Inter-Regular',
                backgroundColor: '#fff'
              }}
            />
            {skillerror && <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>Enter required skills</Text>}
          </View>

          {/* Education & Experience Row */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
            <View style={{ width: '48%' }}>
              <Text style={{
                fontSize: 14,
                color: "#4D3951",
                fontFamily: "Inter-SemiBold",
                marginBottom: 6
              }}>Education <Text style={{ color: "red" }}>*</Text></Text>
              <TextInput
                value={education}
                onChangeText={setEducation}
                placeholder='e.g., Graduate'
                placeholderTextColor="#999"
                style={{
                  color: "#333",
                  borderWidth: 1,
                  borderColor: educationError ? 'red' : "#DDD",
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  fontSize: 14,
                  fontFamily: 'Inter-Regular',
                  backgroundColor: '#fff'
                }}
              />
              {educationError && <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>Enter education</Text>}
            </View>

            <View style={{ width: '48%' }}>
              <Text style={{
                fontSize: 14,
                color: "#4D3951",
                fontFamily: "Inter-SemiBold",
                marginBottom: 6
              }}>Experience <Text style={{ color: "red" }}>*</Text></Text>
              <TextInput
                value={experience}
                onChangeText={setExperience}
                placeholder='e.g., 1-2 years'
                placeholderTextColor="#999"
                style={{
                  color: "#333",
                  borderWidth: 1,
                  borderColor: experienceerror ? 'red' : "#DDD",
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  fontSize: 14,
                  fontFamily: 'Inter-Regular',
                  backgroundColor: '#fff'
                }}
              />
              {experienceerror && <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>Enter experience</Text>}
            </View>
          </View>

          {/* Address */}
          <View style={{ marginBottom: 16 }}>
            <Text style={{
              fontSize: 14,
              color: "#4D3951",
              fontFamily: "Inter-SemiBold",
              marginBottom: 6
            }}>Address</Text>
            <TextInput
              value={address}
              onChangeText={setAddress}
              placeholder='Company address'
              placeholderTextColor="#999"
              multiline
              style={{
                color: "#333",
                borderWidth: 1,
                borderColor: "#DDD",
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 10,
                fontSize: 14,
                fontFamily: 'Inter-Regular',
                backgroundColor: '#fff',
                minHeight: 60,
                textAlignVertical: 'top'
              }}
            />
          </View>

          {/* Contact & Email Row */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
            <View style={{ width: '48%' }}>
              <Text style={{
                fontSize: 14,
                fontFamily: "Inter-SemiBold",
                color: "#4D3951",
                marginBottom: 6
              }}>Mobile <Text style={{ color: "red" }}>*</Text></Text>
              <TextInput
                keyboardType='numeric'
                maxLength={10}
                value={contact}
                onChangeText={setContact}
                placeholder='10 digit number'
                placeholderTextColor="#999"
                style={{
                  color: "#333",
                  borderWidth: 1,
                  borderColor: contacterror ? 'red' : "#DDD",
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  fontSize: 14,
                  fontFamily: "Inter-Regular",
                  backgroundColor: '#fff'
                }}
              />
              {contacterror && <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>Enter valid number</Text>}
            </View>

            <View style={{ width: '48%' }}>
              <Text style={{
                fontSize: 14,
                fontFamily: "Inter-SemiBold",
                color: "#4D3951",
                marginBottom: 6
              }}>Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder='abc@mail.com'
                placeholderTextColor="#999"
                style={{
                  color: "#333",
                  borderWidth: 1,
                  borderColor: "#DDD",
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  fontSize: 14,
                  fontFamily: "Inter-Regular",
                  backgroundColor: '#fff'
                }}
              />
            </View>
          </View>

          {/* City & Salary Row */}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
            <View style={{ width: '100%' }}>
              <Text style={{
                fontSize: 14,
                fontFamily: "Inter-SemiBold",
                color: "#4D3951",
                marginBottom: 6
              }}>City <Text style={{ color: "red" }}>*</Text></Text>
              <TextInput
                value={city}
                onChangeText={setcity}
                placeholder='e.g., Mumbai'
                placeholderTextColor="#999"
                style={{
                  color: "#333",
                  borderWidth: 1,
                  borderColor: cityerror ? 'red' : "#DDD",
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  paddingVertical: 10,
                  fontSize: 14,
                  fontFamily: "Inter-Regular",
                  backgroundColor: '#fff'
                }}
              />
              {cityerror && <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>Enter city</Text>}
            </View>


          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 }}>
            <View style={{ width: '100%' }}>
              <Text style={{
                fontSize: 14,
                fontFamily: "Inter-SemiBold",
                color: "#4D3951",
                marginBottom: 6
              }}>Salary Range <Text style={{ color: "red" }}>*</Text></Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TextInput
                  value={salary1}
                  keyboardType='numeric'
                  onChangeText={setSalary1}
                  placeholder='Min'
                  placeholderTextColor="#999"
                  style={{
                    flex: 1,
                    color: "#333",
                    borderWidth: 1,
                    borderColor: salary1error ? 'red' : "#DDD",
                    borderRadius: 8,
                    paddingHorizontal: 10,
                    paddingVertical: 8,
                    fontSize: 14,
                    fontFamily: "Inter-Regular",
                    backgroundColor: '#fff'
                  }}
                />
                <Text style={{ marginHorizontal: 8, color: '#666', fontSize: 16 }}>-</Text>
                <TextInput
                  value={salary2}
                  keyboardType='numeric'
                  onChangeText={setSalary2}
                  placeholder='Max'
                  placeholderTextColor="#999"
                  style={{
                    flex: 1,
                    color: "#333",
                    borderWidth: 1,
                    borderColor: salary2error ? 'red' : "#DDD",
                    borderRadius: 8,
                    paddingHorizontal: 10,
                    paddingVertical: 8,
                    fontSize: 14,
                    fontFamily: "Inter-Regular",
                    backgroundColor: '#fff'
                  }}
                />
              </View>
              {(salary1error || salary2error || invalidsalaryrange) && (
                <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>
                  {salary1error ? 'Enter min salary' : salary2error ? 'Enter max salary' : 'Invalid range'}
                </Text>
              )}
            </View>
          </View>

          {/* Description */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{
              fontSize: 14,
              fontFamily: "Inter-SemiBold",
              color: "#4D3951",
              marginBottom: 6
            }}>Job Description <Text style={{ color: "red" }}>*</Text></Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholderTextColor="#999"
              multiline
              numberOfLines={4}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 10,
                textAlignVertical: 'top',
                color: '#333',
                fontFamily: "Inter-Regular",
                borderWidth: 1,
                borderColor: descriptionerror ? 'red' : "#DDD",
                borderRadius: 8,
                minHeight: 80,
                fontSize: 14,
                backgroundColor: '#fff'
              }}
              placeholder="Describe job responsibilities..."
            />
            {descriptionerror && <Text style={{ color: "red", fontSize: 11, fontFamily: "Inter-Regular", marginTop: 4 }}>Enter description</Text>}
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            onPress={validator}
            style={{
              backgroundColor: "#f75353ff",
              paddingHorizontal: 20,
              paddingVertical: 12,
              borderRadius: 8,
              alignItems: 'center',
              marginBottom: 10,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.2,
              shadowRadius: 3,
              elevation: 3
            }}
          >
            <Text style={{
              color: "white",
              fontSize: 16,
              fontFamily: "Inter-Bold"
            }}>Post Job</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Loading Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalLoading}
        onRequestClose={() => setModalLoading(false)}
      >
        <View style={{
          justifyContent: "center",
          alignItems: "center",
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.85)"
        }}>
          <Image
            style={{ width: 120, height: 120, borderRadius: 10 }}
            source={loadinggif}
          />
          <Text style={{
            color: "white",
            fontSize: 16,
            marginTop: 15,
            fontFamily: "Inter-Medium"
          }}>Creating job post...</Text>
        </View>
      </Modal>

      {/* Success Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalSuccess}
        onRequestClose={() => setModalSuccess(false)}
      >
        <View style={{
          justifyContent: "center",
          alignItems: "center",
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.85)"
        }}>
          <View style={{
            backgroundColor: "white",
            padding: 25,
            borderRadius: 15,
            alignItems: "center",
            width: '80%'
          }}>
            <Image
              style={{ width: 100, height: 100, marginBottom: 15 }}
              source={successgif}
            />
            <Text style={{
              color: "#1F8268",
              fontSize: 18,
              fontFamily: "Inter-Bold",
              marginBottom: 5
            }}>Success!</Text>
            <Text style={{
              color: "#666",
              fontSize: 14,
              fontFamily: "Inter-Regular",
              textAlign: 'center'
            }}>Job posted successfully</Text>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  )
}

export default JobPost