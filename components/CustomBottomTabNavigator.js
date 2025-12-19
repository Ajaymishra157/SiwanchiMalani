import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Define screens with their corresponding navigation routes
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

  // Get the currently visible tabs
  const getVisibleTabs = () => {
    const index = screens.findIndex(screen => screen.name === activeTab);
    const nextIndex = (index + 1) % screens.length;
    return [screens[index], screens[nextIndex]];
  };

  // Handle tab press to navigate to the correct screen
  const handleTabPress = (tab) => {
    setActiveTab(tab.name);
    navigation.navigate(tab.Component);
  };

  // Render each tab
  const renderTabContent = (tab) => (
    <View key={tab.name} style={{ width: '33%', alignItems: 'center', justifyContent: 'center' }}>
      <TouchableOpacity
        onPress={() => handleTabPress(tab)}
        style={{ alignItems: 'center', padding: 8 }}
        accessibilityLabel={`Navigate to ${tab.name}`}
      >
        <Image source={tab.logo} style={{ height: 30, width: 30 }} />
        <Text style={{ color: 'gray', fontFamily: 'Inter-Medium', fontSize: 14 }}>{tab.name}</Text>
      </TouchableOpacity>
    </View>
  );

  // Render modal content
  const renderModalContent = () => (
    <View style={{ backgroundColor: 'white', justifyContent: 'flex-end', width: '100%', padding: 20 }}>
      <TouchableOpacity onPress={() => setModalVisible(false)} style={{ alignSelf: 'flex-end' }}>
        <Text style={{ fontSize: 20, color: 'black' }}>✖</Text>
      </TouchableOpacity>
      {screens.filter(screen => !getVisibleTabs().includes(screen)).map(screen => (
        <TouchableOpacity
          key={screen.name}
          onPress={() => { handleTabPress(screen); setModalVisible(false); }}
          style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 5 }}
          accessibilityLabel={`Select ${screen.name}`}
        >
          <Image source={screen.logo} style={{ height: 20, width: 20, marginRight: 10 }} />
          <Text style={{ fontSize: 18, color: '#000', fontFamily: 'Inter-Regular' }}>{screen.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <>
      <View style={{ flexDirection: 'row', width: '100%', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#ccc', justifyContent: 'space-between', paddingHorizontal: 10, paddingVertical: 5 }}>
        {getVisibleTabs().map(renderTabContent)}
        <View style={{ width: '33%', alignItems: 'center', justifyContent: 'center' }}>
          <TouchableOpacity onPress={() => setModalVisible(true)} style={{ alignItems: 'center', padding: 8 }}>
            <Text style={{ color: 'blue', fontFamily: 'Inter-Medium', fontSize: 14 }}>MORE</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Modal
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end', alignItems: 'center' }}>
          {renderModalContent()}
        </View>
      </Modal>
    </>
  );
};

export default CustomBottomTabNavigator;
