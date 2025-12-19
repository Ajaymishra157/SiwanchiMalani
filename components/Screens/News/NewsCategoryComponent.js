import { View, Text, Image } from 'react-native'
import React from 'react'

const NewsCategoryComponent = (props) => {

  const dummyImage = require("../../../assets/categories.png");
  const rightArrow = require("../../../assets/right-arrow.png");
  const eventType = props.category;
  const colof = props.usecol;
  const newsimg = props.newsimg;


  return (
    <View style={{ flexDirection: "row", borderBottomWidth:5,borderBottomColor:eventType==colof?"#AF1A23":'transparent', paddingHorizontal:10, gap:5, paddingVertical:5, alignItems:"center" }}>
      <Image source={typeof newsimg === 'number' ? newsimg : { uri: newsimg }} style={{ height: 13, width: 13, resizeMode: "contain" }} />
      <Text style={{ fontSize: 13, color: eventType==colof?"#AF1A23":'#757575', textAlign: "center", fontFamily: 'Inter-Medium', fontWeight:"500" }}>{eventType}</Text>
    </View>
  )
}

export default NewsCategoryComponent