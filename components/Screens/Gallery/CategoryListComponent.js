import { View, Text, ImageBackground } from 'react-native';
import React from 'react';

const CategoryListComponent = (props) => {
    const { eventType, imagetoshow } = props;

    return (
        <View style={{elevation: 3,shadowColor: 'black',backgroundColor: 'white',borderRadius: 10,flex: 1}}>
            <View style={{borderRadius: 10,overflow: 'hidden'}}>
                <ImageBackground source={{ uri: imagetoshow }} style={{ height: 100, width: 110, justifyContent: 'flex-end', alignItems:'center' }}>
                    <Text style={{fontSize: 12,color: '#FFF',fontFamily: 'Inter-SemiBold',backgroundColor: 'rgba(80, 80, 80, 0.7)',padding: 5,borderRadius: 5,margin: 7, textAlign:'center'}}>{eventType}</Text>
                </ImageBackground>
            </View>
        </View>
    );
};

export default CategoryListComponent;
