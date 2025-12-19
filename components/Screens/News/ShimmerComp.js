import { View, Text, Dimensions } from 'react-native'
import React from 'react'
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const ShimmerComp = () => {
    const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
    const widthof = Dimensions.get('window').width;


    return (
        <View style={{ padding: 5, width: "100%", alignSelf: "center" }}>
            <ShimmerPlaceholder autoRun={true} visible={true} style={{ marginBottom: 16, width: "100%" }}>
                <View style={{ borderRadius: 5, padding: 10,  marginTop: 5, width: "100%" }}>
                    <View style={{ width: "100%", borderBottomWidth: 0.2, borderBottomColor: "black", paddingBottom: 15 }}>


                        <View style={{ width: "100%" }}>
                            <ShimmerPlaceholder style={{ height: 20, width: '100%', marginBottom: 8 }} />
                            <ShimmerPlaceholder style={{ height: 20, width: '100%', marginBottom: 8 }} />

                        </View>

                        <View style={{ marginTop: 5, flexDirection: "row", gap: 10 }}>
                            <ShimmerPlaceholder style={{ height: 300, width: widthof - 20 }} />

                        </View>

                        <View style={{ marginTop: 5, flexDirection: "row", gap: 10, justifyContent: "space-between" }}>
                            <ShimmerPlaceholder style={{ height: 20, width: "40%" }} />
                            <ShimmerPlaceholder style={{ height: 20, width: "10%" }} />
                        </View>
                    </View>

                    <View style={{  width: "100%", flexDirection:"row", justifyContent:"space-between"}}>

                        <View style={{ marginTop: 5, gap: 10, width:"70%" }}>
                            <ShimmerPlaceholder style={{ height: 20, width: "100%" }} />
                            <ShimmerPlaceholder style={{ height: 20, width: "100%" }} />
                            <ShimmerPlaceholder style={{ height: 10, width: "50%" }} />


                        </View>

                        <ShimmerPlaceholder style={{ height: 100, width: 100 }} />

                    </View>

                </View>
            </ShimmerPlaceholder>
        </View>
    )
}

export default ShimmerComp