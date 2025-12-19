import { View, Text, Image } from 'react-native'
import React from 'react'

const DetailComponent = (props) => {
    const arrowleft = require("../../../../assets/arrowleft.png");
    const propertyName = props.propname;
    const propertyValue = props.propval;

  return (
    <View style={{padding:5}}>
    <View style={{shadowColor:"black", elevation:5, backgroundColor:"white", padding:5, flexDirection:"row", alignItems:"center", borderRadius:5}}>
        <View style={{width:"40%"}}><Text style={{ color:"black", fontFamily:"Inter-SemiBold", fontSize:13 }}>{propertyName} :</Text></View>
        <View style={{width:"10%"}}><Image source={arrowleft} style={{height:10, width:11}} /></View>
        <View style={{width:"50%"}}><Text style={{ color:"#505050",fontFamily:"Inter-Regular", fontSize:12}}>{propertyValue}</Text></View>
    </View>
</View>
  )
}

export default DetailComponent