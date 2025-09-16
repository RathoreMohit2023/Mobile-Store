import React, { useEffect } from "react";
import { Text, ImageBackground } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";


const EnterScreen = () => {

    const navigation = useNavigation();
    const user = useSelector(state => state.user);
    console.log("user", user);

    useEffect( () => {
        const timer = setTimeout( () => {
            if (user?.login) {
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'MainDrawer' }],
                });
              } else {
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'Login' }],
                });
        }
    },2000);
        return() => clearTimeout(timer)
    },[navigation, user])

    // useEffect(() => {
    //     const timer =  setTimeout( () => {
    //         navigation.navigate("LoginScreen")
    //     },3000)

    //     return () => clearTimeout(timer)
    // },[navigation])

    // setTimeout( () => {
    //     navigation.navigate("LoginScreen")
    // },2000)
    return (
           <ImageBackground
            source={require("../../../AuthApp/Assets/ourBack.jpg")}
            resizeMode="cover"
            style={{ flex: 1, padding: 70}}
           >
               <Text style={{fontSize: 35, color: "white", fontWeight: "bold"}}>Mobile Shoping App</Text>
           </ImageBackground>
    );
};


export default EnterScreen;