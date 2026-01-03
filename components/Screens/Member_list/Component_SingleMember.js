import { View, Text, Image, Linking, TouchableOpacity, PermissionsAndroid, Alert, ImageBackground } from 'react-native'
import React, { useEffect, useState } from 'react'
import Contacts from 'react-native-contacts';
import Clipboard from '@react-native-clipboard/clipboard';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const Component_SingleMember = (props) => {

  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
  const useImg = require("../../../assets/help.png");
  const whatsapplogo = require("../../../assets/whatsapp.png");
  const callicon = require('../../../assets/calling.png')
  const yticon = require("../../../assets/youtube.png");
  const igicon = require("../../../assets/Instagram_icon.png.webp")
  const fbicon = require("../../../assets/facebook.png")
  const calllogo = require("../../../assets/call.png");
  const placeholderimg = require("../../../assets/placeholderImg.png");




  const id = props.id;
  const name = props.name;
  const middlename = props.middlename;
  const surname = props.surname;
  const city = props.city;
  const img = props.img;
  const phone_no = props.phone_no;
  const youtube = props.youtube;
  const instagram = props.instagram;
  const facebook = props.facebook;
  const isLoggedIn = props.isLoggedIn;


  const navigation = useNavigation();

  const saveContact = async () => {
    openContactPicker()
  };

  openContactPicker = () => {
    let number = phone_no;
    let newPerson = {
      phoneNumbers: [{
        label: "mobile",
        number: number,
      }],
    };

    Contacts.openContactForm(newPerson)

  };

  const openYoutube = () => {
    if (isLoggedIn) {
      if (youtube) {
        Linking.openURL(youtube).catch((err) =>
          console.error('Error opening YouTube:', err)
        );
      }
    } else {
      navigation.navigate('LogoutHomeScreen');
    }
  }

  const openInstagram = () => {
    if (isLoggedIn) {
      if (instagram) {
        Linking.openURL(instagram).catch((err) =>
          console.error('Error opening Instagram:', err)
        );
      }
    } else {
      navigation.navigate('LogoutHomeScreen');
    }
  }

  const openFacebook = () => {
    if (isLoggedIn) {
      if (facebook) {
        Linking.openURL(facebook).catch((err) =>
          console.error('Error opening Facebook:', err)
        );
      }
    } else {
      navigation.navigate('LogoutHomeScreen');
    }
  }

  const handleCallPress = () => {
    if (isLoggedIn) {
      const phoneUrl = `tel:${phone_no}`;
      Linking.openURL(phoneUrl);
    } else {
      navigation.navigate('LogoutHomeScreen');
    }
  };

  const openWhatsApp = () => {
    if (isLoggedIn) {
      const whatsappUrl = `whatsapp://send?phone=${phone_no}`;
      Linking.openURL(whatsappUrl).catch((err) =>
        console.error('Error opening WhatsApp:', err)
      );
    } else {
      navigation.navigate('LogoutHomeScreen');
    }
  };

  const copyToClipboard = (val) => {
    if (val) {
      Clipboard.setString(val);
    }
  };

  const [isLoading, setIsLoading] = useState(true);

  // useEffect(() => {
  //   const image = Image.prefetch(img);
  //   Promise.all([image])
  //     .then(() => {
  //       setIsLoading(false);
  //     })
  //     .catch(error => {
  //       console.error('Error prefetching image:', error);
  //       setIsLoading(false);
  //     });
  // }, [img]);

  const firstLetter = (name || surname || '?').charAt(0).toUpperCase();
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!img) {
      setIsLoading(false);
      setImageError(true);
      return;
    }

    Image.prefetch(img)
      .then(() => setIsLoading(false))
      .catch(() => {
        setIsLoading(false);
        setImageError(true);
      });
  }, [img]);


  const maskPhoneNumber = (phone) => {
    return `${phone.slice(0, 4)}******`;
  };

  return (

    <View style={{ paddingHorizontal: 12, marginVertical: 10 }}>
      <View
        style={{
          backgroundColor: '#fff',
          borderRadius: 20,
          padding: 14,
          flexDirection: 'row',
          alignItems: 'center',
          elevation: 6,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 4 },
          position: 'relative', // important for absolute badge
        }}
      >
        {/* TOP-RIGHT ID / STATUS BADGE */}
        <View
          style={{


            position: 'absolute',
            top: 0,
            right: 0,
            backgroundColor: '#ec7575ff',
            paddingHorizontal: 8,
            paddingVertical: 2,
            borderBottomLeftRadius: 12,
            borderTopRightRadius: 12,
            zIndex: 2,

            zIndex: 2,
          }}
        >
          <Text style={{ color: '#fff', fontSize: 10, fontFamily: 'Inter-SemiBold' }}>
            {id}
          </Text>
        </View>

        {/* PROFILE IMAGE */}
        <TouchableOpacity
          onPress={() => {
            if (props.onImagePress) {
              props.onImagePress(imageError ? null : img, firstLetter);
            }
          }}
        >
          <View
            style={{
              padding: 3,
              borderRadius: 40,

            }}
          >
            {imageError ? (
              <View
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  backgroundColor: '#ef4444',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: '#fff', fontSize: 24, fontFamily: 'Inter-Bold' }}>
                  {firstLetter}
                </Text>
              </View>
            ) : (
              <Image
                source={{ uri: img }}
                onError={() => setImageError(true)}
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  backgroundColor: '#f3f4f6',
                }}
              />
            )}
          </View>
        </TouchableOpacity>

        {/* DETAILS */}
        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text
            numberOfLines={1}
            style={{
              fontSize: 13,
              fontFamily: 'Inter-Bold',
              color: '#111827',
            }}
          >
            {[surname, name, middlename].filter(Boolean).join(' ')}
          </Text>

          <Text
            style={{
              fontSize: 12,
              color: '#6b7280',
              marginTop: 2,
              fontFamily: 'Inter-Medium',
            }}
          >
            {city}
          </Text>

          {/* PHONE */}
          <TouchableOpacity
            onLongPress={() => copyToClipboard(phone_no)}
            style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}
          >
            <Text
              style={{
                fontSize: 12,
                color: '#2563eb',
                fontFamily: 'Inter-SemiBold',
              }}
            >
              {isLoggedIn ? phone_no : maskPhoneNumber(phone_no)}
            </Text>
          </TouchableOpacity>
        </View>

        {/* RIGHT ACTIONS */}
        <View style={{ alignItems: 'center', gap: 10 }}>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            {youtube && (
              <TouchableOpacity onPress={openYoutube}>
                <Image source={yticon} style={{ width: 20, height: 20 }} />
              </TouchableOpacity>
            )}
            {instagram && (
              <TouchableOpacity onPress={openInstagram}>
                <Image source={igicon} style={{ width: 20, height: 20 }} />
              </TouchableOpacity>
            )}
            {facebook && (
              <TouchableOpacity onPress={openFacebook}>
                <Image source={fbicon} style={{ width: 18, height: 18 }} />
              </TouchableOpacity>
            )}
            <TouchableOpacity onPress={openWhatsApp}>
              <Image source={whatsapplogo} style={{ width: 22, height: 22 }} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleCallPress}>
              <Image source={callicon} style={{ width: 18, height: 18 }} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>




  )
}

export default Component_SingleMember