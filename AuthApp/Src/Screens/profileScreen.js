import React, { useContext, useState } from "react";
import { SafeAreaView, ScrollView, View, Text, StyleSheet, Image, TouchableOpacity, Alert} from "react-native";
import { launchImageLibrary } from "react-native-image-picker";
import { useSelector, useDispatch } from "react-redux";
import { ThemeContext } from "./Theme/ThemeContext";
import { setUser } from "../../../AuthApp/Src/redux/Slice/userSlice";
import { useNavigation } from "@react-navigation/native";
import Header from "../Reusable Components/header";

const ProfileScreen = () => {
  const { colors } = useContext(ThemeContext);
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [imgageUri, setimageUri] = useState();

  const handleSignOut = () => {
    dispatch(setUser(null));
    // navigation.navigate("SignIN");
    navigation.reset({
      index: 0,
      routes: [{ name: 'SignIN' }]
    })
  };

  const pickImage = async () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
    }

    launchImageLibrary(options, (response) => {
      if(response.didCancel){
        console.log('User cancelled image picker');
      }else if(response.errorCode){
        console.error('Image Picker Error:', response.errorMessage);
        Alert.alert('Error', response.errorMessage || "Image Selection Failed");
      }else{
        const uri = response.assets[0]?.uri;
        if(uri){
          setimageUri(uri);
        }
      }
    })
  }
    
   
  return (

    <SafeAreaView style={styles.container}>

          <Header 
            title="Profile"
            showHome={true}
            onHomePress={() => navigation.navigate("MainDrawer")}
          />


          <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>

              <TouchableOpacity
  onPress={pickImage}
  >
  <Image
    source={imgageUri ? {uri: imgageUri} : require("../../../AuthApp/Assets/new.png")}
    style={[styles.profileImage, { backgroundColor: colors.background }]}
  />
              </TouchableOpacity>

              <Text style={styles.name}>{user?.name || "Guest User"}</Text>
              <Text style={styles.email}>{user?.email || "No email found"}</Text>

              <View style={styles.section}>
  <Text style={styles.label}>Full Name:</Text>
  <Text style={styles.value}>{user?.name || "N/A"}</Text>
              </View>
              <View style={styles.section}>
                <Text style={styles.label}>Email:</Text>
                <Text style={styles.value}>{user?.email || "N/A"}</Text>
              </View>
              <View style={styles.section}>
                <Text style={styles.label}>Logged In With:</Text>
                <Text style={styles.value}>{user?.id ? "Google" : "Email & Password"}</Text>
              </View>

              <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate("EditProfile")}>
                <Text style={styles.editButtonText}>Edit Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
                <Text style={styles.logoutButtonText}>Sign Out</Text>
              </TouchableOpacity>
          </ScrollView>

    </SafeAreaView>
    
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: "center",
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#ddd',
    elevation: 15, 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    // color: colors.text,
    textAlign: "center",
  },
  email: {
    fontSize: 16,
    marginBottom: 30,
    // color: colors.text,
    textAlign: "center",
  },
  section: {
    marginBottom: 15,
    width: "100%",
  },
  label: {
    fontSize: 18,
    fontWeight: "600",
  },
  value: {
    fontSize: 18,
    color: "#666",
  },
  editButton: {
    marginTop: 30,
    backgroundColor: "#034ef7",
    paddingVertical: 12,
    // paddingHorizontal: 20,
    alignItems: "center",
    borderRadius: 8,
  },
  editButtonText: {
    color: "#fff",
    fontSize: 16,
  },
  logoutButton: {
    marginTop: 15,
    backgroundColor: "#dc3545",
    paddingVertical: 12,
    // paddingHorizontal: 20,
    alignItems: "center",
    borderRadius: 8,
  },
  logoutButtonText: {
    color: "#fff",
    fontSize: 16,
  },
});

export default ProfileScreen;
