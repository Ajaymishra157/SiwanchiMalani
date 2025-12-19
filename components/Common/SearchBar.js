import { View, TextInput, Image } from 'react-native';
import React from 'react';

const SearchBar = (props) => {
  return (
    <View
      style={{
        width: '100%',
        alignItems: 'center',
        paddingVertical: 10,
        backgroundColor: '#fff',
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        // Elevation for Android
        elevation: 3,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#F5F5F5',
          borderRadius: 12,
          paddingHorizontal: 12,
          paddingVertical: 6,
          width: '95%',
        }}
      >
        <TextInput
          placeholder={props.placeholder || 'Search'}
          placeholderTextColor="#A0A0A0"
          style={{
            flex: 1,
            fontFamily: 'Inter-Medium',
            color: '#000',
            fontSize: 14,
          }}
        />
        {props.img && (
          <Image
            source={props.img}
            style={{ width: 24, height: 24, resizeMode: 'contain', marginLeft: 8 }}
          />
        )}
      </View>
    </View>
  );
};

export default SearchBar;
