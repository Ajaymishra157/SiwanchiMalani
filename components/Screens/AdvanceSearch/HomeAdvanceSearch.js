import { View, Text, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native'
import React, { useState } from 'react'
import HeaderwithBack from '../../Common/HeaderwithBack'
import Collapsible from 'react-native-collapsible'
import CustomBottomTabNavigator from '../../CustomBottomTabNavigator'

const HomeAdvanceSearch = () => {
    const [collapsedState, setCollapasedState] = useState(false);
    const upArrow = require("../../../assets/up.png");
    const downArrow = require("../../../assets/down.png");
    const rightArrow = require("../../../assets/right-arrow.png");
    const [searchIn, setSearchIn] = useState(null);
    const toggleCollapse = () => {
        setCollapasedState(!collapsedState);
    }
    return (
        <View style={{ flex:1 }}>
        <ScrollView>
            <HeaderwithBack />
            
            <View style={{ width: "95%", backgroundColor: "white", alignSelf: "center", marginTop: 10, borderRadius: 5, elevation: 5, shadowColor: "gray", padding: 5 }}>
                <Collapsible collapsed={collapsedState}>
                    <View style={{gap:10}}>
                        <View>
                            <Text style={{ color: "black", fontSize: 15, fontFamily:'Inter-Regular'}}>Surname / Name / Reg.No</Text>
                            <TextInput style={{ borderColor: "black", borderWidth: 1, padding: 5, borderRadius:5,fontFamily:'Inter-Regular'}} />
                        </View>
                        <View>
                        <Text style={{ color: "black", fontSize: 15,fontFamily:'Inter-Regular'}}>Office Landmark</Text>

                            <View style={{borderRadius:5,borderBlockColor: "black", borderWidth: 1,flexDirection:"row", justifyContent:"space-between", paddingVertical:10, paddingHorizontal:15, alignItems:"center"}}>
                           <Text style={{color:"gray", fontSize:15, fontFamily:'Inter-Regular'}}>Office Landmark</Text>
                            <Image source={downArrow} style={{height:10, width:10}} />
                            </View>
                        </View>

                        <View>
                        <Text style={{ color: "black", fontSize: 15,fontFamily:'Inter-Regular'}}>Residence Landmark</Text>

                            <View style={{borderRadius:5,borderColor: "black", borderWidth: 1,flexDirection:"row", justifyContent:"space-between", paddingVertical:10, paddingHorizontal:15, alignItems:"center"}}>
                           <Text style={{color:"gray", fontSize:15, fontFamily:'Inter-Regular'}}>Residence Landmark</Text>
                            <Image source={downArrow} style={{height:10, width:10}} />
                            </View>
                        </View>

                        <View style={{flexDirection:"row", justifyContent:"space-between"}}>
                        <View style={{width:"48%"}}>
                        <Text style={{ color: "black", fontSize: 15, fontFamily:'Inter-Regular'}}>Native City</Text>

                            <View style={{borderRadius:5,borderColor: "black", borderWidth: 1,flexDirection:"row", justifyContent:"space-between", paddingVertical:10, paddingHorizontal:15, alignItems:"center"}}>
                           <Text style={{color:"gray", fontSize:15, fontFamily:'Inter-Regular'}}>Native City</Text>
                            <Image source={downArrow} style={{height:10, width:10}} />
                            </View>
                        </View>

                        <View style={{width:"48%"}}>
                        <Text style={{ color: "black", fontSize: 15, fontFamily:'Inter-Regular'}}>Blood Group</Text>

                            <View style={{borderRadius:5,borderColor: "black", borderWidth: 1,flexDirection:"row", justifyContent:"space-between", paddingVertical:10, paddingHorizontal:15, alignItems:"center"}}>
                           <Text style={{color:"gray", fontSize:15, fontFamily:'Inter-Regular'}}>Blood Group</Text>
                            <Image source={downArrow} style={{height:10, width:10}} />
                            </View>
                        </View>
                        </View>


                        <View style={{flexDirection:"row", justifyContent:"space-between"}}>
                        <View style={{width:"48%"}}>
                        <Text style={{ color: "black", fontSize: 15, fontFamily:'Inter-Regular' }}>Gender</Text>

                            <View style={{borderRadius:5,borderColor: "black", borderWidth: 1,flexDirection:"row", justifyContent:"space-between", paddingVertical:10, paddingHorizontal:15, alignItems:"center"}}>
                           <Text style={{color:"gray", fontSize:15, fontFamily:'Inter-Regular'}}>Gender</Text>
                            <Image source={downArrow} style={{height:10, width:10}} />
                            </View>
                        </View>

                        <View style={{width:"48%"}}>
                        <Text style={{ color: "black", fontSize: 15, fontFamily:'Inter-Regular'}}>Marital Status</Text>

                            <View style={{borderRadius:5,borderColor: "black", borderWidth: 1,flexDirection:"row", justifyContent:"space-between", paddingVertical:10, paddingHorizontal:15, alignItems:"center"}}>
                           <Text style={{color:"gray", fontSize:15, fontFamily:'Inter-Regular'}}>Marital Status</Text>
                            <Image source={downArrow} style={{height:10, width:10}} />
                            </View>
                        </View>
                        </View>

                        
                        <View style={{gap:5}}>
                        <Text style={{color:"black", fontSize:15, fontFamily:'Inter-Regular'}}>Age Between (Years)</Text>
                        <View style={{flexDirection:"row", justifyContent:"space-between"}}>
                        <View style={{width:"48%"}}>
                            <View style={{borderRadius:5,borderColor: "black", borderWidth: 1,flexDirection:"row", justifyContent:"space-between", paddingVertical:10, paddingHorizontal:15, alignItems:"center"}}>
                           <Text style={{color:"gray", fontSize:15, fontFamily:'Inter-Regular'}}>1</Text>
                            <Image source={downArrow} style={{height:10, width:10}} />
                            </View>
                        </View>

                        <View style={{width:"48%"}}>
                            <View style={{borderRadius:5,borderColor: "black", borderWidth: 1,flexDirection:"row", justifyContent:"space-between", paddingVertical:10, paddingHorizontal:15, alignItems:"center"}}>
                           <Text style={{color:"gray", fontSize:15, fontFamily:'Inter-Regular'}}>120</Text>
                            <Image source={downArrow} style={{height:10, width:10}} />
                            </View>
                        </View>
                        </View>
                        </View>


                        <View style={{marginLeft:5,}}>
                        <Text style={{color:"black", fontSize:15, marginBottom:5,fontFamily:'Inter-Regular'}}>Search in</Text>
                        <View style={{flexDirection:"row",gap:10, borderColor:"black", borderWidth:1, paddingVertical:10, borderRadius:5, paddingHorizontal:5}}>

                            <TouchableOpacity onPress={()=>setSearchIn("Main Members")} style={{flexDirection:'row', alignItems:"center", gap:5}}>
                                <View style={{height:15, width:15, borderRadius:8, borderWidth:1, borderColor:"#1171BA", alignItems:"center", justifyContent:"center"}}>
                                    {
                                        searchIn =="Main Members"?<View style={{height:10, width:10, backgroundColor:"#1171BA", borderRadius:5}}></View>:<></>
                                    }
                                    
                                </View>
                                <Text style={{color:"black", fontSize:15,fontFamily:'Inter-Regular'}}>Main Members</Text>

                            </TouchableOpacity>

                            <TouchableOpacity onPress={()=>setSearchIn("Family Members")} style={{flexDirection:'row', alignItems:"center", gap:5}}>
                                <View style={{height:15, width:15, borderRadius:8, borderWidth:1, borderColor:"#1171BA", alignItems:"center", justifyContent:"center"}}>
                                    {
                                        searchIn=="Family Members"?<View style={{height:10, width:10, backgroundColor:"#1171BA", borderRadius:5}}></View>:<></>
                                    }
                                    
                                </View>
                                <Text style={{color:"black", fontSize:15, fontFamily:'Inter-Regular'}}>Family Members</Text>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={()=>setSearchIn("All")} style={{flexDirection:'row', alignItems:"center", gap:5}}>
                                <View style={{height:15, width:15, borderRadius:8, borderWidth:1, borderColor:"#1171BA", alignItems:"center", justifyContent:"center"}}>
                                    {
                                        searchIn=="All"?<View style={{height:10, width:10, backgroundColor:"#1171BA", borderRadius:5}}></View>:<></>
                                    }
                                    
                                </View>
                                <Text style={{color:"black", fontSize:15, fontFamily:'Inter-Regular'}}>All</Text>

                            </TouchableOpacity>
                       
                     
                        </View>
                        </View>

                        <View style={{marginTop:10}}>
                            <TouchableOpacity style={{backgroundColor:"#1171BA", borderRadius:5, paddingVertical:5, alignItems:"center"}}> 
                                <Text style={{color:"white", fontSize:18, fontWeight:"600",fontFamily:'Inter-Bold'}}>Search</Text>
                            </TouchableOpacity>

                        </View>

                    </View>

                </Collapsible>
                <TouchableOpacity onPress={toggleCollapse} style={{ alignItems: "center", marginTop: 10 }}>
                    {
                        collapsedState ? <Image source={downArrow} style={{ height: 20, width: 30 }} /> : <Image source={upArrow} style={{ height: 20, width: 30 }} />
                    }
                </TouchableOpacity>

            </View>

        </ScrollView>
        <View>
            <CustomBottomTabNavigator/>
        </View>
        </View>
    )
}

export default HomeAdvanceSearch