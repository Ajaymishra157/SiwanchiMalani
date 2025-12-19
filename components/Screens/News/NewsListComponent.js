import { View, Text, Image, Dimensions } from 'react-native'
import React, { useState, useEffect } from 'react'
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const NewsListComponent = (props) => {

  const news_date = props.news_date;

  const news_heading = props.news_heading;
  const news_image = props.news_image;
  const news_place = props.news_place;
  const news_time = props.news_time;
  const [isLoading, setIsLoading] = useState(true);
  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
  const widthof = Dimensions.get('window').width;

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

    <View style={{ gap: 10 }}>
      <View style={{ }}>
        <Text style={{ fontSize: 18, fontFamily: 'Inter-Bold', color: "black", fontWeight:"600" }}>{news_heading}</Text>
          {/* <Text style={{ fontSize: 12, fontFamily: 'Inter-Bold', color: "#767676", fontWeight:"600" }}>{news_description ? news_description.length >= 100 ? news_description.substring(0, 100) + '..' : news_description : ""}</Text> */}
      </View>


      <View style={{ justifyContent: "center", alignItems: "center", width: "100%", }}>
        <ShimmerPlaceholder
          autoRun={true}
          visible={!isLoading}
          style={{ height: 250, width: "100%", justifyContent: "center", alignItems: "center" }}
        >

          <Image source={{ uri: news_image }} resizeMode='stretch' style={{ height: "100%", width: widthof-10, borderRadius:5}} />

        </ShimmerPlaceholder>

      </View>

     
    </View>

  )
}

export default NewsListComponent