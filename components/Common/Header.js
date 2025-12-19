import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';


const Header = (props) => {
  const headlogo = require("../../assets/logoAppNobg.png");
  const hamburger = require("../../assets/hamburger.png");
  const navigation = useNavigation();

  return (
    <View style={{ alignItems: "center", backgroundColor: "white", justifyContent: "center", paddingVertical:5  }}>
      <TouchableOpacity onPress={() => navigation.openDrawer()} style={{ position: 'absolute', top: 5,left:5, paddingHorizontal: 10}}>
        <Image source={hamburger} style={{ height: 20, width: 20, margin:10 }} />
      </TouchableOpacity>
      <Image source={headlogo} style={{ height: 40, width: 120, backgroundColor: "transparent" }} />
    </View>
  )
}

export default Header