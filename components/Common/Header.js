import { View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation, DrawerActions } from '@react-navigation/native'

const Header = () => {
  const navigation = useNavigation()

  return (
    <View style={{
      alignItems: "center",
      backgroundColor: "white",
      justifyContent: "center",
      paddingVertical: 5
    }}>
      <TouchableOpacity
        onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
        style={{ position: 'absolute', top: 5, left: 5, paddingHorizontal: 10 }}
      >
        <Image
          source={require("../../assets/hamburger.png")}
          style={{ height: 20, width: 20, margin: 10 }}
        />
      </TouchableOpacity>

      <Image
        source={require("../../assets/logoAppNobg.png")}
        style={{ height: 40, width: 120 }}
      />
    </View>
  )
}

export default Header
