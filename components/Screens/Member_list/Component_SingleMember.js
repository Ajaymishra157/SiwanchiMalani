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

  useEffect(() => {
    const image = Image.prefetch(img);
    Promise.all([image])
      .then(() => {
        setIsLoading(false);
      })
      .catch(error => {
        console.error('Error prefetching image:', error);
        setIsLoading(false);
      });
  }, [img]);

  const maskPhoneNumber = (phone) => {
    return `${phone.slice(0, 4)}******`;
  };

  return (

    <View style={{ flexDirection: "row", gap: 5, borderRadius: 5, justifyContent: "space-between", shadowColor: "black", elevation: 5, backgroundColor: "white", padding: 5, marginHorizontal: 5 }}>
      <View style={{ width: "15%", justifyContent: "center" }}>
        <ShimmerPlaceholder
          autoRun={true}
          visible={!isLoading}
          style={{ height: 50, width: 50 }}
          shimmerColors={['#3baedb', '#60db3b', '#3baedb']}
        >
          <Image
            source={{ uri: img }}
            style={{ height: 50, width: 50, borderColor: 'black', borderWidth: 1 }}
          />
        </ShimmerPlaceholder>



      </View>

      <View style={{ width: "80%" }}>
        <View style={{ borderBottomWidth: 1, borderBottomColor: "gray", padding: 5 }}><Text style={{ color: "gray", fontSize: 14, fontFamily: "Inter-Medium" }}>{surname} {name} {middlename}</Text></View>

        <View style={{ flexDirection: "row", justifyContent: "space-between", padding: 5 }}>
          <View><Text style={{ color: "gray", fontSize: 14, fontSize: 13, fontFamily: "Inter-Medium" }}>{city}</Text></View>
          <View><Text style={{ color: "gray", fontSize: 14, fontSize: 13, fontFamily: "Inter-Medium" }}>{id}</Text></View>

        </View>


        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 5 }}>
            <Image source={calllogo} style={{ height: 12, width: 12 }} />
            <TouchableOpacity onLongPress={() => copyToClipboard(phone_no)} ><Text style={{ color: "gray", fontSize: 12, fontFamily: "Inter-Medium" }}> {isLoggedIn ? phone_no : maskPhoneNumber(phone_no)}</Text></TouchableOpacity>
          </View>

          <View style={{ flexDirection: "row", gap: 5 }}>
            {youtube && (
              <>
                <TouchableOpacity onPress={openYoutube}>
                  <Image source={yticon} style={{ height: 22, width: 20 }} />
                </TouchableOpacity>
                <View style={{ justifyContent: 'center' }}>
                  <Text style={{ color: "gray", fontSize: 14, fontFamily: "Inter-Medium" }}>|</Text>
                </View>
              </>
            )}

            {instagram && (
              <>
                <TouchableOpacity onPress={openInstagram}>
                  <Image source={igicon} style={{ height: 20, width: 20 }} />
                </TouchableOpacity>
                <View style={{ justifyContent: 'center' }}>
                  <Text style={{ color: "gray", fontSize: 14, fontFamily: "Inter-Medium" }}>|</Text>
                </View>
              </>
            )}

            {facebook && (
              <>
                <TouchableOpacity onPress={openFacebook}>
                  <Image source={fbicon} style={{ height: 18, width: 18 }} />
                </TouchableOpacity>
                <View style={{ justifyContent: 'center' }}>
                  <Text style={{ color: "gray", fontSize: 14, fontFamily: "Inter-Medium" }}>|</Text>
                </View>
              </>
            )}

            {youtube || instagram || facebook ? (
              <>
                <TouchableOpacity onPress={openWhatsApp}>
                  <Image source={whatsapplogo} style={{ height: 22, width: 22 }} />
                </TouchableOpacity>
              </>
            ) : (
              <TouchableOpacity onPress={openWhatsApp}>
                <Image source={whatsapplogo} style={{ height: 22, width: 22 }} />
              </TouchableOpacity>
            )}

            <View style={{ justifyContent: 'center' }}><Text style={{ color: "gray", fontSize: 14, fontFamily: "Inter-Medium" }}>|</Text></View>

            <TouchableOpacity onPress={handleCallPress} style={{ justifyContent: 'center' }}><Text style={{ color: "blue", fontSize: 13, fontFamily: "Inter-Medium" }}>Call</Text></TouchableOpacity>
            {/* <View style={{ justifyContent: 'center' }}><Text style={{ color: "gray", fontSize:14, fontFamily:"Inter-Medium" }}>|</Text></View> */}

          </View>

        </View>

      </View>
    </View>

  )
}

export default Component_SingleMember