import React, { useState, useContext } from 'react';
import { SafeAreaView, View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { setUser } from '../../../AuthApp/Src/redux/Slice/userSlice';
import { useNavigation } from '@react-navigation/native';
import Header from '../Reusable Components/header';

//theme
import { ThemeContext } from '../../../AuthApp/Src/Screens/Theme/ThemeContext';

const EditProfileScreen = () => {
  const user = useSelector((state) => state.user.user);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  const dispatch = useDispatch();
  const navigation = useNavigation();

  const colors = useContext(ThemeContext);

  const handleSave = () => {
    if (!name || !email) {
      Alert.alert('Validation Error', 'Please fill out all fields.');
      return;
    }

    // Simulate save (you can later connect to API)
    const updatedUser = {
      ...user,
      name,
      email,
    };

    dispatch(setUser(updatedUser));
    Alert.alert('Success', 'Profile updated successfully');
    navigation.goBack(); // Return to Profile screen
  };

  return (

    <SafeAreaView >

      <Header
        title="My E-Commerce App"
        showBack={true}
        onbackPress={() => navigation.navigate("Profile")}
      />

      <View style={styles.container}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            style={styles.input}
            placeholder="Enter full name"
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            placeholder="Enter email"
            keyboardType="email-address"
          />

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
      </View>
    </SafeAreaView>
    
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
    fontSize: 18,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 18,
    marginTop: 20,
    fontWeight: '600',
    color: '#333',
  },
  saveButton: {
    backgroundColor: '#034ef7',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 30,
    alignItems: 'center',
    elevation: 2,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },  
});
