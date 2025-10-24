import React, { useState, useEffect } from "react"
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ScrollView, SafeAreaView } from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useNavigation, useRoute } from "@react-navigation/native"
import { COLORS } from "../consts/theme"
import Header from "../compos/Header"

type Vehicle = {
  name: string;
  current: number;
  total_voltage: number;
  max_battery_temp: number;
  min_battery_temp: number;
}

export default function EditVehicleScreen() {
  const navigation = useNavigation<any>()
  const route = useRoute<any>()
  const { vehicle } = route.params 

 
  const [name, setName] = useState(vehicle.name)
  const [current, setCurrent] = useState(String(vehicle.current))
  const [totalVoltage, setTotalVoltage] = useState(String(vehicle.total_voltage))
  const [maxBatteryTemp, setMaxBatteryTemp] = useState(String(vehicle.max_battery_temp))
  const [minBatteryTemp, setMinBatteryTemp] = useState(String(vehicle.min_battery_temp))
  const [editable,setEditable] = useState(false)

  //save vehicles
  const handleSave = async () => {
  
      const stored = await AsyncStorage.getItem("vehicles")
      if (!stored) return

      let vehicles: Vehicle[] = JSON.parse(stored)
      
      vehicles = vehicles.map((v) =>
        v.name === vehicle.name
          ? {
              ...v,
              name,
              current: parseFloat(current),
              total_voltage: parseFloat(totalVoltage),
              max_battery_temp: parseFloat(maxBatteryTemp),
              min_battery_temp: parseFloat(minBatteryTemp),
            }
          : v
      )
      await AsyncStorage.setItem("vehicles", JSON.stringify(vehicles))

      Alert.alert("Vehicle updated successfully!")
      navigation.goBack()
   
  }

  return (
    <SafeAreaView style={styles.container}>

    <Header/>
      <View style={styles.formContainer}>
    <View style={styles.lineRow}/>
    <Text style={styles.inputHeader}>Vehicle Name</Text>
      <TextInput style={styles.inputData} 
      value={name} 
      onChangeText={setName} 
      editable={editable}
      placeholder="Vehicle Name" />
      <View style={styles.lineRow}/>
      <View style={styles.row}>
            <Text style={styles.halfBanner}>Current(A)</Text>
            <Text style={styles.halfBanner}>Total Voltage(V)</Text>
        </View>
        <View style={styles.row}>
            <TextInput
        style={styles.halfInput}
        value={current}
        onChangeText={setCurrent}
        keyboardType="numeric"
        placeholder="Current (A)"
        editable={editable}
      />
      <TextInput
        style={styles.halfInput}
        value={totalVoltage}
        onChangeText={setTotalVoltage}
        keyboardType="numeric"
        placeholder="Total Voltage (V)"
        editable={editable}
      />

    </View>
    <View style={styles.lineRow}/>
    <View style={styles.row}>
        <Text style={styles.halfBanner}>Max Battery Temp(°C)</Text>
        <Text style={styles.halfBanner}>Min Battery Temp(°C)</Text>
    </View>
    <View style={styles.row}>
        <TextInput
        style={styles.halfInput}
        value={maxBatteryTemp}
        onChangeText={setMaxBatteryTemp}
        keyboardType="numeric"
        placeholder="Max Battery Temp (°C)"
        editable={editable}
      />
      <TextInput
        style={styles.halfInput}
        value={minBatteryTemp}
        onChangeText={setMinBatteryTemp}
        keyboardType="numeric"
        placeholder="Min Battery Temp (°C)"
        editable={editable}
      />

    </View>
      

      <TouchableOpacity style={styles.saveButton} 
       onPress={async () => {
              if (editable) await handleSave();
              else setEditable(true);
            }}
            >
        <Text style={styles.saveButtonText}>{editable ? "Save " : "Edit "}</Text>
      </TouchableOpacity>
       </View>
    
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },
  
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  saveButton:{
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
  saveButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  inputData:{
        height:50,
        backgroundColor:COLORS.card,
        width:'80%',
        borderRadius:14,
        fontSize:16,
        elevation: 5,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "80%",
    },
    halfBanner:{
        width: "48%",
        fontWeight: "bold",
        fontSize:16,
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
    formContainer:{
        flex:1,
        alignItems:'center',
        justifyContent:'center',
        
    },
    inputHeader:{
        fontWeight: "bold",
        alignSelf:'flex-start',
        marginHorizontal: 40,
        marginBottom: 0,
        fontSize:16,
        },
        lineRow:{
        margin:10,
    }
    

})