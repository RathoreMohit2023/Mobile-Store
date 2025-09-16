import React, {useContext} from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import TabNavigation from "./TabNavigation";
import SignOut from "../../Src/Screens/SignOut/SignOut";
// import ProfileScreen from "../Screens/profileScreen";
import SettingScreen from "../Screens/SettingScreen";
import NotificationScreen from "../Screens/notification";
// import Cart from "../Screens/Cart";
// import myOrders from "../Screens/myOrders";
// import header for reusable components
import Header from "../Reusable Components/header";

import { useSelector } from "react-redux";

// Adding icons to the drawer
import Icon from 'react-native-vector-icons/Ionicons';

// navigat to anoter screen
import { useNavigation } from "@react-navigation/native";


// for  the theme swithcher
import { ThemeContext } from "../../../AuthApp/Src/Screens/Theme/ThemeContext";


const Drawer = createDrawerNavigator();

const HeaderIcon = () => {

    const navigation = useNavigation();

    const notificationCount = useSelector(state => state.notification.count);
    
    return (
        <View style={styles.IconContainer}> 

            <TouchableOpacity
                onPress={() => navigation.navigate("Cart")}
                style={styles.Button}
            >
                <Icon name="heart-outline" size={25} color="#333" style={styles.Icon}/>
            </TouchableOpacity>
            <TouchableOpacity 
                onPress={() => navigation.navigate("My Orders")}
                style={styles.Button}
            >
                <Icon name="bag-outline" size={24} color="#333" style={styles.Icon}/>

            </TouchableOpacity>

            <TouchableOpacity 
                onPress={() => navigation.navigate("PaymentIntegration")}
                style={styles.Button}
            >
                <Icon name="cart-outline" size={24} color="#333" style={styles.Icon}/>

            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => navigation.navigate("Notification")}
                style={styles.Button}
            >
                <Icon name="notifications-outline" size={24} color="#333" style={styles.Icon}/>

                {notificationCount > 0 && (
                    <View style={styles.notificationBadge}>
                        <Text style={styles.notificationText}>{notificationCount > 4 ? '4+' : notificationCount || ''}</Text>
                    </View>
                )}

            </TouchableOpacity>

        </View>
    );

}

// const CustomHeader = ({navigation, route, options}) => {

//     const colors = useContext(ThemeContext);
//     const cartcount = useSelector(state => state.cart);
//     const title = route.name;

//     return (
//         <Header
//             title={title}
//             showBack={false}
//             cartCount={cartcount}
//             oncartPress={() => navigation.navigate("Cart")}
//             onRightPress={() => navigation.navigate("Notification")}
//             rightIcon={"notifications-outline"}
//         />
//     );
// }

const DrawerNavigation = () => {

    const { colors } = useContext(ThemeContext);

    return (
        <Drawer.Navigator
            drawerContent={(props) => <SignOut {...props} />}
            screenOptions={{
                headerShown: true,
                headerRight: () => <HeaderIcon/>,
                headerStyle: {
                    backgroundColor: colors.background
                },
                headerTintColor: colors.text,
            // screenOptions={({navigation,route, options}) => ({
            //     header: () => (
            //         <CustomHeader navigation={navigation} route={route} options={options} />
            //     ),
            // })}
            }}
        >   
            <Drawer.Screen name="Home" component={TabNavigation} style={{backgroundColor: colors.background}}/>
            {/* <Drawer.Screen name="Profile" component={ProfileScreen} style={{backgroundColor: colors.background}} /> */}
            {/* <Drawer.Screen name="Cart"  component={Cart} style={{backgroundColor: colors.background}}/> */}
            <Drawer.Screen name="Notification" component={NotificationScreen} style={{backgroundColor: colors.background}}/>
            {/* <Drawer.Screen name="My Orders" component={myOrders} style={{backgroundColor: colors.background}}/> */}
            <Drawer.Screen name="Settings" component={SettingScreen} style={{backgroundColor: colors.background}}/>
        </Drawer.Navigator>
    );
};

const styles = StyleSheet.create({
    IconContainer:{
        flexDirection: "row",
        alignItems: "center",
        marginRight: 10,
    },
    Button: {
        marginRight: 6,
    },
    Icon: {
        marginRight: 6,
    },
    notificationBadge: {
        position: 'absolute',
        right: -6,
        top: -3,
        backgroundColor: 'red',
        borderRadius: 10,
        width: 16,
        height: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    notificationText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
})
export default DrawerNavigation;