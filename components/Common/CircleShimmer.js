import React, { useRef, useEffect } from 'react';
import { Animated, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const CircleShimmer = ({ size = 50 }) => {
    const translateX = useRef(new Animated.Value(-size)).current;

    useEffect(() => {
        Animated.loop(
            Animated.timing(translateX, {
                toValue: size,
                duration: 1200,
                useNativeDriver: true,
            })
        ).start();
    }, []);

    return (
        <View
            style={{
                height: size,
                width: size,
                borderRadius: size / 2,
                backgroundColor: '#e0e0e0',
                overflow: 'hidden',
            }}
        >
            <Animated.View
                style={{
                    height: size,
                    width: size,
                    transform: [{ translateX }],
                }}
            >
                <LinearGradient
                    colors={['#e0e0e0', '#f5f5f5', '#e0e0e0']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{
                        height: size,
                        width: size,
                    }}
                />
            </Animated.View>
        </View>
    );
};

export default CircleShimmer;
