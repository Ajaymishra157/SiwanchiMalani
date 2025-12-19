import { View, Text, TouchableOpacity, Modal, Image, Dimensions, Alert, ScrollView, PermissionsAndroid, Platform, NativeModules } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native';
import ShimmerComponent from './ShimmerComponent';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator';
import RNFS from 'react-native-fs';
import ViewShot from 'react-native-view-shot';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';
const { MediaScannerModule } = NativeModules;

const ImageListing = () => {
    const navigation = useNavigation()
    const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient);
    const deviceWidth = Dimensions.get('window').width;
    const wid90 = (deviceWidth * 90) / 100;
    const desiredWidth = wid90;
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


    const modelOpener = async (imagesToShow) => {
        setImageToShow(imagesToShow);
        setCurrentImageIndex(data.findIndex(item => item.Image === imagesToShow));
        setimgModal(true)
    }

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
        const nextIndex = (currentImageIndex + 1) % totalimage;
        setImageToShow(data[nextIndex].Image);
        setCurrentImageIndex(nextIndex);
    };

    const showPreviousImage = () => {
        const previousIndex = (currentImageIndex - 1 + totalimage) % totalimage;
        setImageToShow(data[previousIndex].Image);
        setCurrentImageIndex(previousIndex);
    };

    const requestExternalStoragePermission = async () => {
        if (Platform.OS === 'android' && Platform.Version < 33) {
            try {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                    {
                        title: 'Storage Permission',
                        message: 'App needs access to your storage to download files.',
                        buttonNeutral: 'Ask Me Later',
                        buttonNegative: 'Cancel',
                        buttonPositive: 'OK',
                    }
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (err) {
                console.warn(err);
                return false;
            }
        } else {
            // Permissions are handled automatically on Android 13 and later
            return true;
        }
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
        try {
            const uri = await viewShotRef.current.capture();
            console.log('Captured image URI:', uri);

            const fileName = 'image_with_logo.png';
            const filePath = `${RNFS.PicturesDirectoryPath}/${fileName}`;
            console.log('File path:', filePath);

            await RNFS.moveFile(uri, filePath);

            // Notify media scanner to make the image appear in the gallery
            if (Platform.OS === 'android') {
                MediaScannerModule.scanFile(filePath, 'image/png'); // Add MIME type
            }

            Alert.alert('Success', 'Image saved successfully!');
        } catch (error) {
            Alert.alert('Error', 'Failed to save image');
            console.error('Capture error:', error);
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

            {data && data != "nodata" ?

                <ScrollView contentContainerStyle={{ flexDirection: "row", flexWrap: "wrap" }}>
                    {
                        data && data != "nodata" ? data.map((item, index) => (
                            <TouchableOpacity key={index} onPress={() => { modelOpener(item.Image); resetButtonsTimer() }} style={{ width: "25%", padding: 5, alignSelf: "center" }}><ShimmerComponent img={item.Image} /></TouchableOpacity>
                        )) : <></>
                    }
                </ScrollView> : <></>
            }

            {data && data == "nodata" ?
                <View style={{ alignItems: "center", justifyContent: "center" }}>
                    <Image source={nodata} style={{ width: "90%", height: 500, }} />
                </View>

                : <></>}

            <Modal
                animationType="slide"
                transparent={true}
                visible={imgModal}
                onRequestClose={() => { setimgModal(false); resetButtonsTimer(); }}>
                <TouchableOpacity style={{ backgroundColor: "rgba(0,0,0,0.8)", flex: 1, justifyContent: "center", alignItems: "center", }} onPress={resetButtonsTimer} activeOpacity={1}>
                    <TouchableOpacity activeOpacity={1} onPress={resetButtonsTimer}>

                        {showButtons && (
                            <TouchableOpacity onPress={() => setimgModal(false)} style={{ position: 'absolute', top: -50, right: 10, zIndex: 5, borderRadius: 50, borderColor: "white", borderWidth: 1, paddingHorizontal: 9, backgroundColor: "white", }}>
                                <Text style={{ color: 'black', fontSize: 25, fontFamily: 'Inter-Bold' }}>{'X'}</Text>
                            </TouchableOpacity>
                        )}

                        <ShimmerPlaceholder autoRun={true} visible={!isLoading} style={{ height: desiredWidth, width: desiredWidth }} shimmerColors={['#3baedb', '#60db3b', '#3baedb']}>
                            {/* <Pinchable> */}
                            <ViewShot ref={viewShotRef} style={{ width: '100%', height: '80%', justifyContent: 'center', alignItems: 'center' }} options={{ format: 'png', quality: 0.9 }}>
                                <Image source={{ uri: imgToShow }} style={{ height: desiredWidth, width: desiredWidth, borderColor: 'black', borderWidth: 1, }} />
                                {/* </Pinchable> */}
                                <Image source={headlogo} style={{ position: 'absolute', height: 80, width: 100, resizeMode: 'contain', right: 10, top: -10, opacity: 0.5 }} />
                            </ViewShot>
                            {showButtons && (
                                <>
                                    <TouchableOpacity onPress={() => { showPreviousImage(); resetButtonsTimer(); }} style={{ position: 'absolute', top: '45%', left: 20, padding: 0, zIndex: 5, }}>
                                        <Image source={previous} style={{ height: 40, width: 40 }} />
                                    </TouchableOpacity>

                                    <TouchableOpacity onPress={() => { showNextImage(); resetButtonsTimer() }} style={{ position: 'absolute', top: '45%', right: 20, padding: 0, zIndex: 5, }}>
                                        <Image source={next} style={{ height: 40, width: 40 }} />
                                    </TouchableOpacity>

                                </>
                            )}
                        </ShimmerPlaceholder>
                        <TouchableOpacity onPress={() => captureAndSave(imgToShow)} style={{ position: 'absolute', bottom: 10, right: 20, padding: 10, backgroundColor: 'white', borderRadius: 50 }}>
                            <Image source={downloadicon} style={{ height: 20, width: 20, tintColor: '#000' }} />
                        </TouchableOpacity>
                    </TouchableOpacity>
                </TouchableOpacity>
            </Modal>

            <Modal
                animationType="slide"
                transparent={true}
                visible={filterModalVisible}
                onRequestClose={() => { setFilterModalVisible(false); }}>
                <TouchableOpacity style={{ backgroundColor: "rgba(0,0,0,0.5)", flex: 1, justifyContent: "center", alignItems: "center" }} onPress={() => setFilterModalVisible(false)} activeOpacity={1}>
                    <View style={{ backgroundColor: "white", borderRadius: 10, width: "70%", paddingBottom: 10 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, paddingTop: 10 }}>
                            <Text style={{ fontSize: 18, marginBottom: 10, fontFamily: 'Inter-SemiBold', color: '#000' }}>Sort Images</Text>
                            <TouchableOpacity onPress={() => { setFilterModalVisible(false); clearFilter() }}>
                                <Text style={{ fontSize: 18, marginBottom: 10, fontFamily: 'Inter-SemiBold', color: '#000' }}>X</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={{ borderBottomWidth: 1, borderBottomColor: "gray", height: 1, width: "95%", alignSelf: "center", marginVertical: 10 }}></View>
                        <TouchableOpacity style={{ paddingHorizontal: 20, paddingBottom: 10, backgroundColor: selectedFilter === 'newtoold' ? '#cfecf7' : 'white' }} onPress={() => handleFilter('newtoold')}>
                            <Text style={{ fontSize: 16, fontFamily: 'Inter-Regular', color: '#000' }}>New to Old</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={{ paddingHorizontal: 20, paddingVertical: 10, backgroundColor: selectedFilter === 'oldtonew' ? '#cfecf7' : 'white' }} onPress={() => handleFilter('oldtonew')}>
                            <Text style={{ fontSize: 16, fontFamily: 'Inter-Regular', color: '#000' }}>Old to New</Text>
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