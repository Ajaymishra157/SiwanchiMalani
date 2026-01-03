import { View, TextInput, Image } from 'react-native';
import React from 'react';

const SearchBar = (props) => {
  const redColor = '#f89f9fff'; // 🔴 Replace with the exact red you want

  return (
    <View
      style={{
        width: '100%',
        alignItems: 'center',
        paddingVertical: 10,
        backgroundColor: redColor, // Outer background is red
        // rounded corners for outer container
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#fff', // Inner search bar is white
          borderRadius: 12,
          paddingHorizontal: 6,

          width: '95%',
        }}
      >
        {props.img && (
          <Image
            source={props.img}
            style={{ width: 22, height: 22, resizeMode: 'contain', marginRight: 8 }}
          />
        )}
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
      </View>
    </View>
  );
};

export default SearchBar;
