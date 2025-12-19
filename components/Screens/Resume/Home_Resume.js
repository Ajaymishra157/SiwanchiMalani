import { View, Text, TouchableOpacity, Button } from 'react-native'
import React, { useState, useEffect } from 'react'
import Header from '../../Common/Header'
import DocumentPicker from 'react-native-document-picker'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';


const Home_Resume = () => {
  const [userId, setuserId] = useState(null);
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
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(API_ENDPOINTS.UPLOAD_FILE, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
    } catch (error) {
      console.error('Error uploading file:', error);
    }
  };

  // Example usage after picking a file



  // const uploadImage = async () => {
  //   if (singleFile != null) {
  //     const fileToUpload = singleFile;
  //     const data = new FormData();
  //     data.append('image', fileToUpload);
  //     data.append('member_id', userId);
  //     data.append('job_id', id);

  //     let res = await fetch(
  //       'https://trust.webmastersinfotech.in/api/resume_post.php',
  //       {
  //         method: 'post',
  //         body: data,
  //         headers: {
  //           'Content-Type': 'multipart/form-data; ',
  //         },
  //       }
  //     );
  //     let responseJson = await res.json();
  //     if (responseJson.code === 200) {
  //     } else {
  //       console.error('Resume upload failed:', responseJson);
  //     }
  //   };
  // }

  useEffect(() => {
    const fetchData = async () => {
      const storedUserId = await AsyncStorage.getItem('userId');
      setuserId(storedUserId);
    };
    fetchData()
  }, [])

  // const convertFileToBase64 = async (fileUri) => {
  //   //   const filedata = await fetch(fileUri).then(response => response.blob(),)
  //   const response = await RNFetchBlob.fetch('GET', fileUri);
  //   const base64Content = response.base64();

  // };



  return (
    <View>
      <Header />
      <Button title='Upload Resume' onPress={selectFile} />
    </View>
  )
}

export default Home_Resume