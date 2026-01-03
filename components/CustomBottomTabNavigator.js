import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, Modal, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Entypo from 'react-native-vector-icons/Entypo'

const screens = [
  { name: 'News', logo: require('../assets/news.png'), Component: 'Navigation_News' },
  { name: 'Gallery', logo: require('../assets/gallery.png'), Component: 'NavigationGallery' },
  { name: 'Helpline', logo: require('../assets/emergency.png'), Component: 'Navigation_Emergency' },
  { name: 'Our Team', logo: require('../assets/our_team.png'), Component: 'NavigationOurTeam' },
  { name: 'About Us', logo: require('../assets/about_us.png'), Component: 'NavigationAboutUs' },
  { name: 'Matrimonial', logo: require('../assets/matrimonial.png'), Component: 'Navigation_Matrimonial' },
  { name: 'Job', logo: require('../assets/job.png'), Component: 'Navigation_Job' },
  { name: 'Member List', logo: require('../assets/member_list.png'), Component: 'Navigation_MemberList' },
  { name: 'Advance Search', logo: require('../assets/advance_search.png'), Component: 'NavigationAdvanceSearch' },
];

const CustomBottomTabNavigator = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('News');
  const navigation = useNavigation();

  const getVisibleTabs = () => {
    const index = screens.findIndex(screen => screen.name === activeTab);
    const nextIndex = (index + 1) % screens.length;
    return [screens[index], screens[nextIndex]];
  };

  const handleTabPress = (tab) => {
    setActiveTab(tab.name);
    navigation.navigate(tab.Component);
  };

  const renderTabContent = (tab) => (
    <TouchableOpacity
      key={tab.name}
      onPress={() => handleTabPress(tab)}
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
        marginHorizontal: 5,
        borderRadius: 15,
        backgroundColor: '#fff', // Hamesha white
      }}
    >
      <Image source={tab.logo} style={{ height: 28, width: 28 }} />
      <Text style={{ color: '#333', fontFamily: 'Inter-Medium', fontSize: 12, marginTop: 2 }}>
        {tab.name}
      </Text>
    </TouchableOpacity>
  );

  const renderModalContent = () => (
    <View
      style={{
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        width: '100%',
        paddingHorizontal: 20,
        paddingVertical: 15,
        maxHeight: '60%',
      }}
      onStartShouldSetResponder={() => true}
      onTouchEnd={e => e.stopPropagation()}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
        <Text style={{ fontSize: 18, fontFamily: 'Inter-SemiBold', color: '#333' }}>More Options</Text>

      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {screens.filter(screen => !getVisibleTabs().includes(screen)).map(screen => (
          <TouchableOpacity
            key={screen.name}
            onPress={() => { handleTabPress(screen); setModalVisible(false); }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginVertical: 8,
              paddingVertical: 8,
              paddingHorizontal: 10,
              borderRadius: 10,
              backgroundColor: '#f5f5f5', // Hamesha grey modal background
            }}
          >
            <Image source={screen.logo} style={{ height: 25, width: 25, marginRight: 15 }} />
            <Text style={{ fontSize: 16, color: '#333', fontFamily: 'Inter-Regular' }}>{screen.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          width: '100%',
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#ddd',
          paddingHorizontal: 10,
          paddingVertical: 6,
          shadowColor: '#000',
          shadowOpacity: 0.05,
          shadowOffset: { width: 0, height: -2 },
          shadowRadius: 5,
          elevation: 3,
        }}
      >
        {getVisibleTabs().map(renderTabContent)}

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 8,
            marginHorizontal: 5,
            borderRadius: 15,
            backgroundColor: '#f5f5f5',
          }}
        >
          <Text style={{ color: '#007BFF', fontFamily: 'Inter-Medium', fontSize: 14 }}>MORE</Text>
        </TouchableOpacity>
      </View>

      <Modal
        transparent={true}
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity activeOpacity={1} onPress={() => setModalVisible(false)} style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '100%',
              paddingVertical: 5,
            }}>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={{
                marginRight: 10,
                backgroundColor: 'white',
                borderRadius: 50,
              }}>
              <Entypo name="cross" size={25} color="black" />
            </TouchableOpacity>
          </View>
          {renderModalContent()}
        </TouchableOpacity>
      </Modal>
    </>
  );
};

export default CustomBottomTabNavigator;
