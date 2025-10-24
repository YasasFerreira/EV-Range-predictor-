import React,{useState,useRef} from "react"
import {View,StyleSheet,Text,TextInput,Alert,TouchableOpacity,ScrollView,SafeAreaView,Keyboard} from "react-native"
import NavBar from "../compos/NavBar"
import { Vehicle } from "../vehicle/vehicle_type"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { COLORS } from "../consts/theme"
import Header from "../compos/Header"
import { useNavigation } from "@react-navigation/native"

export default function DetailScreen(){

    const navigation  = useNavigation<any>()

    const [vehicle, setVehicle] = useState<Vehicle>({
        name: "",
        current: 0,
        total_voltage: 0,
        max_battery_temp: 0,
        min_battery_temp: 0,
        trip_time_length: 0,
  })

    const handleChange = (key: keyof Vehicle, value: string) => {
    setVehicle({ ...vehicle, [key]: key === "name" ? value : parseFloat(value) })
  };
    const saveVehicle = async () => {
        if (!vehicle.name) return Alert.alert("Error", "Enter vehicle name")

        const stored = await AsyncStorage.getItem("vehicles")
        const vehicles: Vehicle[] = stored ? JSON.parse(stored) : []
        vehicles.push(vehicle);
        await AsyncStorage.setItem("vehicles", JSON.stringify(vehicles))
        Alert.alert("Success", "Vehicle saved!")

        setVehicle({
            name: "",
            current: 0,
            total_voltage: 0,
            max_battery_temp: 0,
            min_battery_temp: 0,
            trip_time_length: 0,
        })

        navigation.reset({
        index: 0,
        routes: [{ name: "Home" }],
      });
    }

    const currentRef = useRef<TextInput>(null);
    const totalVoltageRef = useRef<TextInput>(null);
    const maxTempRef = useRef<TextInput>(null);
    const minTempRef = useRef<TextInput>(null);
    const tripTimeRef = useRef<TextInput>(null);

    return(
        <SafeAreaView style={styles.container}>
            <Header/>
            <ScrollView>
                <View style={styles.formContainer}>
                    <View style={styles.lineRow}/>
                    <View style={styles.lineRow}/>
                    <Text style={styles.inputHeader}>Vehicle Name</Text>
                    <TextInput 
                        placeholder="Vehicle Name" 
                        style={styles.inputData} 
                        returnKeyType="next"
                        value={vehicle.name}     
                        onSubmitEditing={() => currentRef.current?.focus()}
                        onChangeText={(text) => handleChange("name", text)}/>
                    <View style={styles.lineRow}/>
                    <View style={styles.row}>
                        <Text style={styles.halfBanner}>Current(A)</Text>
                        <Text style={styles.halfBanner}>Total Voltage(V)</Text>
                    </View>
                    <View style={styles.row}>
                    <TextInput 
                        placeholder="Current (A)" 
                        style={styles.halfInput} 
                        keyboardType="numeric"
                        returnKeyType="next"
                        value={vehicle.current.toString()}
                        ref={currentRef}
                        onSubmitEditing={() => totalVoltageRef.current?.focus()}
                        onChangeText={(text) => handleChange("current", text)}/>
                    <TextInput 
                        placeholder="Total Voltage (V)" 
                        style={styles.halfInput} 
                        keyboardType="numeric"
                        returnKeyType="next"
                        value={vehicle.total_voltage.toString()}
                        ref={totalVoltageRef}
                        onSubmitEditing={() => maxTempRef.current?.focus()}
                        onChangeText={(text) => handleChange("total_voltage", text)}/>
                    </View>
                    <View style={styles.lineRow}/>
                    <View style={styles.row}>
                        <Text style={styles.halfBanner}>Max Battery Temp(°C)</Text>
                        <Text style={styles.halfBanner}>Min Battery Temp(°C)</Text>
                    </View>
                    <View style={styles.row}>
                    <TextInput 
                        placeholder="Max Temp (°C)" 
                        style={styles.halfInput} 
                        keyboardType="numeric"
                        returnKeyType="next"
                        value={vehicle.max_battery_temp.toString()}
                        ref={maxTempRef}
                        onSubmitEditing={() => minTempRef.current?.focus()}
                        onChangeText={(text) => handleChange("max_battery_temp", text)}/>
                    <TextInput 
                        placeholder="Min Temp (°C)" 
                        style={styles.halfInput} 
                        keyboardType="numeric"
                        returnKeyType="next"
                        value={vehicle.min_battery_temp.toString()}
                        ref={minTempRef}
                        onSubmitEditing={() => tripTimeRef.current?.focus()}
                        onChangeText={(text) => handleChange("min_battery_temp", text)}/>
                    </View>
                    <View style={styles.lineRow}/>
                   
                    <View style={styles.lineRow}/>
                    <View style={styles.lineRow}/>
                    <TouchableOpacity style={styles.predictButton}
                        onPress={saveVehicle}
                    >
                        <Text style={styles.buttonText}>Save Vehicle</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
            <NavBar/>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
    } ,
        formContainer:{
        flex:1,
        alignItems:'center',
        justifyContent:'center',
        marginTop:100,
    },
    inputData:{
        height:50,
        backgroundColor:COLORS.card,
        width:'80%',
        borderRadius:14,
        fontSize:16,
        elevation: 5,
    },
    predictButton:{
        height:50,
        backgroundColor:COLORS.primary,
        justifyContent:'center',
        alignItems:'center',
        width:'60%',
        borderRadius:14,
        borderWidth:1,
        marginTop:30,
        elevation: 5,
        
    },
    buttonText:{
        fontWeight:'bold',
        fontSize:16,
    },
    inputHeader:{
        fontWeight: "bold",
        alignSelf:'flex-start',
        marginHorizontal: 40,
        marginBottom: 0,
        fontSize:16,
        },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "80%",
    },
    halfInput: {
        height: 50,
        backgroundColor: COLORS.card,
        width: "48%",
        marginVertical: 10,
        borderRadius: 14,
        fontSize: 16,
        paddingHorizontal: 10,
        elevation: 5,
    },
    halfBanner:{
        width: "48%",
        fontWeight: "bold",
        fontSize:16,
    },
    lineRow:{
        margin:10,
    }
})