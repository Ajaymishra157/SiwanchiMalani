import { View, Text, Image, StyleSheet } from 'react-native';
import React from 'react';

const CategoryListComponent = ({ eventType, imagetoshow }) => {
    return (
        <View style={styles.card}>
            <Image
                source={{ uri: imagetoshow }}
                style={styles.image}
            />

            <Text style={styles.title} numberOfLines={2}>
                {eventType}
            </Text>
        </View>
    );
};

export default CategoryListComponent;

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 3 },
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: 130,
        resizeMode: 'cover',
    },
    title: {
        fontSize: 14,
        fontFamily: 'Inter-SemiBold',
        color: '#333',
        padding: 10,
        textAlign: 'center',
    },
});
