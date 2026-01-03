import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';


const Header2 = (props) => {
  const headlogo = require("../../assets/logoAppNobg.png");

  return (
    <View style={{ alignItems: "center", backgroundColor: "white", paddingVertical: 6 }}>
      <Image source={headlogo} style={{ height: 40, width: 120 }} />
    </View>
  )
}

export default Header2