import { View, Text } from 'react-native'
import React from 'react'
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const ShimmerComp = () => {
    const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

    return (
        <View style={{ padding: 5, width: "95%", alignSelf: "center" }}>
            <ShimmerPlaceholder autoRun={true} visible={true} style={{ marginBottom: 16, width: "100%" }}>
                <View style={{ borderRadius: 5, padding: 10, flexDirection: 'row', alignItems: 'center', alignSelf: "center", marginTop: 5, shadowColor: "gray", elevation: 5, backgroundColor: "white", width: "100%" }}>
                    <View style={{ marginLeft: 12, width: "100%" }}>
                        <View style={{ marginTop: 5, flexDirection: "row", gap: 10, width: "100%" }}>


                            <ShimmerPlaceholder style={{ height: 25, width: 25, marginBottom: 8 }} />
                            <View style={{ width: "100%" }}>
                                <ShimmerPlaceholder style={{ height: 15, width: '40%', marginBottom: 8 }} />
                                <ShimmerPlaceholder style={{ height: 11, width: '30%', marginBottom: 8 }} />

                            </View>


                        </View>


                        <View style={{ marginTop: 5, flexDirection: "row", gap: 10 }}>
                            <ShimmerPlaceholder style={{ height: 25, width: 25 }} />

                            <ShimmerPlaceholder style={{ height: 20, width: '60%', alignSelf: "center" }} />
                        </View>


                        <View style={{ marginTop: 5, flexDirection: "row", gap: 10 }}>
                            <ShimmerPlaceholder style={{ height: 25, width: 25 }} />

                            <ShimmerPlaceholder style={{ height: 20, width: '65%', alignSelf: "center" }} />
                        </View>



                    </View>
                </View>
            </ShimmerPlaceholder>
        </View>
    )
}

export default ShimmerComp