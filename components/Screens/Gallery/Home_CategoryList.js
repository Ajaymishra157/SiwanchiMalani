import { View, Text, TouchableOpacity, Image, ScrollView, FlatList, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import CategoryListComponent from './CategoryListComponent';
import { useNavigation } from '@react-navigation/native';
import HeaderwithBack from '../../Common/HeaderwithBack';
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator';
import { API_ENDPOINTS } from '../../Constant/ApiConstant';

const { width } = Dimensions.get('window');

const Home_CategoryList = () => {
  const rightArrow = require("../../../assets/right-arrow.png");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);


  const navigation = useNavigation();
  const nodata = require("../../../assets/nojobfound.jpg");

  const fetchMemberList = async () => {
    setLoading(true);
    const response = await fetch(API_ENDPOINTS.GALLERY_CATEGORY_LIST, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });
    const result = await response.json();
    if (result.code == "200") {
      setData(result.payload);
    } else {
      setData("nodata");
    }
    setLoading(false)
  };

  useEffect(() => {
    fetchMemberList();
  }, []);

  const moveToDetail = (category_name, id) => {
    navigation.navigate("ImageListing", { category_name, id });
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => moveToDetail(item.gallery_category_name, item.id)}
      >
        <CategoryListComponent
          eventType={item.gallery_category_name}
          imagetoshow={item.categoryimg}
        />
      </TouchableOpacity>
    </View>
  );


  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Image source={nodata} style={styles.emptyImage} />
    </View>
  );

  const renderLoader = () => (
    <View style={{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    }}>
      <ActivityIndicator size="large" color="#000" />
      <Text style={{ marginTop: 10 }}>Loading categories...</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <HeaderwithBack />
      {loading ? (
        renderLoader()
      ) : data === "nodata" ? (
        renderEmptyComponent()
      ) : (
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
        />
      )}
      <View>
        <CustomBottomTabNavigator />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  itemContainer: {
    width: (width / 2) - 20,   // ⭐ 2 items per row
    margin: 10,
  },
  list: {
    paddingBottom: 80, // bottom tab ke liye space
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyImage: {
    width: "90%",
    height: 400,
    resizeMode: "contain",
  },
});


export default Home_CategoryList;
