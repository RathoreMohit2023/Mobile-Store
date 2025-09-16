import React from "react";
import  { View,
        Text,
        StyleSheet,
        TouchableOpacity,
        Alert,
} from "react-native";

import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SignOut = (props) => {

    const handlesignout = async () => {
        Alert.alert("Sign Out", "Are you sure you want to Deactivate your account?", [
            {
                text: "Cancel",
                style: "cancel",
            },
            {
                text: "Deactivate",
                onPress: async () => {
                    await AsyncStorage.removeItem("user");
                    props.navigation.reset({
                        index: 0,
                        routes: [{ name: "SignIN" }],
                    })
                }
            }
        ],{cancelable: true}
    )
 }


    return (
         <DrawerContentScrollView {...props}>
                <DrawerItemList {...props}/>
                <TouchableOpacity style={styles.button} onPress={handlesignout}>
                    <Text style={styles.buttonText}>Deactivat Account</Text>
                </TouchableOpacity>
         </DrawerContentScrollView>
    
    );
};

export default SignOut

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        padding: 10,
        backgroundColor: "#034ef7",
        borderRadius: 10,
        marginTop: 550,
        
    },
    buttonText: {
        fontSize: 16,
        color: '#fff',
        fontWeight: 'bold',
        textAlign: 'center',
    }
})

