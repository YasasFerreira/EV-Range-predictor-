import React from "react"
import { View, StyleSheet, TouchableOpacity } from "react-native"
import { FontAwesome } from "@expo/vector-icons"
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { RootStackParamList } from "../App"
import { COLORS } from "../consts/theme"

type NavigationBarNavigationProp = NativeStackNavigationProp<RootStackParamList>
type NavigationBarRouteProp = RouteProp<RootStackParamList, keyof RootStackParamList>

export default function Navigation() {
  const navigation = useNavigation<NavigationBarNavigationProp>();
  const route = useRoute<NavigationBarRouteProp>();

  const ROUTES = {
    HOME: "Home" as const,
    DETAILS: "User" as const,
  };

  const handlePress = (routeName: "Home" | "User") => {
    navigation.navigate({ name: routeName, params: undefined });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.tabs} onPress={() => handlePress(ROUTES.HOME)}>
        <FontAwesome
          name="home"
          size={30}
          color={route.name === ROUTES.HOME ? COLORS.primary : COLORS.secondary}
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.tabs} onPress={() => handlePress(ROUTES.DETAILS)}>
        <FontAwesome
          name="user"
          size={30}
          color={route.name === ROUTES.DETAILS ? COLORS.primary:COLORS.secondary }
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
    paddingVertical: 12,
    paddingHorizontal: 20,
    elevation: 4,
  },
  tabs: {
    flex: 1,
    alignItems: "center",
  },
});
