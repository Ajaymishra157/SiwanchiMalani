import { View, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, ScrollView, StyleSheet, Modal, Image } from 'react-native'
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
  const handleToggle = () => {
    setNightShift(!nightShift);
  };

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
      else {
      }
    }
    else {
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
    const timeout = setTimeout(async () => {
      setModalSuccess(false);
      navigation.navigate("HomeScreen");

    }, 2500);
    return () => clearTimeout(timeout);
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
    <View style={{ flex: 1 }}>
      <Header />
      {/* <View style={{ alignItems: "center", flexDirection: "row", justifyContent: "center", marginTop: 10, backgroundColor: "white", paddingVertical: 10, borderRadius: 10, marginHorizontal: 5 }}>
        <View>
          <View style={{ backgroundColor: "#4D3951", borderRadius: 15, padding: 5, height: 30, width: 30, alignItems: "center", justifyContent: "center" }}><Text style={{ color: "white", fontSize: 15 }}>1</Text></View>
        </View>
        <View style={{ flex: 0.2, height: 1, backgroundColor: '#4D3951' }} />

        <View>
          <View style={{ backgroundColor: "#9E9E9E", borderRadius: 15, padding: 5, height: 30, width: 30, alignItems: "center", justifyContent: "center" }}><Text style={{ color: "white", fontSize: 15 }}>2</Text></View>
        </View>

        <View style={{ flex: 0.2, height: 1, backgroundColor: '#4D3951'}} />

        <View>
          <View style={{ backgroundColor: "#9E9E9E", borderRadius: 15, padding: 5, height: 30, width: 30, alignItems: "center", justifyContent: "center" }}><Text style={{ color: "white", fontSize: 15 }}>3</Text></View>
        </View>
      </View> */}


      <ScrollView keyboardShouldPersistTaps='handled'>
        <View style={{ marginTop: 10, backgroundColor: "white", paddingHorizontal: 10, gap: 15, marginHorizontal: 5, borderRadius: 10, paddingVertical: 15 }}>
          <View>
            <View><Text style={{ fontSize: 18, color: "#4D3951", fontFamily: 'Inter-Bold' }}>Job details</Text></View>
            <View><Text style={{ fontSize: 13, color: "red", fontFamily: 'Inter-Medium' }}>*Marked fields are mandatory</Text></View>
          </View>

          <View style={{ gap: 5 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: 'Inter-Bold' }}>Company you're hiring for </Text>
              <Text style={{ fontSize: 16, color: "red", fontFamily: 'Inter-Bold' }}>*</Text>
            </View>

            <View>
              <TextInput value={companyName} onChangeText={(cn) => setCompanyName(cn)} placeholder='Company Name' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, fontFamily: 'Inter-Regular' }} />
              {companyError ? <Text style={{ fontFamily: "Inter-Regular", color: "red", fontSize: 10 }}>Please enter company name</Text> : <></>}
            </View>
          </View>

          <View style={{ gap: 5 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: 'Inter-Bold' }}>Job title / Designation </Text>
              <Text style={{ fontSize: 16, color: "red", fontFamily: 'Inter-Bold' }}>*</Text>
            </View>
            <View>
              <TextInput value={designation} onChangeText={(jt) => setDesignation(jt)} placeholder='Eg. Accountant' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, fontFamily: "Inter-Regular", fontFamily: "Inter-Bold" }} />
              {designationError ? <Text style={{ fontFamily: "Inter-Regular", color: "red", fontSize: 10 }}>Please enter job title or designation</Text> : <></>}
            </View>
          </View>


          <View style={{ gap: 5 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: "Inter-Bold" }}>Type of Job </Text>
              <Text style={{ fontSize: 16, color: "red", fontFamily: "Inter-Bold" }}>*</Text>
            </View>

            <View style={{ flexDirection: "row", justifyContent: "flex-start", paddingBottom: 5, gap: 10 }}>
              <TouchableOpacity onPress={() => setJobType("Full Time")} style={{ borderRadius: 15, borderWidth: 1, borderColor: jobType == "Full Time" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: jobType == "Full Time" ? "#EBF3FE" : "white", fontFamily: "Inter-Regular" }}>
                <Text style={{ color: jobType == "Full Time" ? "#3463AC" : "#4D3951", fontSize: 15, fontFamily: "Inter-Regular" }}>Full Time</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setJobType("Part Time")} style={{ borderRadius: 15, borderWidth: 1, borderColor: jobType == "Part Time" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: jobType == "Part Time" ? "#EBF3FE" : "white", fontFamily: "Inter-Regular" }}>
                <Text style={{ color: jobType == "Part Time" ? "#3463AC" : "#4D3951", fontSize: 15, fontFamily: "Inter-Regular" }}>Part Time</Text>
              </TouchableOpacity>


              <TouchableOpacity onPress={() => setJobType("Both")} style={{ borderRadius: 15, borderWidth: 1, borderColor: jobType == "Both" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: jobType == "Both" ? "#EBF3FE" : "white", fontFamily: "Inter-Regular" }}>
                <Text style={{ color: jobType == "Both" ? "#3463AC" : "#4D3951", fontSize: 15, fontFamily: "Inter-Regular" }}>Both</Text>
              </TouchableOpacity>
            </View>
            {
              jobtypeerror ? <Text style={{ fontFamily: "Inter-Regular", fontSize: 10, color: "red" }}>Please select any job type</Text> : <></>
            }

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableWithoutFeedback onPress={handleToggle}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>

                  <CheckBox
                    disabled={false}
                    value={nightShift}
                    onValueChange={(newValue) => setNightShift(newValue)}
                    tintColors={{ true: '#1F8268', false: '#4D3951' }}
                  />

                  <Text style={{ color: '#4D3951', fontSize: 15, fontFamily: "Inter-Regular" }}>This is a night shift job</Text>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </View>

          <View style={{ gap: 15 }}>
            <View>
              <View><Text style={{ fontSize: 18, color: "#4D3951", fontFamily: "Inter-Bold" }}>Location</Text></View>
              <View><Text style={{ fontSize: 13, color: "#4D3951", fontFamily: "Inter-Regular" }}>Let candidates know where they will be working from.</Text></View>
            </View>

            <View>
              <View style={{ flexDirection: "row" }}>
                <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: "Inter-Regular" }}>Work location type </Text>
                <Text style={{ fontSize: 16, color: "red", fontFamily: "Inter-Regular" }}>*</Text>
              </View>


              <View style={{ flexDirection: "row", justifyContent: "flex-start", paddingBottom: 5, gap: 10, flexWrap: "wrap" }}>
                <TouchableOpacity onPress={() => setlocationType("Work From Office")} style={{ borderRadius: 15, borderWidth: 1, borderColor: locationType == "Work From Office" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: locationType == "Work From Office" ? "#EBF3FE" : "white" }}>
                  <Text style={{ color: locationType == "Work From Office" ? "#3463AC" : "#4D3951", fontSize: 15, fontFamily: "Inter-Regular" }}>Work From Office</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setlocationType("Work From Home")} style={{ borderRadius: 15, borderWidth: 1, borderColor: locationType == "Work From Home" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: locationType == "Work From Home" ? "#EBF3FE" : "white" }}>
                  <Text style={{ color: locationType == "Work From Home" ? "#3463AC" : "#4D3951", fontSize: 15, fontFamily: "Inter-Regular" }}>Work From Home</Text>
                </TouchableOpacity>


                <TouchableOpacity onPress={() => setlocationType("Field Job")} style={{ borderRadius: 15, borderWidth: 1, borderColor: locationType == "Field Job" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: locationType == "Field Job" ? "#EBF3FE" : "white" }}>
                  <Text style={{ color: locationType == "Field Job" ? "#3463AC" : "#4D3951", fontSize: 15, fontFamily: "Inter-Regular" }}>Field Job</Text>
                </TouchableOpacity>

              </View>
              {
                loactionerror ? <Text style={{ color: "red", fontSize: 10, fontFamily: "Inter-Regular" }}>Please select location type</Text> : <></>
              }
            </View>

            <View>
              <View style={{ flexDirection: "row" }}>
                <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: "Inter-Bold" }}>Preferred Gender</Text>
                <Text style={{ fontSize: 16, color: "red", fontFamily: "Inter-Bold" }}>*</Text>
              </View>


              <View style={{ flexDirection: "row", justifyContent: "flex-start", paddingBottom: 5, gap: 10, flexWrap: "wrap" }}>
                <TouchableOpacity onPress={() => setgenderType("Male")} style={{ borderRadius: 15, borderWidth: 1, borderColor: genderType == "Male" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: genderType == "Male" ? "#EBF3FE" : "white" }}>
                  <Text style={{ color: genderType == "Male" ? "#3463AC" : "#4D3951", fontSize: 15, fontFamily: "Inter-Regular" }}>Male</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setgenderType("Female")} style={{ borderRadius: 15, borderWidth: 1, borderColor: genderType == "Female" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: genderType == "Female" ? "#EBF3FE" : "white" }}>
                  <Text style={{ color: genderType == "Female" ? "#3463AC" : "#4D3951", fontSize: 15, fontFamily: "Inter-Regular" }}>Female</Text>
                </TouchableOpacity>


                <TouchableOpacity onPress={() => setgenderType("Any")} style={{ borderRadius: 15, borderWidth: 1, borderColor: genderType == "Any" ? "#3463AC" : "#BDBDBD", paddingHorizontal: 10, paddingVertical: 5, backgroundColor: genderType == "Any" ? "#EBF3FE" : "white" }}>
                  <Text style={{ color: genderType == "Any" ? "#3463AC" : "#4D3951", fontSize: 15, fontFamily: "Inter-Regular" }}>Any</Text>
                </TouchableOpacity>

              </View>
              {
                gendererror ? <Text style={{ color: "red", fontSize: 10, fontFamily: "Inter-Regular" }}>Please select gender</Text> : <></>
              }
            </View>
          </View>

          <View style={{ gap: 5 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: "Inter-Bold" }}>Skills</Text>
              <Text style={{ fontSize: 16, color: "red", fontFamily: "Inter-Bold" }}>*</Text>
            </View>
            <View>
              <TextInput value={skills} onChangeText={(skill) => setSkills(skill)} placeholder='Eg. Computer Knowledge ...' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5 }} />
              {
                skillerror ? <Text style={{ color: "red", fontSize: 10, fontFamily: "Inter-Regular" }}>Please enter the skills required</Text> : <></>
              }
            </View>
          </View>

          <View style={{ gap: 5 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: "Inter-Bold" }}>Education</Text>
              <Text style={{ fontSize: 16, color: "red", fontFamily: "Inter-Bold" }}>*</Text>
            </View>
            <View>
              <TextInput value={education} onChangeText={(edu) => setEducation(edu)} placeholder='Eg. Diploma / Graduate' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, fontFamily: "Inter-Regular" }} />
              {
                educationError ? <Text style={{ color: "red", fontSize: 10, fontFamily: "Inter-Regular" }}>Please enter minimum education required</Text> : <></>
              }
            </View>
          </View>

          <View style={{ gap: 5 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: "Inter-Bold" }}>Experience</Text>
              <Text style={{ fontSize: 16, color: "red", fontFamily: "Inter-Bold" }}>*</Text>
            </View>
            <View>
              <TextInput value={experience} onChangeText={(exp) => setExperience(exp)} placeholder='Eg. 6 months - 1 Year ...' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, fontFamily: "Inter-Regular" }} />
              {
                experienceerror ? <Text style={{ color: "red", fontSize: 10, fontFamily: "Inter-Regular" }}>Please Enter minimum-maximum experience required</Text> : <></>
              }
            </View>
          </View>

          <View style={{ gap: 5 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: "Inter-Bold" }}>Address</Text>
            </View>
            <View>
              <TextInput value={address} onChangeText={(add) => setAddress(add)} placeholder='Company Address' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, fontFamily: "Inter-Regular" }} />
            </View>
          </View>

          <View style={{ gap: 5 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 16, fontFamily: "Inter-Bold", color: "#4D3951" }}>Contact</Text>
              <Text style={{ fontSize: 16, fontFamily: "Inter-Bold", color: "red" }}>*</Text>
            </View>
            <View>
              <TextInput keyboardType='numeric' maxLength={10} value={contact} onChangeText={(mob) => setContact(mob)} placeholder='Phone / Mobile' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, fontFamily: "Inter-Regular" }} />
              {
                contacterror ? <Text style={{ color: "red", fontSize: 10, fontFamily: "Inter-Regular" }}>Please enter valid mobile number</Text> : <></>
              }
            </View>
          </View>

          <View style={{ gap: 5 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 16, fontFamily: "Inter-Bold", color: "#4D3951" }}>Email</Text>
            </View>
            <View>
              <TextInput value={email} onChangeText={(mail) => setEmail(mail)} placeholder='abc@mail.com' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, fontFamily: "Inter-Regular" }} />
            </View>
          </View>

          <View style={{ gap: 5 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 16, fontFamily: "Inter-Bold", color: "#4D3951" }}>City</Text>
              <Text style={{ fontSize: 16, fontFamily: "Inter-Bold", color: "red" }}>*</Text>

            </View>
            <View>
              <TextInput value={city} onChangeText={(city) => setcity(city)} placeholder='Surat' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, fontFamily: "Inter-Regular" }} />
            </View>
            {
              cityerror ? <Text style={{ color: "red", fontSize: 10, fontFamily: "Inter-Regular" }}>Please enter valid city name</Text> : <></>
            }

          </View>


          <View style={{ gap: 5 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 16, fontFamily: "Inter-Bold", color: "#4D3951" }}>Salary Range</Text>
              <Text style={{ fontSize: 16, fontFamily: "Inter-Bold", color: "red" }}>*</Text>

            </View>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <TextInput value={salary1} keyboardType='numeric' onChangeText={(salary) => setSalary1(salary)} placeholder='15000' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, width: '45%', fontFamily: "Inter-Regular" }} />

              <View style={{ width: '10%', alignItems: "center" }}><Text style={{ color: "black", fontSize: 20 }}>-</Text></View>

              <TextInput value={salary2} keyboardType='numeric' onChangeText={(salary) => setSalary2(salary)} placeholder='20000' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, width: '45%', fontFamily: "Inter-Regular" }} />
            </View>
            {
              salary1error ? <Text style={{ color: "red", fontSize: 10, fontFamily: "Inter-Regular" }}>Please enter valid starting salary number</Text> : <></>
            }

            {
              salary2error ? <Text style={{ color: "red", fontSize: 10, fontFamily: "Inter-Regular" }}>Please enter valid maximum salary number</Text> : <></>
            }

            {
              invalidsalaryrange ? <Text style={{ color: "red", fontSize: 10, fontFamily: "Inter-Regular" }}>Invalid salary range</Text> : <></>
            }
          </View>

          <View style={{ gap: 5 }}>
            <View style={{ flexDirection: "row" }}>
              <Text style={{ fontSize: 16, fontFamily: "Inter-Bold", color: "#4D3951" }}>Description</Text>
              <Text style={{ fontSize: 16, fontFamily: "Inter-Bold", color: "red" }}>*</Text>
            </View>
            <View>
              <TextInput
                value={description}
                onChangeText={(desc) => setDescription(desc)}
                placeholderTextColor={"#C0C0C0"}
                editable
                multiline
                numberOfLines={6}
                style={{
                  padding: 0,
                  textAlignVertical: 'top',
                  color: 'black',
                  fontFamily: "Inter-Regular",
                  borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5
                }}
                placeholder="Job Description"

              />
              {
                descriptionerror ? <Text style={{ color: "red", fontSize: 10, fontFamily: "Inter-Regular" }}>Please enter description</Text> : <></>
              }

            </View>

          </View>

          <View style={{ alignItems: "center", marginBottom: 15 }}>
            <TouchableOpacity onPress={validator} style={{ backgroundColor: "#1F8268", paddingHorizontal: 15, paddingVertical: 5, borderRadius: 5 }}><Text style={{ color: "white", fontSize: 18, fontWeight: "700" }}>Post</Text></TouchableOpacity>
          </View>

        </View>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalLoading}
        onRequestClose={() => { setModalLoading(!modalLoading); }}
      >

        <View style={{ justifyContent: "center", alignItems: "center", flex: 1, backgroundColor: "rgba(0,0,0,0.8)" }}>
          <Image
            style={{ width: "50%", height: "50%", resizeMode: 'center' }}
            source={loadinggif}
          />
        </View>

      </Modal>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalSuccess}
        onRequestClose={() => { setModalSuccess(!modalSuccess); }}
      >

        <View style={{ justifyContent: "center", alignItems: "center", flex: 1, backgroundColor: "rgba(0,0,0,0.8)" }}>
          <Image
            style={{ width: "50%", height: "50%", resizeMode: 'center' }}

            source={successgif}
          />
        </View>

      </Modal>
    </View>
  )
}

export default JobPost