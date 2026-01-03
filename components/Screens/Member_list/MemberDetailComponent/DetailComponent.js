import { View, Text } from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';

const DetailComponent = ({ propname, propval }) => {

  const getIconConfig = () => {
    switch (propname) {
      case 'Gender': return { icon: 'man-outline', color: '#3B82F6' };
      case 'Date Of Birth': return { icon: 'calendar-outline', color: '#F59E0B' };
      case 'Marital Status': return { icon: 'heart-outline', color: '#EF4444' };
      case 'Blood Group':
      case 'Blood Donor': return { icon: 'water-outline', color: '#DC2626' };
      case 'Qualification': return { icon: 'book-outline', color: '#6366F1' };
      case 'Profession': return { icon: 'briefcase-outline', color: '#0EA5E9' };
      case 'Email': return { icon: 'mail-outline', color: '#10B981' };
      case 'Website': return { icon: 'globe-outline', color: '#8B5CF6' };
      case 'Business Category': return { icon: 'business-outline', color: '#F97316' };
      case 'Other Community': return { icon: 'people-outline', color: '#14B8A6' };
      case 'Nanihal': return { icon: 'home-outline', color: '#A855F7' };
      case 'Representative': return { icon: 'person-outline', color: '#EC4899' };
      default: return { icon: 'information-circle-outline', color: '#6B7280' };
    }
  };

  const { icon, color } = getIconConfig();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB', // light grey
      }}
    >
      {/* ICON */}
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: `${color}20`,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Ionicons name={icon} size={22} color={color} />
      </View>

      {/* TEXT */}
      <View style={{ marginLeft: 12, flex: 1 }}>
        <Text
          style={{
            fontSize: 14,
            fontFamily: 'Inter-SemiBold',
            color: '#374151',
            marginBottom: 2,
          }}
        >
          {propname}
        </Text>

        <Text
          style={{
            fontSize: 15,
            fontFamily: 'Inter-Regular',
            color: color,
          }}
        >
          {propval || '----'}
        </Text>
      </View>
    </View>
  );
};

export default DetailComponent;
