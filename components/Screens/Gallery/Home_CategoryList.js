import { View, Text, TouchableOpacity, Image, ScrollView, FlatList, StyleSheet, Dimensions } from 'react-native';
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
  const navigation = useNavigation();
  const nodata = require("../../../assets/nojobfound.jpg");

  const fetchMemberList = async () => {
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
  };

  useEffect(() => {
    fetchMemberList();
  }, []);

  const moveToDetail = (category_name, id) => {
    navigation.navigate("ImageListing", { category_name, id });
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <TouchableOpacity activeOpacity={0.95} onPress={() => moveToDetail(item.gallery_category_name, item.id)}>
        <CategoryListComponent eventType={item.gallery_category_name} imagetoshow={item.Image} />
      </TouchableOpacity>
    </View>
  );

  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Image source={nodata} style={styles.emptyImage} />
    </View>
  );

  return (
    <View style={styles.container}>
      <HeaderwithBack />
      {data === "nodata" ? (
        renderEmptyComponent()
      ) : (
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          numColumns={3}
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
    backgroundColor: "white",
  },
  itemContainer: {
    width: (width / 3) - 10,
    margin: 5,
  },
  list: {
    paddingHorizontal: 10,
  },
  emptyContainer: {
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  emptyImage: {
    width: "90%",
    height: 500,
  },
});

export default Home_CategoryList;
