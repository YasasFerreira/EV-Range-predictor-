import React,{useState,useEffect} from "react"
import {View,StyleSheet,Text,TextInput,Alert, TouchableOpacity,ScrollView, SafeAreaView} from "react-native"
import { COLORS } from "../consts/theme"
import NavBar from "../compos/NavBar"
import Header from "../compos/Header"
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Picker } from "@react-native-picker/picker";
import {Vehicle} from "../vehicle/vehicle_type"

type FormData = {
  speed: string;
  current: string;
  total_voltage: string;
  max_battery_temp: string;
  min_battery_temp: string;
  trip_time_length: string;
};

function HomeScreen(){
    const [vehicles, setVehicles] = useState<Vehicle[]>([])
    const [selectedVehicleName, setSelectedVehicleName] = useState<string>("")

    const [form, setForm] = useState({
        speed: "",
        current: "",
        total_voltage: "",
        max_battery_temp: "",
        min_battery_temp: "",
        trip_time_length: "",
    })

    const loadVehicles = async () => {
        const stored = await AsyncStorage.getItem("vehicles")
        if (stored) setVehicles(JSON.parse(stored))
    }
    useEffect(() => {
        loadVehicles();
    }, [])

      useEffect(() => {
    const vehicle = vehicles.find((v) => v.name === selectedVehicleName);
    if (vehicle) {
      setForm({
        speed: "", 
        current: vehicle.current.toString(),
        total_voltage: vehicle.total_voltage.toString(),
        max_battery_temp: vehicle.max_battery_temp.toString(),
        min_battery_temp: vehicle.min_battery_temp.toString(),
        trip_time_length: vehicle.trip_time_length.toString(),
      });
    }
  }, [selectedVehicleName]);
    const handleChange = (key: keyof FormData, value: string) => {
    setForm({ ...form, [key]: value });
  }

    const handlePrediction = async () => {

    

  
    const response = await fetch("http://10.49.125.245:8000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        speed: parseFloat(form.speed),
        current: parseFloat(form.current),
        total_voltage: parseFloat(form.total_voltage),
        max_battery_temp: parseFloat(form.max_battery_temp),
        min_battery_temp: parseFloat(form.min_battery_temp),
        trip_time_length: parseFloat(form.trip_time_length),
      }),
    });

    const data = await response.json();

    if (response.ok) {
      Alert.alert("Result", `Predicted Range: ${data.predicted_range_km} km`);
    } else {
      Alert.alert("Error", JSON.stringify(data));
    }
}

    return(
        <SafeAreaView style={styles.container}>
            <Header/>
            <ScrollView style={{flexGrow:1,marginBottom:100,}}>
                
            <View style={styles.formContainer}>
            <View style={styles.spaceView}/>
              <View style={styles.row}>
                <Text style={styles.halfBanner}>Speed</Text>
                <Text style={styles.halfBanner}>Trip Time</Text>
              </View>
              <View style={styles.row}>
                  
                  <TextInput
                  placeholder="Speed (km/h)"
                  style={styles.halfInput} 
                  keyboardType="numeric"
                  value={form.speed}
                  onChangeText={(text) => handleChange("speed", text)}
              />
                <TextInput
                    placeholder="Time Length(min)"
                    style={styles.halfInput} 
                    keyboardType="numeric"
                    value={form.trip_time_length}
                    onChangeText={(text) => handleChange("trip_time_length", text)}
                />
              </View>
              <View style={styles.spaceView}/>
              <Text style={styles.label}>Select Vehicle</Text>
              <View style={styles.pickerWrapper}>
              <Picker
                  selectedValue={selectedVehicleName}
                  onValueChange={(value) => setSelectedVehicleName(value)}
                  style={styles.picker}
              >
                  <Picker.Item label="-- Select Vehicle --" value="" />
                  {vehicles.map((v, i) => (
                  <Picker.Item key={i} label={v.name} value={v.name} />
                  ))}
              </Picker>
            </View>
            <View style={styles.row}>

            </View>
            <View style={styles.spaceView}/>
            <View style={styles.row}>
              <Text style={styles.halfBanner}>Current(A)</Text>
              <Text style={styles.halfBanner}>Total Voltage(V)</Text>
            </View>
            <View style={styles.row}>
              <TextInput
                placeholder="Current (A)"
                style={styles.halfInput}
                keyboardType="numeric"
                value={form.current}
                editable={false} 
              />
              <TextInput
                placeholder="Total Voltage (V)"
                style={styles.halfInput}
                keyboardType="numeric"
                value={form.total_voltage}
                editable={false}
              />
            </View>
            <View style={styles.spaceView}/>
            <View style={styles.row}>
              <Text style={styles.halfBanner}>Max Battery Temp(°C)</Text>
              <Text style={styles.halfBanner}>Min Battery Temp(°C)</Text>
            </View>
            <View style={styles.row}>
              <TextInput
                placeholder="Max Temp (°C)"
                style={styles.halfInput}
                keyboardType="numeric"
                value={form.max_battery_temp}
                editable={false}
              />
              <TextInput
                placeholder="Min Temp (°C)"
                style={styles.halfInput}
                keyboardType="numeric"
                value={form.min_battery_temp}
                editable={false}
              />
            </View>
        <View style={styles.spaceView}/>
        <TouchableOpacity style={styles.predictButton}
            onPress={handlePrediction}
        >
            <Text style={styles.buttonText}>Calculate Range</Text>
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
    },
    inputData:{
        height:50,
        backgroundColor:COLORS.card,
        width:'70%',
        margin:10,
        borderRadius:14,
        fontSize:16,
        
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
        
    },
    buttonText:{
        fontWeight:'bold',
        fontSize:16,
        color:COLORS.card,
    },
    formContainer:{
        flex:1,
        alignItems:'center',
        justifyContent:'center',
        marginTop:70,
    },
    picker: { 
        height: 50, 
        width: "100%" 
    },
    label: {
        fontWeight: "bold",
        fontSize:16,
    },
    pickerWrapper: {
        width: "80%",
        backgroundColor: COLORS.card,
        borderRadius: 14,
        marginVertical: 10,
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
        
    },
    halfBanner:{
        width: "48%",
        fontWeight: "bold",
        fontSize:16,
    },
    spaceView:{
      height:20,
    }
})

export default HomeScreen

//uvicorn app.main:app --reload --host 10.49.125.245 --port 8000 
