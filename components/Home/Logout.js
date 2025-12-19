import { View } from 'react-native'
import React, { useEffect} from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';



const Logout = () => {
    const navigation = useNavigation();


    useEffect(()=>{
        const fetchData = async () => {
            try {
              await AsyncStorage.clear();
              navigation.reset({
                index: 0,
                routes: [{ name: 'LogoutHomeScreen' }],
            });
              // navigation.navigate("LogoutHomeScreen")
              
            } catch (error) {
              console.error('Error fetching login status:', error);
            }
          };
          fetchData();
    },[])
  return (
    <View>
    </View>
  )
}

export default Logout