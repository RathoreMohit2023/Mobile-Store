import React, { useState } from "react";
import { View, Text, Image, StyleSheet, ScrollView, Alert, Linking } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import RoundButton from "../../Components/RoundButton";
import InputField from "../../Components/InputField";
import CustomButton from "../../Components/CustomButton";

import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useDispatch } from 'react-redux';
import { setUser } from '../../redux/Slice/userSlice';


export default function SignUP({navigation}) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);


    const [userInfo, setUserInfo] = useState(null);
    const dispatch = useDispatch();

 const handleSignUP = async() => {
    if(!email || !password){
        Alert.alert("Please enter email and password");
        return;
    }

    try{
        const userData = {email, password};
        await AsyncStorage.setItem("user", JSON.stringify(userData));
        Alert.alert("Account Created Successfully");
        navigation.navigate("SignIN");
    } catch(error){
        console.error("SignUP Error:", error.message);
        Alert.alert("Error", "Failed to Save User Data");
    }
 } 


 const handleGoogleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      console.log('userInfo', userInfo);

      setUserInfo(userInfo);
      //   setIsSignedIn(true);

      dispatch(setUser(userInfo?.user));
      //   const { email } = userInfo?.data?.user || {};

      console.log(' userInfo?.user', userInfo?.user);
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      Alert.alert('Login Error', error.message);
    }
  };

    return (
        <ScrollView            
        contentContainerStyle={styles.container}>
            <Image
                 source={require("../../../../AuthApp/Assets/SignUP.png"   
                 )} 
                 resizeMode="cover"
                 style={styles.image}
                 />

            <Text style={styles.Headtxt}> Create Your Account</Text>

            <InputField
                placeholder={"Enter Your Email"}
                keyboardType={"email-address"}
                value={email ? email : ''}
                onChangeText={(Text) => setEmail(Text)}
            />
            <InputField
                placeholder={"Enter Your Password"}
                secureTextEntry={!showPassword}
                value={password ? password : ''}
                onChangeText={(Text) => setPassword(Text)}
                rightIcon={
                    showPassword ? "eye" : "eye-off"
                }
                onRightIconPress={() => setShowPassword(!showPassword)}
            />
            <CustomButton title="SignUP Now" onPress={handleSignUP} />

        <Text style={styles.Socialtxt}> Or Via Social Media Account</Text>
        

        <View style= {styles.Socialbtn}> 
            <RoundButton image={ require('../../../../AuthApp/Assets/Facebook.png')} onPress={() => Linking.openURL('https://www.facebook.com/')}/>

            <RoundButton image={require('../../../../AuthApp/Assets/insta.png')} onPress={() => Linking.openURL('https://www.instagram.com/accounts/login/?hl=en')}/> 

            <RoundButton image={require('../../../../AuthApp/Assets/Linkdin.jpg')} onPress={() => Linking.openURL('https://www.linkedin.com/login')} />

            <RoundButton image={require('../../../../AuthApp/Assets/google.png')} onPress={handleGoogleSignIn} />
        </View> 

    <Text>Already have an account?
         <Text style={{color: "#034ef7"}} onPress={() => navigation.navigate('Login')}>Login</Text>
    </Text>

    </ScrollView>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingVertical: 40,
        paddingHorizontal: 20,
        alignItems: "center",
        backgroundColor: "#ffffff",
    },
    image: {
        width: 200, 
        height: 200,
        marginBottom: 20,
        // flex: 1,
        // alignItems: "center",
        // justifyContent: "center",
        // padding: 70,
        // // position: "absolute",
        // top: 0,
        // left: 0,
        // zIndex: 0,
    },
    Headtxt: {
        fontSize: 35,
        fontWeight: "bold",
        marginBottom: 20,
        color: "#333",
    },

    Socialbtn:{
        flexDirection: "row",
        justifyContent: "space-between",
        // alignItems: "flex-end",
        // marginTop: -80,
        width: "100%",
        paddingHorizontal: 20,
        marginBottom: 30,
        // flex: 1,
    },

    Socialtxt: {
        fontSize: 16,
        color: "#000000", 
        fontWeight: "bold", 
        marginVertical: 20,
        // marginTop: 40, 
        // marginBottom: 30,
      },

})