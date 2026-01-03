import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const Logout = () => {
  const [modalVisible, setModalVisible] = useState(true);
  const navigation = useNavigation();

  const handleLogout = async () => {
    try {
      await AsyncStorage.clear();
      navigation.reset({
        index: 0,
        routes: [{ name: 'LogoutHomeScreen' }],
      });
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  const handleCancel = () => {
    setModalVisible(false);
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1 }}>
      <Modal
        transparent
        animationType="slide"
        visible={modalVisible}
        onRequestClose={handleCancel}
      >
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.6)',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <View style={{
            width: '85%',
            backgroundColor: '#fff',
            borderRadius: 15,
            padding: 25,
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.3,
            shadowRadius: 10,
            elevation: 10
          }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: '#333', textAlign: 'center', marginBottom: 20 }}>
              Are you sure you want to logout?
            </Text>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
              <TouchableOpacity
                onPress={handleCancel}
                style={{
                  flex: 1,
                  marginRight: 10,
                  backgroundColor: '#E0E0E0',
                  paddingVertical: 12,
                  borderRadius: 10,
                  alignItems: 'center'
                }}
              >
                <Text style={{ color: '#555', fontWeight: '600' }}>No</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleLogout}
                style={{
                  flex: 1,
                  marginLeft: 10,
                  backgroundColor: '#4C74FA',
                  paddingVertical: 12,
                  borderRadius: 10,
                  alignItems: 'center',
                  shadowColor: '#4C74FA',
                  shadowOffset: { width: 0, height: 5 },
                  shadowOpacity: 0.4,
                  shadowRadius: 10,
                  elevation: 5
                }}
              >
                <Text style={{ color: 'white', fontWeight: '700' }}>Yes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Logout;
