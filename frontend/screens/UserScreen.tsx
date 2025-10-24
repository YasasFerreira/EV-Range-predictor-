import React, { useState, useCallback, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { COLORS, FONTS } from "../consts/theme";
import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import Header from "../compos/Header";
import Navigation from "../compos/NavBar";


type Vehicle = {
  name: string;
  current: number;
  total_voltage: number;
  max_battery_temp: number;
  min_battery_temp: number;
};

export default function UserScreen() {
  const navigation = useNavigation<any>();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);

  const loadVehicles = useCallback(async () => {
    const stored = await AsyncStorage.getItem("vehicles");
    if (stored) {
      const parsed: Vehicle[] = JSON.parse(stored);
      setVehicles(parsed);
    }
  }, []);

  useEffect(() => {
    loadVehicles();
  }, [loadVehicles]);

  const deleteVehicle = async (name: string) => {
    try {
      const stored = await AsyncStorage.getItem("vehicles");
      if (!stored) return;

      let updated: Vehicle[] = JSON.parse(stored);
      updated = updated.filter((v) => v.name !== name);
      await AsyncStorage.setItem("vehicles", JSON.stringify(updated));
      setVehicles(updated);
    } catch (err) {
      console.error("Failed to delete vehicle:", err);
    }
  };

  return (
    <View style={{ flex: 1}}>
      <Header/>
   
      <FlatList
        data={vehicles}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <View style={styles.actionRow}>
              <TouchableOpacity onPress={() => navigation.navigate("Edit", { vehicle: item })}>
                <FontAwesome name="edit" size={28}  />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  Alert.alert(
                    "Delete Vehicle",
                    `Are you sure you want to delete ${item.name}?`,
                    [
                      { text: "Cancel", style: "cancel" },
                      { text: "Delete", style: "destructive", onPress: () => deleteVehicle(item.name) },
                    ]
                  )
                }
              >
                <FontAwesome name="trash" size={28} color="red" />
              </TouchableOpacity>
            </View>

            <Text style={styles.name}>Vehicle Name: {item.name}</Text>
            <Text style={styles.items}>Current: {item.current}A</Text>
            <Text style={styles.items}>Voltage: {item.total_voltage}V</Text>
            <Text style={styles.items}>Max Battery Temp: {item.max_battery_temp}°C</Text>
            <Text style={styles.items}>Min Battery Temp: {item.min_battery_temp}°C</Text>
          </View>
        )}
      />
      <View style={styles.fab}>
        <TouchableOpacity onPress={()=> navigation.navigate("Details")}>
          <View style={{flexDirection:'row',justifyContent:'center',alignItems:'center',gap:10}}>  
            <FontAwesome name="plus" size={20} color={COLORS.card}/>
            <Text style={styles.buttonText}>Add Vehicle</Text>
          </View>
         
        </TouchableOpacity>

      </View>
      
      <Navigation/>
    </View>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    marginHorizontal: 10,
    marginVertical: 10,
    padding: 15,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    marginTop:50,
    
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 20,
    marginBottom: 10,
  },
  name: {
    fontSize: FONTS.largeTitle,
    fontWeight: "bold",
  },
  items: {
    fontSize: FONTS.medium,
    fontWeight: "600",
  }, 
  fab: {
    position: "absolute",
    bottom: 110,
    justifyContent:'center',
    width:'80%',
    alignSelf:'center',
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 50,
    elevation: 5,
  },
  buttonText:{
    fontSize:FONTS.largeTitle,
    fontWeight:'bold',
    color:COLORS.card,
  }
});
