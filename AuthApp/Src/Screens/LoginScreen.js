import React, { useState, useEffect } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { View, Text, Alert, ImageBackground, StyleSheet } from 'react-native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { useDispatch, useSelector } from 'react-redux';
import { logout, setUser } from '../redux/Slice/userSlice';
import CustomButton from '../Components/CustomButton';
import RoundButton from '../Components/RoundButton';
import { Linking } from 'react-native';

const LoginScreen = ({ navigation }) => {
  // const [isSignedIn, setIsSignedIn] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const user = useSelector(state => state.user);
  console.log(`userrrr`, user);

  const dispatch = useDispatch();

  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '230631679922-opq712l7s20f7ksp7f9s2mhm39059e9e.apps.googleusercontent.com',
      offlineAccess: true,
      forceCodeForRefreshToken: true,
    });

    checkIfUserSignedIn();
  }, []);

  const checkIfUserSignedIn = async () => {
    const isSignedIn = await GoogleSignin.isSignedIn();
    if (isSignedIn) {
      const userInfo = await GoogleSignin.signInSilently();
      setUserInfo(userInfo);
      //   setIsSignedIn(true);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      console.log('userInfo', userInfo);

      setUserInfo(userInfo);
      //   setIsSignedIn(true);

      dispatch(setUser(userInfo?.data?.user));
      //   const { email } = userInfo?.data?.user || {};

      console.log(' userInfo?.user', userInfo?.data?.user);
    } catch (error) {
      console.error('Google Sign-In Error:', error);
      Alert.alert('Login Error', error.message);
    }
  };

  const handleGoogleSignOut = async () => {
    try {
      await AsyncStorage.removeItem("user");

      await GoogleSignin.signOut();
      //   setIsSignedIn(false);
      setUserInfo(null);
      dispatch(logout());
      Alert.alert('Success', 'Logged out successfully');
    } catch (error) {
      console.error('Logout Error:', error);
      Alert.alert('Logout Error', error.message);
    }
  };

  //    const handlelogin = async () => {
  //     try{
  //         await GoogleSignin.hasPlayServices();
  //         const UserInfo = await GoogleSignin.signIn();
  //         console.log('user info', UserInfo);
  //         // setUserinfo(UserInfo);
  //         // setIsSignedIn(true);

  //         dispatch(setUser(UserInfo.user));
  //     }catch(error){
  //         console.log(error);
  //     }
  //    }

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <ImageBackground
          source={require('../../../AuthApp/Assets/Login.png')}
          style={styles.image}
          resizeMode="cover"
        />

        <Text style={styles.text}>Welcome to the App</Text>
        <Text style={styles.txt}>Login Screen</Text>

          {userInfo || user?.login ? (
          <>
            <Text>User Email: {user?.user?.email}</Text>
            <Text>User Name: {user?.user?.name}</Text>
            {/* <Button title="Sign Out" onPress={handleGoogleSignOut} /> */}
            <CustomButton onPress={handleGoogleSignOut} title="Sign Out" />
          </>
        ) : (
          // <Button title="Sign in with Google" onPress={handleGoogleSignIn} />
          <> 
             <CustomButton onPress={ () => navigation.navigate('SignIN')} title="SignIN" />
             <CustomButton onPress= { () => navigation.navigate('SignUP')} title="SignUP" border = {true} />
          </>
        )}

        <Text style={styles.Socialtxt}> Or Via Social Media Account</Text>
        

        <View style= {styles.Socialbtn}> 
            <RoundButton image={ require('../../../AuthApp/Assets/Facebook.png')} onPress={() => Linking.openURL('https://www.facebook.com/')}/>

            <RoundButton image={require('../../../AuthApp/Assets/insta.png')} onPress={() => Linking.openURL('https://www.instagram.com/accounts/login/?hl=en')}/> 

            <RoundButton image={require('../../../AuthApp/Assets/Linkdin.jpg')} onPress={() => Linking.openURL('https://www.linkedin.com/login')} />

            <RoundButton image={require('../../../AuthApp/Assets/google.png')} onPress={handleGoogleSignIn} />
        </View>
        {/* <Text style={styles.copytxt}>@2025 mohit rathore</Text> */}
      </View>
    </View>


  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  image: {
      width: 400,
      height: 400,
      flex: 1,
      padding: 70,
      // position: "absolute",
      top: 0,
      left: 0,
      zIndex: 0,
  },
  text: {
      fontSize: 35,
      color: "#000000",
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: 10,
      marginTop: 120,
      // fontFamily: "arial",
      // zIndex: 0,
      // flex: 1,
  },
  txt: {
      fontSize: 25,
      color: "#000000",
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: 30,
      // marginTop: 0,
      // fontFamily: "helvetica",
      // zIndex: 0,
      // flex: 1, 
  },
  Socialtxt: {
    fontSize: 20, 
    color: "#000000", 
    fontWeight: "bold", 
    marginTop: 40, 
    marginBottom: 30,
  },
  innerContainer: {
    flex: 1,
    // justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  Socialbtn:{
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-end",
      marginTop: -80,
      width: "20%",
      marginBottom: -70,
      flex: 1,
    
  },
  // copytxt: {
  //     fontSize: 15,
  //     color: "#000000",
  //     fontWeight: "bold",
  //     textAlign: "center",
  //     marginTop: 300,
  //     flex: 1,
  // }
})

export default LoginScreen;
