import { View, Text, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native'
import React, { useState, useEffect } from 'react'
import Header from '../../Common/Header'
import DateTimePicker from '@react-native-community/datetimepicker';
import DocumentPicker from 'react-native-document-picker';
import { format } from 'date-fns';
import RNFS from 'react-native-fs';
import { useRoute } from '@react-navigation/native';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';

const Update_news = ({ navigation }) => {
    const calender = require("../../../assets/calendar.png");
    const downimg = require("../../../assets/downarrow.png");
    const route = useRoute();
    const { newsItem, userId } = route.params;
    const { id, news_title, news_tag, news_image, news_description, news_date, news_place, news_time, news_category_id } = newsItem;
    const [newstitle, setNewstitle] = useState(news_title);
    const [newscategory, setNewscategory] = useState(news_category_id);
    const [dropdownVisible, setDropdownVisible] = useState(false);
    const [newsimage, setNewsImage] = useState(news_image ? { uri: news_image } : null);
    const [newsdesc, setNewsdesc] = useState(news_description);
    const [newsdate, setNewsdate] = useState(news_date ? new Date(news_date) : new Date());
    const [open, setOpen] = useState(false);
    const [newstime, setNewstime] = useState(news_time ? new Date(`1970-01-01T${news_time}`) : null);
    const [openTime, setOpenTime] = useState(false);
    const [newsplace, setNewsplace] = useState(news_place);
    const [newstag, setNewstag] = useState(news_tag);
    const [categories, setCategories] = useState([]);

    const [newstitleError, setNewstitleError] = useState(false);
    const [newscategoryError, setNewscategoryError] = useState(false);
    const [newsimageError, setNewsImageError] = useState(false);
    const [newsdescError, setNewsdescError] = useState(false);
    const [newsdateError, setNewsdateError] = useState(false);
    const [newstimeError, setNewstimeError] = useState(false);
    const [newsplaceError, setNewsplaceError] = useState(false);
    const [newstagError, setNewstagError] = useState(false);

    const validator = () => {
        if (!(newstitle && newscategory && newsdesc && newsdate && newstime && newsplace && newstag && newsimage)) {

            if (!newstitle) {
                setNewstitleError(true)
            }
            else {
                setNewstitleError(false)
            }

            if (!newscategory) {
                setNewscategoryError(true)
            }
            else {
                setNewscategoryError(false)
            }

            if (!newsdesc) {
                setNewsdescError(true)
            }
            else {
                setNewsdescError(false)
            }

            if (!newsdate) {
                setNewsdateError(true)
            }
            else {
                setNewsdateError(false)
            }

            if (!newstime) {
                setNewstimeError(true)
            }
            else {
                setNewstimeError(false)
            }

            if (!newstag) {
                setNewstagError(true)
            }
            else {
                setNewstagError(false)
            }

            if (!newsplace) {
                setNewsplaceError(true)
            }
            else {
                setNewsplaceError(false)
            }

            if (newsimage === null && !news_image) {
                setNewsImageError(true)
            }
            else {
                setNewsImageError(false)
            }
        }
        else {
            setNewstitleError(false)
            setNewscategoryError(false)
            setNewsdescError(false)
            setNewsdateError(false)
            setNewstimeError(false)
            setNewsplaceError(false)
            setNewstagError(false)
            setNewsImageError(false)
            updateNews();
        }
    }

    const handleDateChange = (setter, setModal) => (event, date) => {
        setModal(false);
        if (date) {
            setter(date);
        }
    };
    const handleTimeChange = (setter, setModal) => (event, time) => {
        setModal(false);
        if (time) {
            setter(time);
        }
    };
    const handlenewscategorySelect = (category) => {
        setNewscategory(category.id);
        setDropdownVisible(false);
    };

    const updateNews = async () => {
        if (newstitle && newscategory && newsdesc && newsdate && newstime && newsplace && newstag) {


            const payload = {
                news_id: id,
                member_id: userId,
                news_category_id: newscategory,
                news_title: newstitle,
                news_description: newsdesc,
                news_date: newsdate,
                news_time: newstime,
                news_place: newsplace,
                news_tag: newstag,
                image: newsimage && newsimage.base64 ? `data:${newsimage.mime};base64,${newsimage.base64}` : null,
            };

            try {
                const response = await fetch(API_ENDPOINTS.UPDATE_NEWS, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(payload),
                });

                const result = await response.json();

                if (result.code === 200) {
                    navigation.goBack(); // Navigate back to the previous screen
                } else {
                    alert(result.message || 'Failed to update news. Please try again.');
                }
            } catch (error) {
                console.error('Error updating news:', error);
            }
        }
    };


    const chooseDocument = async () => {
        try {
            const res = await DocumentPicker.pick({
                type: ['image/*'],
            });
            const base64Image = await RNFS.readFile(res[0].uri, 'base64');
            setNewsImage({
                ...res[0],
                base64: base64Image,
                mime: res[0].type,  // Ensure mime type is included
                extension: res[0].name.split('.').pop()  // Extract file extension
            });
        } catch (err) {
            if (DocumentPicker.isCancel(err)) {
                console.log('Canceled from document picker');
            } else {
                console.error('Unknown Error: ', err);
            }
        }
    };

    const formatTime = (time) => {
        if (!time) return 'Please choose time';
        const localTime = new Date(time);

        return format(localTime, 'hh:mm a');
    };

    const formatDate = (date) => {
        if (!date) return 'Please choose date';
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };

    const fetchCategories = async () => {
        const response = await fetch(API_ENDPOINTS.NEWS_CATEGORY, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(),
        });
        const result = await response.json();
        if (result.code == 200) {
            setCategories(result.payload);
        }
    };
    useEffect(() => {
        fetchCategories();
    }, [userId]);

    return (
        <View style={{ flex: 1 }}>
            <Header />
            <ScrollView keyboardShouldPersistTaps='handled'>
                <View style={{ marginTop: 10, backgroundColor: "white", paddingHorizontal: 10, gap: 15, marginHorizontal: 5, borderRadius: 10, paddingVertical: 15 }}>
                    <View>
                        <View><Text style={{ fontSize: 18, color: "#4D3951", fontFamily: 'Inter-Bold' }}>Update News details</Text></View>
                        <View><Text style={{ fontSize: 13, color: "red", fontFamily: 'Inter-Medium' }}>*Marked fields are mandatory</Text></View>
                    </View>

                    <View style={{ gap: 5 }}>
                        <View style={{ flexDirection: "row" }}>
                            <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: 'Inter-Bold' }}>News Title</Text>
                            <Text style={{ fontSize: 16, color: "red", fontFamily: 'Inter-Bold' }}>*</Text>
                        </View>
                        <View>
                            <TextInput value={newstitle} onChangeText={(nt) => setNewstitle(nt)} placeholder='Enter News Title' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, fontFamily: 'Inter-Regular' }} />
                            {newstitleError ? <Text style={{ fontFamily: "Inter-Regular", color: "red", fontSize: 10 }}>Please enter news title</Text> : <></>}
                        </View>
                    </View>

                    <View style={{ gap: 5 }}>
                        <View style={{ flexDirection: "row" }}>
                            <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: 'Inter-Bold' }}>News Category</Text>
                            <Text style={{ fontSize: 16, color: "red", fontFamily: 'Inter-Bold' }}>*</Text>
                        </View>
                        <TouchableOpacity style={{ gap: 10, borderRadius: 5, flexDirection: "row", justifyContent: "space-between", borderWidth: 1, borderColor: "#BDBDBD", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 8 }} onPress={() => setDropdownVisible(!dropdownVisible)} >
                            <Text style={{ color: "#4D3951", fontFamily: 'Inter-Regular', fontSize: 14 }}>
                                {newscategory
                                    ? categories.find(cat => cat.id == newscategory)?.news_category_name || 'Select News Category'
                                    : 'Select News Category'}
                            </Text>
                            <Image source={downimg} style={{ height: 15, width: 15, alignSelf: 'center' }} />
                        </TouchableOpacity>

                        {newscategoryError ? <Text style={{ fontFamily: "Inter-Regular", color: "red", fontSize: 10 }}>Please select news category</Text> : <></>}

                        {dropdownVisible && (
                            <ScrollView keyboardShouldPersistTaps='handled' style={{ borderWidth: 1, borderColor: '#BFBFBF', borderRadius: 10, marginBottom: 10, marginTop: 10 }}>
                                {categories.map((option, index) => (
                                    <TouchableOpacity key={index} style={{ paddingVertical: 8, paddingHorizontal: 16 }} onPress={() => handlenewscategorySelect(option)}>
                                        <Text style={{ color: "#4D3951", fontFamily: 'Inter-Regular' }}>{option.news_category_name}</Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        )}
                    </View>

                    <View style={{ gap: 5 }}>
                        <View style={{ flexDirection: "row" }}>
                            <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: 'Inter-Bold' }}>News Description</Text>
                            <Text style={{ fontSize: 16, color: "red", fontFamily: 'Inter-Bold' }}>*</Text>
                        </View>
                        <View>
                            <TextInput value={newsdesc} multiline={true} onChangeText={(nd) => setNewsdesc(nd)} placeholder='Enter News Description' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, fontFamily: 'Inter-Regular' }} />
                            {newsdescError ? <Text style={{ fontFamily: "Inter-Regular", color: "red", fontSize: 10 }}>Please enter news description</Text> : <></>}
                        </View>
                    </View>

                    <View style={{ gap: 5 }}>
                        <View style={{ flexDirection: "row" }}>
                            <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: 'Inter-Bold' }}>News Date</Text>
                            <Text style={{ fontSize: 16, color: "red", fontFamily: 'Inter-Bold' }}>*</Text>
                        </View>
                        <TouchableOpacity style={{ gap: 10, borderRadius: 5, flexDirection: "row", justifyContent: "space-between", borderWidth: 1, borderColor: "#BDBDBD", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 8 }} onPress={() => setOpen(true)}>
                            <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginLeft: 5 }}>
                                <Image source={calender} style={{ height: 15, width: 15 }} />
                                <Text style={{ color: "black", fontSize: 14, fontFamily: "Inter-Regular" }}>
                                    {(newsdate) ?
                                        (<Text style={{ fontFamily: "Inter-Regular", fontSize: 14 }}>News Date: {formatDate(newsdate)}</Text>)
                                        :
                                        (<Text style={{ fontFamily: "Inter-Regular" }}>Please choose marriage date</Text>)
                                    }
                                </Text>
                            </View>
                            <Image source={downimg} style={{ height: 15, width: 15 }} />
                        </TouchableOpacity>
                        {newsdateError ? <Text style={{ fontFamily: "Inter-Regular", color: "red", fontSize: 10 }}>Please enter news date</Text> : <></>}
                        {open && (
                            <DateTimePicker
                                mode="date"
                                value={newsdate || new Date()}
                                onChange={handleDateChange(setNewsdate, setOpen)}
                                display="default"
                            />
                        )}
                    </View>

                    <View style={{ gap: 5 }}>
                        <View style={{ flexDirection: "row" }}>
                            <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: 'Inter-Bold' }}>News Time</Text>
                            <Text style={{ fontSize: 16, color: "red", fontFamily: 'Inter-Bold' }}>*</Text>
                        </View>
                        <TouchableOpacity style={{ gap: 10, borderRadius: 5, flexDirection: "row", justifyContent: "space-between", borderWidth: 1, borderColor: "#BDBDBD", padding: 5, alignItems: "center", paddingRight: 20, paddingVertical: 8 }} onPress={() => setOpenTime(true)}>
                            <View style={{ flexDirection: "row", alignItems: "center", gap: 10, marginLeft: 5 }}>
                                <Image source={calender} style={{ height: 15, width: 15 }} />
                                <Text style={{ color: "black", fontSize: 14, fontFamily: "Inter-Regular" }}>
                                    {newstime ?
                                        (<Text style={{ fontFamily: "Inter-Regular", fontSize: 14 }}>News Time: {formatTime(newstime)}</Text>)
                                        :
                                        (<Text style={{ fontFamily: "Inter-Regular" }}>Please choose news time</Text>)
                                    }
                                </Text>
                            </View>
                            <Image source={downimg} style={{ height: 15, width: 15 }} />
                        </TouchableOpacity>
                        {newstimeError ? <Text style={{ fontFamily: "Inter-Regular", color: "red", fontSize: 10 }}>Please enter news time</Text> : <></>}
                        {openTime && (
                            <DateTimePicker
                                mode="time"
                                value={newstime || new Date()}
                                onChange={handleTimeChange(setNewstime, setOpenTime)}
                                display="default"
                            />
                        )}
                    </View>

                    <View style={{ gap: 5 }}>
                        <View style={{ flexDirection: "row" }}>
                            <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: 'Inter-Bold' }}>News Place</Text>
                            <Text style={{ fontSize: 16, color: "red", fontFamily: 'Inter-Bold' }}>*</Text>
                        </View>
                        <View>
                            <TextInput value={newsplace} onChangeText={(np) => setNewsplace(np)} placeholder='Select News Place' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, fontFamily: 'Inter-Regular' }} />
                            {newsplaceError ? <Text style={{ fontFamily: "Inter-Regular", color: "red", fontSize: 10 }}>Please enter news place</Text> : <></>}
                        </View>
                    </View>

                    <View style={{ gap: 5 }}>
                        <View style={{ flexDirection: "row" }}>
                            <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: 'Inter-Bold' }}>News Tag</Text>
                            <Text style={{ fontSize: 16, color: "red", fontFamily: 'Inter-Bold' }}>*</Text>
                        </View>
                        <View>
                            <TextInput value={newstag} onChangeText={(nt) => setNewstag(nt)} placeholder='Select News tag' placeholderTextColor={"#C0C0C0"} style={{ color: "#4D3951", borderColor: "#BDBDBD", borderWidth: 1, borderRadius: 5, padding: 5, fontFamily: 'Inter-Regular' }} />
                            {newstagError ? <Text style={{ fontFamily: "Inter-Regular", color: "red", fontSize: 10 }}>Please enter news tag</Text> : <></>}
                        </View>
                    </View>

                    <View style={{ gap: 5 }}>
                        <View style={{ flexDirection: "row" }}>
                            <Text style={{ fontSize: 16, color: "#4D3951", fontFamily: 'Inter-Bold' }}>News Image</Text>
                            <Text style={{ fontSize: 16, color: "red", fontFamily: 'Inter-Bold' }}>*</Text>
                        </View>
                        <TouchableOpacity onPress={chooseDocument} style={{ paddingVertical: 8, borderRadius: 5, borderWidth: 1, borderColor: "#BDBDBD", padding: 5, justifyContent: "center" }}>
                            {newsimage ? (
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Image source={{ uri: newsimage?.uri }} style={{ width: 50, height: 50 }} />
                                    <Text style={{ color: "#4D3951", fontFamily: 'Inter-Regular' }}>{newsimage.name || ' No name'}</Text>
                                </View>
                            ) : (
                                <Text style={{ color: "#4D3951", fontFamily: 'Inter-Regular' }}>Select Document</Text>
                            )}
                        </TouchableOpacity>
                        {newsimageError ? <Text style={{ fontFamily: "Inter-Regular", color: "red", fontSize: 10 }}>Please enter news image</Text> : <></>}
                    </View>

                    <View style={{ alignItems: "center", marginBottom: 15 }}>
                        <TouchableOpacity onPress={validator} style={{ backgroundColor: "#1F8268", paddingHorizontal: 15, paddingVertical: 5, borderRadius: 5 }}><Text style={{ color: "white", fontSize: 18, fontWeight: "700" }}>Update News</Text></TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </View>
    )
}

export default Update_news