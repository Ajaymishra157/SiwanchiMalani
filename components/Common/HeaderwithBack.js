import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';


const HeaderwithBack = (props) => {
  const headlogo = require("../../assets/logoAppNobg.png");
  const hamburger = require("../../assets/backArrow.png");
  const navigation = useNavigation();

  return (
    <View style={{ alignItems: "center", backgroundColor: "white", paddingVertical: 6}}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ position: 'absolute', left: 0,paddingLeft:13,paddingTop:13, height: "100%", width: "15%"}}>
        <Image source={hamburger} style={{ height: 20, width: 20 }} />
      </TouchableOpacity>
      <Image source={headlogo} style={{ height: 40, width: 120 }} />
    </View>
  )
}

export default HeaderwithBack