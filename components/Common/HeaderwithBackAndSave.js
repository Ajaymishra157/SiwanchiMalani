import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';


const HeaderwithBackAndSave = (props) => {
  const headlogo = require("../../assets/logoAppNobg.png");
  const hamburger = require("../../assets/backArrow.png");
  const saveHollow = require("../../assets/saveHallow.png");
  const saveLogoDark = require("../../assets/saveDark.png");
  const issave = props.props;
  const navigation = useNavigation();


  return (

    <View style={{ alignItems: "center", backgroundColor: "white", paddingVertical: 6, flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 20 }}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 5 }}>

        <Image source={hamburger} style={{ height: 20, width: 20 }} />
      </TouchableOpacity>
      <Image source={headlogo} style={{ height: 40, width: 120 }} />


    </View>

  )
}

export default HeaderwithBackAndSave