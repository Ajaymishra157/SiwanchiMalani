import { View, Text } from 'react-native'
import React from 'react'
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const ShimmerComp = () => {
    const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

    return (
        <View style={{padding:5,width:"95%", alignSelf:"center"}}>
            <ShimmerPlaceholder autoRun={true} visible={true} style={{ marginBottom: 16 }}>
                <View style={{borderRadius:10, padding:10, flexDirection: 'row', alignItems: 'center', alignSelf:"center", marginTop:5, shadowColor:"gray", elevation:5, backgroundColor:"white"}}>
                    <ShimmerPlaceholder style={{ height: 50, width: 50, }} />
                    <View style={{ marginLeft: 12 }}>
                       <View style={{borderBlockColor:"black", borderBottomWidth:1}}><ShimmerPlaceholder style={{ height: 16, width: '80%', marginBottom: 8}} /></View>
                        <View style={{marginTop:5, flexDirection:"row", justifyContent:"space-between"}}>
                            <ShimmerPlaceholder style={{ height: 16, width: '60%' }} />
                            <ShimmerPlaceholder style={{ height: 16, width: '20%' }} />
                            </View>
                            <View style={{marginTop:5, flexDirection:"row", justifyContent:"space-between"}}>
                            <ShimmerPlaceholder style={{ height: 16, width: '45%' }} />
                            <ShimmerPlaceholder style={{ height: 16, width: '45%' }} />
                            </View>
                    </View>
                </View>
            </ShimmerPlaceholder>
        </View>
    )
}

export default ShimmerComp