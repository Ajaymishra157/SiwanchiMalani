import { View, Text, Image } from 'react-native'
import React, { useState, useEffect } from 'react'
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const NewsListComponent2 = (props) => {

  const news_date = props.news_date;
  const news_heading = props.news_heading;
  const news_image = props.news_image;
  const news_tag = props.news_tag;
  const news_place = props.news_place;
  const news_time = props.news_time;
  const [isLoading, setIsLoading] = useState(true);
  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
  const shareLogo = require("../../../assets/send.png");
  const saveLogo = require("../../../assets/bookmark.png")



  useEffect(() => {
    if (news_image) {
      const image = Image.prefetch(news_image);

      Promise.all([image])
        .then(() => {
          setIsLoading(false);
        })
        .catch((error) => {
          console.error('Error prefetching image:', error);
          setIsLoading(false);
        });
    }
  }, [news_image]);

  return (

    <View style={{marginTop:10}}>
      <View style={{  gap:10, width:"90%", flexDirection:"row"}}>


       <View style={{width:"75%", justifyContent:"space-between"}}>
        <Text style={{ fontSize: 15, fontFamily: 'Inter-Bold', color: "black" }}>{news_heading}</Text>
          {/* <Text style={{ fontSize: 10, fontFamily: 'Inter-Bold', color: "gray" }}>{news_description ? news_description.length >= 100 ? news_description.substring(0, 100) + '...' : news_description : ""}</Text> */}
        
        <Text style={{  fontSize: 15, color: "#000", fontFamily: 'Inter-SemiBold', marginVertical:10  }}>{news_tag}</Text>

        </View>
      <View style={{width:"25%"}}>
          <ShimmerPlaceholder autoRun={true} visible={!isLoading} style={{ height: 100, width: 100 }}>
            <Image source={{ uri: news_image }} style={{ height: "100%",width:"100%", borderRadius: 5 }} resizeMode='contain' />
          </ShimmerPlaceholder>
          </View>
      </View>
    </View>

  )
}

export default NewsListComponent2