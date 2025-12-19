import { View, Text, Image } from 'react-native'
import React, { useState } from 'react'
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const MynewsComponennt = ({newsTitle, newsTag,newsImage}) => {
    const shareLogo = require("../../../assets/image.png");
    const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
    const [isLoading, setIsLoading] = useState(true);

    return (
        <View style={{ marginTop: 10 }}>
            <View style={{ gap: 10, width: "90%", flexDirection: "row" }}>


                <View style={{ width: "75%", justifyContent: "space-between" }}>
                    <Text style={{ fontSize: 15, fontFamily: 'Inter-Bold', color: "black" }}>{newsTitle}</Text>

                    <Text style={{ fontSize: 15, color: "#000", fontFamily: 'Inter-SemiBold', marginVertical: 10 }}>{newsTag}</Text>

                </View>
                <View style={{ width: "25%" }}>
                    {/* <ShimmerPlaceholder autoRun={true} visible={!isLoading} style={{ height: 100, width: 100 }}> */}
                    <Image source={{uri: newsImage}} style={{ height: 100, width: 100, borderRadius: 5 }} resizeMode='contain' />
                    {/* </ShimmerPlaceholder> */}
                </View>
            </View>
        </View>
    )
}

export default MynewsComponennt