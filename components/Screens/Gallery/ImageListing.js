import { View, Text, TouchableOpacity, Modal, Image, Dimensions, Alert, ScrollView, PermissionsAndroid, Platform, NativeModules, ToastAndroid } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native';
import ShimmerComponent from './ShimmerComponent';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator';
import RNFS from 'react-native-fs';
import ViewShot from 'react-native-view-shot';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';
import Entypo from 'react-native-vector-icons/Entypo'
import Ionicons from 'react-native-vector-icons/Ionicons';
const { MediaScannerModule } = NativeModules;

const ImageListing = () => {
    const navigation = useNavigation()
    const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
    const deviceWidth = Dimensions.get('window').width;
    const wid90 = (deviceWidth * 90) / 100;
    const desiredWidth = wid90;
    const GAP = 10;
    const imageWidth = (deviceWidth - GAP * 3) / 2;
    const route = useRoute();
    const viewShotRef = useRef(null);
    const categoryName = route.params.category_name;
    const id = route.params.id;
    const [data, setData] = useState(null);
    const [imgModal, setimgModal] = useState(false);
    const [imgToShow, setImageToShow] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [filterOption, setFilterOption] = useState('newtoold');
    const [selectedFilter, setSelectedFilter] = useState('newtoold');
    const rightArrow = require("../../../assets/right-arrow.png");
    const next = require("../../../assets/next.png");
    const previous = require("../../../assets/previous.png");
    const nodata = require("../../../assets/nojobfound.jpg");
    const headlogo = require("../../../assets/logoAppNobg.png");
    const hamburger = require("../../../assets/backArrow.png");
    const filtericon = require("../../../assets/filter.png");
    const downloadicon = require("../../../assets/download.png");

    const [showButtons, setShowButtons] = useState(true);

    const [currentIndex, setCurrentIndex] = useState(0);

    const scrollRef = useRef(null);


    const imageList = data && data !== "nodata"
        ? data.map(item => item.Image)
        : [];


    const onSwipeEnd = (e) => {
        const offsetX = e.nativeEvent.contentOffset.x;
        const index = Math.round(offsetX / desiredWidth);

        setCurrentIndex(index);
        setImageToShow(imageList[index]);
        resetButtonsTimer();
    };



    const hideButtons = () => {
        setShowButtons(false);
    };

    const resetButtonsTimer = () => {
        setShowButtons(true);
        clearInterval(buttonsTimer);
        startButtonsTimer();
    };

    const startButtonsTimer = () => {
        buttonsTimer = setInterval(() => {
            hideButtons();
        }, 2000);
    };

    useEffect(() => {
        startButtonsTimer();
        return () => clearInterval(buttonsTimer);
    }, []);



    const fetchMemberList = async () => {
        const response = await fetch(API_ENDPOINTS.GALLERY_CATEGORY_WISE_PHOTO, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ gallery_category_id: id }),
        });
        const result = await response.json();
        if (result.code == "200") {
            if (result.payload.length > 0) {
                setData(result.payload);
                settotalimage(result.payload.length)
            }
            else {
                setData("nodata");
            }
        }
    }

    const filtergallery = async (sort_order) => {
        const response = await fetch(API_ENDPOINTS.GALLERY_FILTER, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ gallery_category_id: id, sort_order }),
        });
        const result = await response.json();
        if (result.code == "200") {
            if (result.payload.length > 0) {
                setData(result.payload);
                setSelectedFilter(sort_order);
            } else {
                setData("nodata");
            }
        }
    };

    const handleFilter = (option) => {
        setFilterOption(option);
        filtergallery(option);
        setFilterModalVisible(false);
    };

    const clearFilter = async () => {
        setSelectedFilter(''); // Reset to default filter
        await fetchMemberList(); // Fetch data without applying any filter
        setFilterModalVisible(false);
    };

    useEffect(() => {
        fetchMemberList();
    }, [id])

    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [totalimage, settotalimage] = useState(0);


    const modelOpener = (imageUrl) => {
        const index = imageList.findIndex(img => img === imageUrl);
        setCurrentIndex(index);
        setImageToShow(imageUrl);
        setimgModal(true);
    };


    useEffect(() => {
        if (imgToShow) {
            const image = Image.prefetch(imgToShow);

            Promise.all([image])
                .then(() => {
                    setIsLoading(false);
                })
                .catch((error) => {
                    console.error('Error prefetching image:', error);
                    setIsLoading(false);
                });
        }
    }, [imgToShow]);

    const showNextImage = () => {
        if (currentIndex < imageList.length - 1) {
            const nextIndex = currentIndex + 1;
            setCurrentIndex(nextIndex);
            setImageToShow(imageList[nextIndex]);

            scrollRef.current?.scrollTo({
                x: nextIndex * desiredWidth,
                animated: true,
            });
        }
    };


    const showPreviousImage = () => {
        if (currentIndex > 0) {
            const prevIndex = currentIndex - 1;
            setCurrentIndex(prevIndex);
            setImageToShow(imageList[prevIndex]);

            scrollRef.current?.scrollTo({
                x: prevIndex * desiredWidth,
                animated: true,
            });
        }
    };




    const requestExternalStoragePermission = async () => {
        if (Platform.OS === 'android') {
            if (Platform.Version >= 33) {
                return true; // Android 13+ auto handled
            }

            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
            );

            return granted === PermissionsAndroid.RESULTS.GRANTED;
        }
        return true;
    };


    const downloadImage = async (url) => {
        const hasPermission = await requestExternalStoragePermission();
        if (!hasPermission) {
            Alert.alert('Permission Denied', 'Unable to download image without storage permission.');
            return;
        }

        try {
            const fileName = url.split('/').pop();
            const filePath = `${RNFS.PicturesDirectoryPath}/${fileName}`;

            console.log('Downloading image from URL:', url);
            console.log('Saving image to file path:', filePath);

            // Download the image
            await RNFS.downloadFile({ fromUrl: url, toFile: filePath }).promise;

            // Notify media scanner to make the image appear in the gallery
            if (Platform.OS === 'android') {
                MediaScannerModule.scanFile(filePath, 'image/jpeg'); // Add MIME type
            }

            Alert.alert('Success', 'Image downloaded successfully!');
        } catch (error) {
            Alert.alert('Error', 'Failed to download image');
            console.error('Download error:', error);
        }
    };

    const captureAndSave = async () => {
        const hasPermission = await requestExternalStoragePermission();
        if (!hasPermission) {
            Alert.alert('Permission denied');
            return;
        }

        try {
            const uri = await viewShotRef.current.capture();

            const fileName = `gallery_${Date.now()}.png`;

            // ✅ SAFEST public path
            const filePath = `${RNFS.PicturesDirectoryPath}/${fileName}`;

            // ❗ moveFile ❌
            // ✅ copyFile ✔
            await RNFS.copyFile(uri.replace('file://', ''), filePath);

            if (Platform.OS === 'android') {
                MediaScannerModule.scanFile(filePath, 'image/png');
            }

            ToastAndroid.show('Image saved to Gallery', ToastAndroid.SHORT);
        } catch (error) {
            console.log('SAVE ERROR:', error);
            Alert.alert('Error', 'Image save failed');
        }
    };

    return (
        <View style={{ flex: 1, backgroundColor: "white" }}>
            <View style={{ backgroundColor: "white", paddingVertical: 6, justifyContent: 'space-between', flexDirection: 'row', paddingHorizontal: 10 }}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 5, padding: 6 }}>
                    <Image source={hamburger} style={{ height: 20, width: 20 }} />
                </TouchableOpacity>
                <Image source={headlogo} style={{ height: 40, width: 120 }} />

                <TouchableOpacity onPress={() => {
                    if (data === "nodata") {
                        // Handle the dot text action here if needed
                    } else {
                        setFilterModalVisible(true);
                    }
                }} style={{ marginTop: 3, padding: 6 }}>
                    {data === "nodata" ? (
                        <Text style={{ fontSize: 25, color: '#fff', fontFamily: 'Inter-Bold' }}>•</Text> // Dot text
                    ) : (
                        <Image source={filtericon} style={{ height: 25, width: 25, tintColor: '#000' }} />
                    )}
                </TouchableOpacity>
            </View>

            <ScrollView
                contentContainerStyle={{
                    flexDirection: "row",
                    flexWrap: "wrap",
                    paddingHorizontal: GAP,
                    backgroundColor: 'white'
                }}
            >
                {data && data !== "nodata" ? data.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        onPress={() => { modelOpener(item.Image); resetButtonsTimer() }}
                        style={{
                            width: imageWidth,
                            height: imageWidth,
                            marginBottom: GAP,
                            marginRight: index % 2 === 0 ? GAP : 0
                        }}
                    >
                        <ShimmerComponent
                            img={item.Image}
                            width={imageWidth}
                            height={imageWidth}
                        />
                    </TouchableOpacity>
                )) : null}
            </ScrollView>


            {data && data == "nodata" ?
                <View style={{ alignItems: "center", justifyContent: "center" }}>
                    <Image source={nodata} style={{ width: "90%", height: 500, }} />
                </View>

                : <></>}
            <Modal
                animationType="fade"
                transparent
                visible={imgModal}
                onRequestClose={() => setimgModal(false)}
            >
                <View style={{
                    flex: 1,
                    backgroundColor: 'rgba(0,0,0,0.85)',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>

                    {/* CLOSE BUTTON - हमेशा visible रहेगा */}
                    <TouchableOpacity
                        onPress={() => setimgModal(false)}
                        style={{
                            position: 'absolute',
                            top: 40,
                            right: 20,
                            zIndex: 10,
                            backgroundColor: 'white',
                            borderRadius: 20,
                            padding: 6,
                            elevation: 5, // Android shadow
                        }}
                    >
                        <Ionicons name="close" size={26} color="#000" />
                    </TouchableOpacity>


                    <ShimmerPlaceholder
                        visible={!isLoading}
                        style={{ width: desiredWidth, height: desiredWidth }}
                    >
                        <ViewShot
                            ref={viewShotRef}
                            style={{ width: desiredWidth, height: desiredWidth }}
                            options={{ format: 'png', quality: 0.9 }}
                        >
                            <ScrollView
                                ref={scrollRef}
                                horizontal
                                pagingEnabled
                                showsHorizontalScrollIndicator={false}
                                onMomentumScrollEnd={onSwipeEnd}
                                scrollEventThrottle={16}
                                contentOffset={{ x: currentIndex * desiredWidth, y: 0 }}
                            >
                                {imageList.map((img, index) => (
                                    <View key={index} style={{ width: desiredWidth, height: desiredWidth }}>
                                        <Image
                                            source={{ uri: img }}
                                            style={{ width: desiredWidth, height: desiredWidth }}
                                        />
                                    </View>
                                ))}
                            </ScrollView>

                            {/* WATERMARK */}
                            <Image
                                source={headlogo}
                                style={{
                                    position: 'absolute',
                                    top: -10,
                                    right: 10,
                                    height: 80,
                                    width: 100,
                                    opacity: 0.5,
                                    resizeMode: 'contain',
                                }}
                            />
                        </ViewShot>

                        {/* ARROWS */}
                        {showButtons && (
                            <>
                                <TouchableOpacity
                                    onPress={showPreviousImage}
                                    style={{ position: 'absolute', left: 10, top: '45%' }}
                                >
                                    <Image source={previous} style={{ height: 40, width: 40 }} />
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={showNextImage}
                                    style={{ position: 'absolute', right: 10, top: '45%' }}
                                >
                                    <Image source={next} style={{ height: 40, width: 40 }} />
                                </TouchableOpacity>
                            </>
                        )}
                    </ShimmerPlaceholder>

                    {/* DOWNLOAD */}
                    <TouchableOpacity
                        onPress={() => captureAndSave(imgToShow)}
                        style={{
                            position: 'absolute',
                            bottom: 40,
                            right: 30,
                            backgroundColor: 'white',
                            padding: 10,
                            borderRadius: 30,
                        }}
                    >
                        <Image source={downloadicon} style={{ height: 20, width: 20 }} />
                    </TouchableOpacity>

                </View>
            </Modal>


            <Modal
                animationType="fade"
                transparent
                visible={filterModalVisible}
                onRequestClose={() => setFilterModalVisible(false)}
            >
                <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => setFilterModalVisible(false)}
                    style={{
                        flex: 1,
                        backgroundColor: 'rgba(0,0,0,0.55)',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <View
                        style={{
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                            width: '80%',
                            paddingVertical: 5,
                        }}>
                        <TouchableOpacity
                            onPress={() => {
                                setFilterModalVisible(false);
                                clearFilter();
                            }}
                            style={{
                                marginRight: 10,
                                backgroundColor: 'white',
                                borderRadius: 50,
                            }}>
                            <Entypo name="cross" size={25} color="black" />
                        </TouchableOpacity>
                    </View>
                    <View
                        onStartShouldSetResponder={() => true}
                        style={{
                            width: '80%',
                            backgroundColor: '#fff',
                            borderRadius: 16,
                            paddingVertical: 15,
                            elevation: 8,
                        }}
                    >

                        {/* HEADER */}
                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                paddingHorizontal: 20,
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 18,
                                    fontFamily: 'Inter-SemiBold',
                                    color: '#111',
                                }}
                            >
                                Sort Images
                            </Text>


                        </View>

                        {/* DIVIDER */}
                        <View
                            style={{
                                height: 1,
                                backgroundColor: '#e0e0e0',
                                marginVertical: 12,
                                marginHorizontal: 15,
                            }}
                        />

                        {/* OPTION: NEW TO OLD */}
                        <TouchableOpacity
                            onPress={() => handleFilter('newtoold')}
                            style={{
                                marginHorizontal: 15,
                                marginBottom: 10,
                                paddingVertical: 12,
                                paddingHorizontal: 15,
                                borderRadius: 12,
                                backgroundColor:
                                    selectedFilter === 'newtoold' ? '#e6f4ff' : '#f7f7f7',
                                borderWidth: 1,
                                borderColor:
                                    selectedFilter === 'newtoold' ? '#3b82f6' : '#ddd',
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 16,
                                    fontFamily: 'Inter-Medium',
                                    color: '#000',
                                }}
                            >
                                New to Old
                            </Text>
                        </TouchableOpacity>

                        {/* OPTION: OLD TO NEW */}
                        <TouchableOpacity
                            onPress={() => handleFilter('oldtonew')}
                            style={{
                                marginHorizontal: 15,
                                paddingVertical: 12,
                                paddingHorizontal: 15,
                                borderRadius: 12,
                                backgroundColor:
                                    selectedFilter === 'oldtonew' ? '#e6f4ff' : '#f7f7f7',
                                borderWidth: 1,
                                borderColor:
                                    selectedFilter === 'oldtonew' ? '#3b82f6' : '#ddd',
                            }}
                        >
                            <Text
                                style={{
                                    fontSize: 16,
                                    fontFamily: 'Inter-Medium',
                                    color: '#000',
                                }}
                            >
                                Old to New
                            </Text>
                        </TouchableOpacity>

                    </View>
                </TouchableOpacity>
            </Modal>

            <View style={{ justifyContent: 'flex-end' }}>
                <CustomBottomTabNavigator />
            </View>
        </View>
    )
}

export default ImageListing