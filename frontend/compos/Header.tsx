import React from "react"
import {View,Text,StyleSheet, TouchableOpacity} from "react-native"
import {COLORS,FONTS} from "../consts/theme"
import { FontAwesome } from "@expo/vector-icons"
import { useNavigation } from "@react-navigation/native"
import { RootStackParamList } from "../App"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"

type HeaderNavProp = NativeStackNavigationProp<RootStackParamList, "Home">

export default function Header(){

   const navigation = useNavigation<HeaderNavProp>();

    const handleUser = () =>{
        navigation.navigate("User")
    }

    return(
    <View style={styles.container}>
        
        <View style={styles.headerIcon}>
            <TouchableOpacity onPress={handleUser}>
                <FontAwesome name="navicon" size={30}/>
            </TouchableOpacity>
        </View>
        
    </View>)
}

const styles = StyleSheet.create({
    container:{
        flexDirection: "row",
        backgroundColor: COLORS.primary,
        height: 120,       
        elevation: 4,
        borderBottomRightRadius:20,
        borderBottomLeftRadius:20,
    },
    headerIcon:{
        flex:1,
        alignItems:'flex-end',
        justifyContent:'center',
        marginRight:50,
        marginTop:40,
    }

})