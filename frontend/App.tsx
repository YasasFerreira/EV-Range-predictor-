import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer, NavigationIndependentTree } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from './screens/HomeScreen'
import DetailScreen from './screens/DetailsScreen'
import UserScreen from './screens/UserScreen'
import EditScreen from './screens/EditScreen'
import { COLORS } from './consts/theme'


export type RootStackParamList = {
  
  Home: undefined
  Details: undefined
  User:undefined
  Edit:undefined
};

const Stack = createNativeStackNavigator<RootStackParamList>();
export default function App() {
  return (
        <NavigationContainer>
        <Stack.Navigator
        initialRouteName={"Home"}
          screenOptions={{
            headerShown: false, 
            headerStyle: {
              backgroundColor: COLORS.background 
            },
            headerTintColor: '#000', 
            headerTitleStyle: {
            fontWeight: 'bold',
            },
        }}
      >
        
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          
        />
        <Stack.Screen
          name="Details" 
          component={DetailScreen}
        />
        <Stack.Screen 
          name="User"
          component={UserScreen}
          />   
        <Stack.Screen 
          name="Edit"
          component={EditScreen}
        />  

      </Stack.Navigator>
     
      
    </NavigationContainer>
  );
}


