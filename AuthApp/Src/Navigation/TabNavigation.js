import React from "react";
import { StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons  from 'react-native-vector-icons/Ionicons';
import HomeScreen from "../Screens/HomeScreen";
import ProfileScreen from "../Screens/profileScreen";
import SettingScreen from "../Screens/SettingScreen";
// import DrawerNavigation from "./DrawerNavigation";


const Tab = createBottomTabNavigator();

const TabNavigation = () => {

    return(
        <Tab.Navigator 
            style = {styles.container}
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size}) => {
                    let iconName;

                    if(route.name === "Home") {
                        iconName = focused ? "home" : "home-outline";
                    } else if (route.name === "Setting") {
                        iconName = focused ? "settings" : "settings-outline";
                    } else if (route.name === "Profile") {
                        iconName = focused ? "person" : "person-outline";
                    }

                    return <Ionicons name={iconName} size={size} color={color} />
                },

                tabBarActiveTintColor: "tomato",
                tabBarInactiveTintColor: "black",
                headerShown: false
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
            <Tab.Screen name="Setting" component={SettingScreen} />
        </Tab.Navigator>
    )
}

const styles = StyleSheet.create({
    container: {
       backgroundColor: "black"
    },
})

export default TabNavigation;