import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Linking } from 'react-native';
import URL from 'url-parse';

const Deeplinkingnavigator = () => {
    const navigation = useNavigation();

    useEffect(() => {
        const handleDeepLink = async (event) => {
            if (event.url) {
                console.log('Deep link URL:', event.url);
                await validateQuickLoginToken(event.url);
            }
        };

        const linkingListener = Linking.addEventListener('url', handleDeepLink);

        Linking.getInitialURL()
            .then(async (initialUrl) => {
                if (initialUrl) {
                    console.log('Initial URL:', initialUrl);
                    await validateQuickLoginToken(initialUrl);
                }
            })
            .catch(console.warn);

        return () => {
            linkingListener.remove();
        };
    }, [navigation]);

    const validateQuickLoginToken = async (url) => {
        const parsedUrl = new URL(url);
        const { pathname } = parsedUrl;
        const segments = pathname.split('/').filter(Boolean);
        const newsID = segments.pop();

        console.log('Parsed pathname:', pathname);
        console.log('Extracted newsID:', newsID);

        const userToken = await AsyncStorage.getItem('userId');
        console.log('User token:', userToken);

        if (!userToken) {
            navigation.navigate('LogoutHomeScreen');
            return;
        }

        if (pathname === "/") {
            navigation.navigate("HomeScreen");
        } else if (pathname.includes("NewsDetail")) {
            if (newsID && !isNaN(newsID)) {
                navigation.navigate("Navigation_News", {
                    screen: "NewsDetail",
                    params: { id: newsID }
                });
            } else {
                console.log('Invalid or missing newsID');
            }
        }
    };

    return null;
};

export default Deeplinkingnavigator;
