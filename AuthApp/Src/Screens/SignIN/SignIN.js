import React, { useState } from "react";
import { View, 
    Text, 
    TouchableOpacity, 
    Image, 
    ScrollView, 
    StyleSheet,
    Alert,
    ActivityIndicator
 } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Linking } from "react-native";

import InputField from "../../Components/InputField";
import CustomButton from "../../Components/CustomButton";
import RoundButton from "../../Components/RoundButton";
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useDispatch } from 'react-redux';
import { setUser } from '../../redux/Slice/userSlice';
import { CommonActions } from "@react-navigation/native";



export default function SignIN({navigation}) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [userInfo, setUserInfo] = useState(null);

    const [loading, setloading] = useState(false);
    const dispatch = useDispatch();

    const handleLogin = async() => {
        if(!email || !password) {
            Alert.alert("Please enter email and password");
            return;
        }
        try{
            setloading(true);

            const storedUser = await AsyncStorage.getItem("user");
            const parsedUser = JSON.parse(storedUser);

            setTimeout ( () => {
                setloading(false);
                if(parsedUser &&  parsedUser.email === email && parsedUser.password === password){
                    
                    dispatch(setUser({...parsedUser, login: true }));
                    // navigation.navigate("MainDrawer");
                    navigation.dispatch(
                        CommonActions.reset({
                            index: 0,
                            routes: [{ name: 'MainDrawer' }]
                        })
                    )
                } else {
                    Alert.alert("Login Failed", "Invalid email or password");
                }
                
            }, 1500);
        }catch(error){
            setloading(false);
            console.error("Login Failed", error);
            Alert.alert("Login Failed", "Something Went Wrong");
        }
    }

    //   const handleGoogleSignIn = async () => {
    //     try {
    //       await GoogleSignin.hasPlayServices();
    //       const userInfo = await GoogleSignin.signIn();
    //       console.log('userInfo', userInfo);
    
    //       setUserInfo(userInfo);
    //       //   setIsSignedIn(true);
    
    //       dispatch(setUser(userInfo?.data?.user));
    //       //   const { email } = userInfo?.data?.user || {};
    
    //       console.log(' userInfo?.user', userInfo?.user);
    //     } catch (error) {
    //       console.error('Google Sign-In Error:', error);
    //       Alert.alert('Login Error', error.message);
    //     }
    //   };
    

    const handleGoogleSignIn = async () => {
        try{
            await GoogleSignin.hasPlayServices();
            const userInfo = await GoogleSignin.signIn();
            // console.log('userInfo', userInfo);
                setUserInfo(userInfo);

            dispatch(setUser({...userInfo?.user, login: true}));
            // console.log(' userInfo?.user', userInfo?.user);

            // navigation.navigate("MainDrawer");
            navigation.dispatch(
                CommonActions.reset({
                    index: 0,
                    routes: [{ name: 'MainDrawer' }]
                })
            )

        }catch(error){
            console.error('Google Sign-In Error:', error);
            Alert.alert('Sign-In Error', error.message);
        }
    }

    return (
       <ScrollView 
            contentContainerStyle={styles.container}
        > 
        <Image
            source={require("../../../../AuthApp/Assets/SignIN.png")} 
            resizeMode="cover"
            style={styles.image}
        />

        <Text style={styles.HeaderTxt}>Welcome Back...</Text>

        <InputField 
            placeholder={"Enter Your Email"}
            keyboardType={"email-address"}
            value={ email? email : ''}
            onChangeText={(text) => setEmail(text)}
        />

        <InputField 
            placeholder={" Enter Your Password"}
            secureTextEntry={!showPassword}
            value = { password? password : ''}
            onChangeText={(text) => setPassword(text)}
            rightIcon={showPassword ? "eye-off" : "eye"}
            onRightIconPress={() => setShowPassword(!showPassword)}
        />

        <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")}>
            <Text style={styles.forgotTxt}>Forgot Password?</Text>
        </TouchableOpacity>

        <CustomButton 
            title={"Sign In"}
            onPress={handleLogin}
        />

        { loading && <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 10 }} /> }

        <Text style={styles.Socialtxt}> Or Via Social Media Account</Text>
        

        <View style= {styles.Socialbtn}> 
            <RoundButton image={ require('../../../../AuthApp/Assets/Facebook.png')} onPress={() => Linking.openURL('https://www.facebook.com/')}/>

            <RoundButton image={require('../../../../AuthApp/Assets/insta.png')} onPress={() => Linking.openURL('https://www.instagram.com/accounts/login/?hl=en')}/> 

            <RoundButton image={require('../../../../AuthApp/Assets/Linkdin.jpg')} onPress={() => Linking.openURL('https://www.linkedin.com/login')} />

            <RoundButton image={require('../../../../AuthApp/Assets/google.png')} onPress={handleGoogleSignIn} />
        </View> 

        <Text>Don't have an account? <Text style={{color: "#034ef7", fontWeight: "bold"}} onPress={() => navigation.navigate("SignUP")}>Sign Up</Text></Text>

       </ScrollView>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        backgroundColor: "#ffffff",
        paddingHorizontal: 20,
        paddingVertical: 40
    },
    image: {
        marginBottom: 20,
        width: 200,
        height: 200,
    },
    HeaderTxt: {
        fontSize: 35,
        fontWeight: "bold",
        marginBottom: 20,
        color: "#333",
    },
    forgotTxt: {
        marginTop: 10,
        color: "#034ef7",
        fontWeight: "bold",
        textAlign: "right",
    },
    Socialtxt: {
        fontSize: 16,
        color: "#000000", 
        fontWeight: "bold", 
        marginVertical: 20,
    },
    Socialbtn: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "80%",
        paddingHorizontal: 20,
        marginBottom: 30,
    }
})