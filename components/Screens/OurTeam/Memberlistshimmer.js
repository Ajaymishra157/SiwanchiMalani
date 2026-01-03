import { View, Text } from 'react-native'
import React from 'react'
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

const Memberlistshimmer = () => {
    const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);

    return (
        <View style={{ paddingHorizontal: 12, marginVertical: 10 }}>
            <View
                style={{
                    backgroundColor: '#fff',
                    borderRadius: 20,
                    padding: 14,
                    flexDirection: 'row',
                    alignItems: 'center',
                    elevation: 6,
                    shadowColor: '#000',
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                    shadowOffset: { width: 0, height: 4 },
                    position: 'relative',
                }}
            >
                {/* TOP-RIGHT ID BADGE SHIMMER */}
                <View
                    style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        backgroundColor: '#f3f4f6',
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        borderBottomLeftRadius: 12,
                        borderTopRightRadius: 20,
                        zIndex: 2,
                        overflow: 'hidden',
                    }}
                >
                    <ShimmerPlaceholder
                        style={{
                            height: 12,
                            width: 40,
                            borderRadius: 4
                        }}
                    />
                </View>

                {/* PROFILE IMAGE SHIMMER */}
                <View style={{ padding: 3, borderRadius: 40 }}>
                    <ShimmerPlaceholder
                        style={{
                            width: 64,
                            height: 64,
                            borderRadius: 32
                        }}
                    />
                </View>

                {/* DETAILS SECTION SHIMMER */}
                <View style={{ flex: 1, marginLeft: 14 }}>
                    {/* Name shimmer */}
                    <ShimmerPlaceholder
                        style={{
                            height: 16,
                            width: '70%',
                            marginBottom: 6,
                            borderRadius: 4
                        }}
                    />

                    {/* City shimmer */}
                    <ShimmerPlaceholder
                        style={{
                            height: 14,
                            width: '50%',
                            marginBottom: 8,
                            borderRadius: 4
                        }}
                    />

                    {/* Phone number shimmer */}
                    <ShimmerPlaceholder
                        style={{
                            height: 14,
                            width: '60%',
                            borderRadius: 4
                        }}
                    />
                </View>

                {/* RIGHT ACTIONS SHIMMER */}
                <View style={{ alignItems: 'center', gap: 10 }}>
                    <View style={{ flexDirection: 'row', gap: 12 }}>
                        {/* Social icons shimmer */}


                        <ShimmerPlaceholder
                            style={{
                                width: 22,
                                height: 22,
                                borderRadius: 11
                            }}
                        />
                        <ShimmerPlaceholder
                            style={{
                                width: 18,
                                height: 18,
                                borderRadius: 9
                            }}
                        />
                    </View>
                </View>
            </View>
        </View>
    )
}

export default Memberlistshimmer