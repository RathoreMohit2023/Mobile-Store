    import React, { useEffect, useState, useContext} from "react";
    import { createNativeStackNavigator } from "@react-navigation/native-stack";
    import { NavigationContainer, DefaultTheme, DarkTheme } from "@react-navigation/native";
    import DrawerNavigation from "../Navigation/DrawerNavigation";
    import EnterScreen from "../Screens/EnterScreen";
    import LoginScreen from "../Screens/LoginScreen";
    import DetailScreen from "../Screens/DetailScreen";
    import HomeScreen from "../Screens/HomeScreen";
    import ForgotPassword from "../Screens/SignIN/ForgotPassword";
    import SignIN from "../Screens/SignIN/SignIN";
    import SignUP from "../Screens/SignUP/SignUP";
    import AddCart from "../Screens/AddCart";
    import ProfileScreen from "../Screens/profileScreen";
    import EditProfileScreen from "../Screens/EditProfile";
    import Cart from "../Screens/Cart";
    import Notification from "../Screens/notification";
    import BuyNowScreen from "../Screens/BuyNowScreen";
    import PaymentIntegration from "../Screens/PaymentIntegration";
    import OrderSuccess from "../Screens/OrderSuccess";
    import MyOrders from "../Screens/myOrders";
    import CancelOrders from "../Screens/CancelOrders";
    import MyCart from "../Screens/MyCart";
    import { useSelector } from "react-redux";
    import { ThemeContext } from "../Screens/Theme/ThemeContext";

    // import userfirebasemesaging for notification
    import useFirebaseMessaging from "../Notifications/useFirebaseMessaging";
    import { useDispatch } from "react-redux";
    import { addNotification, incrementNotificationCount } from "../redux/Slice/notificationSlice";
    import { Alert } from "react-native";
    import messaging from "@react-native-firebase/messaging";


    const Stack = createNativeStackNavigator();

    const RootNavigation = () => {

        const { isDarkmode, colors } = useContext(ThemeContext);

    const MyTheme = {
        ...(isDarkmode ? DarkTheme : DefaultTheme),
        colors: {
        ...((isDarkmode ? DarkTheme : DefaultTheme).colors),
        ...colors
        },
    };

        const [showSplash, setShowSplash] = useState(true);

        const user = useSelector(state => state.user);
        console.log("user", user);

        useEffect(() => {
        const timer = setTimeout(() => {
                setShowSplash(false);
            }, 2000);

            return () => clearTimeout(timer);
        }, []);    

        const dispatch = useDispatch();

        useFirebaseMessaging((msg) => { 
            console.log('MESSAGE: ', msg);
            
            if (msg.notification){
                const newNotification = {
                    
                    title: msg.notification.title,
                    body: msg.notification.body,
                    android: msg.notification.android
                };
                dispatch(addNotification(newNotification));
              
                dispatch(incrementNotificationCount());
            }
        })


        useEffect(() => {
            const unsubscribe = messaging().onMessage(async remoteMessage => {
                Alert.alert(
                    remoteMessage.notification.title || 'New notification',
                    remoteMessage.notification.body || 'You have a new Message'
                )
            })

            return unsubscribe; 
        }, []);

        return(

            <NavigationContainer theme={MyTheme}>
                <Stack.Navigator screenOptions={{headerShown: false}}
                >
                    {/* {showSplash ? (
                        <Stack.Screen name="Enter" component={EnterScreen} />
                    ) : user?.login ? (
                        <Stack.Screen name="MainDrawer" component={DrawerNavigation} />
                    ):(
                        <Stack.Screen name="SignIN" component={SignIN} />
                    )}  */}

                    <Stack.Screen name="Enter" component={EnterScreen} />
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="SignUP" component={SignUP} />
                    <Stack.Screen name="SignIN" component={SignIN} />
                    <Stack.Screen name="MainDrawer" component={DrawerNavigation} />
                    <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
                    <Stack.Screen name="Cart your Latest Product" component={HomeScreen} />
                    <Stack.Screen name="Detail" component={DetailScreen} />
                    <Stack.Screen name="AddCart" component={AddCart} />
                    <Stack.Screen name="Profile" component={ProfileScreen} />
                    <Stack.Screen name="EditProfile" component={EditProfileScreen} />
                    <Stack.Screen name="Cart" component={Cart} />
                    <Stack.Screen name="BuyNow" component={BuyNowScreen} />
                    <Stack.Screen name="PaymentIntegration" component={PaymentIntegration} />
                    <Stack.Screen name="Notification" component={Notification} />
                    <Stack.Screen name="OrderSuccess" component={OrderSuccess} />
                    <Stack.Screen name="My Orders" component={MyOrders} />
                    <Stack.Screen name="CancelOrders" component={CancelOrders} />
                    <Stack.Screen name="MyCart" component={MyCart} />
                </Stack.Navigator>
            </NavigationContainer>
        )
    }

    export default RootNavigation;