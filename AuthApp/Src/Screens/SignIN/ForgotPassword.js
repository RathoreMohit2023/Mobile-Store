import React, {useState} from "react";
import { ScrollView, 
         Text, 
         Image, 
         StyleSheet,
         TouchableOpacity,
         Alert,
         ActivityIndicator
        } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import InputField from "../../Components/InputField";
import CustomButton from "../../Components/CustomButton";


const ForgotPassword = ({navigation}) => {

    
    const [email, setEmail] = useState("");
    const [newpassword, setnewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState(""); 
    const [shownewPassword, setShownewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleResetPassword = async() => {
        if(!email || !newpassword || !confirmPassword) {
            Alert.alert("All fields are required");
            return;
        }

        if ( newpassword !== confirmPassword) {
            Alert.alert("Passwords do not match");
            return;
        }

        setLoading(true);
        try{
            const storedUser = await AsyncStorage.getItem("user");
            const parsedUser = JSON.parse(storedUser);
          
            if( parsedUser && parsedUser.email !== email){
                setLoading(false);
                Alert.alert("Error", "No user found with this email");
                return;
            }

            const updateUser = { ...parsedUser, password: newpassword };
            await AsyncStorage.setItem("user", JSON.stringify(updateUser));

            setLoading(false);
            Alert.alert("Success", "Password reset successfully");
            navigation.navigate("SignIN");
        }
        catch(error){
            setLoading(false);
            console.error("Error resetting The password:", error);
            Alert.alert("Error", "Failed to reset password");
        }

        // setTimeout( () => {
        //     setLoading(false);
        //     Alert.alert("Success", `Password reset email sent successfully to ${email}`);
        //     setEmail("");
        //     setnewPassword("");
        //     setConfirmPassword("");
        //     navigation.goBack();
        // }, 1500 

        // )

    }



    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Image 
                source={require("../../../../AuthApp/Assets/Forgot-Password.png")}
                style={styles.image}
                resizeMode="contain"
            />

            <Text style={styles.title}>Forgot Password</Text>
            <Text style={styles.subtitle}> Enter your email to reset your password </Text>
            <InputField 
                placeholder="Email" 
                keyboardType={"email-address"}
                value={email}
                onChangeText={setEmail}             
             />
            <InputField 
                placeholder="New Password" 
                secureTextEntry = {!shownewPassword}
                value={newpassword ? newpassword : ""}
                onChangeText={(text) => setnewPassword(text)}     
                rightIcon={shownewPassword ? "eye" : "eye-off"}
                onRightIconPress={() => setShownewPassword(!shownewPassword) }
            />
            <InputField 
                placeholder="Confirm Password" 
                secureTextEntry= {!showConfirmPassword}
                value={confirmPassword ? confirmPassword : ""}
                onChangeText={(text) => setConfirmPassword(text)}
                rightIcon={showConfirmPassword ? "eye" : "eye-off"}
                onRightIconPress={() => setShowConfirmPassword(!showConfirmPassword)}    
            />   

            <CustomButton 
            title="Change Password"
            onPress={handleResetPassword} 
            />

            {loading && <ActivityIndicator size="large" color="#034ef7" style={{marginTop: 20}}/>}

            <TouchableOpacity onPress={() => navigation.navigate("SignIN")}>
                <Text style={styles.link}>Back to Sign In</Text>
            </TouchableOpacity>

        </ScrollView>
    );
};


const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 20,
        alignItems: "center",
        backgroundColor: "#fff",
    },
    image: {
        width: 200,
        height: 200,
        margin: 30,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 10  
    },
    subtitle: {
        fontSize: 16,
        color: "#555",
        marginBottom: 20,
        paddingHorizontal: 10,
        textAlign: "center",
    },
    link: {
        color: "#034ef7",
        marginTop: 20,
        fontSize: 16,
        fontWeight: "bold",
    }


})

export default ForgotPassword;