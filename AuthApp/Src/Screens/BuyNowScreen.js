import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, TextInput, TouchableOpacity, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import Header from '../Reusable Components/header';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function BuyNowScreen() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    zip: '',
    city: '',
    state: '',
    country: '',
  })

  const [savedInfo, setSavedInfo] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [errorMessage, setErrorMessage] = useState({});

  const navigation = useNavigation();  
  const Route = useRoute();
//   const { product, cartItem } = Route.params || {};
//   console.log(product, 'item recived from simple product screen');
//   console.log(cartItem, 'item recived from cart screen');
  
//   const itemsToBuy = (product ? [product] : cartItem || []);
//   console.log(itemsToBuy, "data recived from both screens");
  
const { itemsToBuy } = Route.params || {};
console.log(itemsToBuy, "data recived from both screens");


  if (itemsToBuy.length === 0) {
    return Alert.alert("Error", "No items to purchase.");
  }
  

  useEffect(() => {
      const loadUserInfo = async () => {
        const data = await AsyncStorage.getItem('userDetails');
        if(data){
            setSavedInfo(JSON.parse(data));
            setForm(JSON.parse(data));
        }
      }

      loadUserInfo();
  }, []);

  const validate = () => {
    const newErrorMessage = {};

    if (!form.name.trim()) newErrorMessage.name = 'Name is required';
    if (!form.email.trim()) {
        newErrorMessage.email = 'Email is required';
     }else if (!/^\S+@\S+\.\S+$/.test(form.email)){
        newErrorMessage.email = 'Email is invalid';
    }

    if(!form.phone.trim()){
        newErrorMessage.phone = 'Phone number is required';
    }else if(!/^\d{10,15}$/.test(form.phone)){
        newErrorMessage.phone = 'Phone number is invalid';
    }

    if(!form.address.trim())newErrorMessage.address = 'Address is required';
    if(!form.zip.trim())newErrorMessage.zip = 'Pin code is required';
    if(!form.city.trim())newErrorMessage.city = 'City is required';
    if(!form.state.trim())newErrorMessage.state = 'State is required';
    if(!form.country.trim())newErrorMessage.country = 'Country is required';

    setErrorMessage(newErrorMessage);

    return Object.keys(newErrorMessage).length === 0;
  };


  const handleChange = (field, value) => {
    setForm({
      ...form,
      [field]: value
    })
    if(errorMessage[field]){
        setErrorMessage({
            ...errorMessage,
            [field]: ''
        });
    }
  }

  const handleSubmit = async () => {
    if (validate()) {

        await AsyncStorage.setItem('userDetails', JSON.stringify(form));
        setSavedInfo(form);
        setShowForm(false);
    //   Alert.alert('success', 'Your Details are saved');
      Alert.alert("Success", "Your Details are saved. Redirecting to Payment...", [
        {
        text: "OK",
        onPress: () => navigation.navigate('PaymentIntegration', {
            itemsToBuy,
            userDetails: form
        })
        }]);
     }
  };

  return (

    <SafeAreaView style={{flex: 1}}>
        <Header
            title="My E-Commerce App"
            showBack={true}
            onbackPress={() => navigation.goBack()}
        />

        <ScrollView style={styles.container}>

            <Text style={styles.title}>Delivery Details</Text>
            {savedInfo && !showForm && (
                <View style={styles.savedInfoBox}>
                    <Text style={styles.savedInfoText}>Name: {savedInfo.name}</Text>
                    <Text style={styles.savedInfoText}>Email: {savedInfo.email}</Text>
                    <Text style={styles.savedInfoText}>Phone: {savedInfo.phone}</Text>
                    <Text style={styles.savedInfoText}>Address: {savedInfo.address}</Text>
                    <Text style={styles.savedInfoText}>City: {savedInfo.city}</Text>
                    <Text style={styles.savedInfoText}>Pincode: {savedInfo.zip}</Text>
                </View>
            )}

            <TouchableOpacity
                onPress={() => setShowForm(!showForm)}
                style={styles.toggleButton}>
                    <Text style={styles.toggleButtonText}>{showForm ? 'close Form' : '+ Edit / Add New Address'}
                    </Text>
            </TouchableOpacity>

            {showForm && (
                <>
                    {[
                        {placeholder: 'Enter Your Name', field: 'name'},
                        {placeholder: 'Enter Your Email', field: 'email', keyboardType: 'email-address'},
                        {placeholder: 'Enter Your Phone Number', field: 'phone', keyboardType: 'phone-pad'},
                        {placeholder: 'Shipping Address', field: 'address'},
                        {placeholder: 'Enter your Pincode', field: 'zip', keyboardType:'number-pad'},
                        {placeholder: 'City', field: 'city'},
                        {placeholder: 'State', field: 'state'},
                        {placeholder: 'Country', field: 'country'},
                        ].map(({placeholder, field, keyboardType}) => (
                        
                        <View style={styles.inputContainer} key={field}>
                            <TextInput 
                                placeholder={placeholder}
                                value={form[field]}
                                onChangeText={(text) => handleChange(field, text)}
                                keyboardType={keyboardType || 'default'}
                                style={styles.input}
                            />

                            {errorMessage[field] && <Text style={styles.error}>{errorMessage[field]}</Text>}
                        </View>
                      ))
                    }

                        <TouchableOpacity 
                            style={styles.button} 
                            onPress={handleSubmit}>
                                <Text style={styles.buttonText}>Saved and Proceed</Text>
                        </TouchableOpacity>
                </>
            )} 

            {!showForm && (
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => {
                        if(savedInfo){
                            navigation.navigate('PaymentIntegration', {
                                itemsToBuy,
                                userDetails: savedInfo
                            })
                        } else {
                            Alert.alert("Info Missing", "Please add your delivery details First")
                        }
                    }}
                >
                    <Text style={styles.buttonText}>Proceed to Payment</Text>
                </TouchableOpacity>
            )}
        </ScrollView>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({

    container: {
        padding: 20,
        backgroundColor: "#ffffff"
    },
    inputContainer:{
        marginBottom: 10,
    },
    title:{
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    input:{
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        fontSize: 18,
        marginBottom: 10,
        backgroundColor: "#f9f9f9",
    },
    error:{
        color: 'red',
        fontSize: 14,
        marginTop: 4
    },
    button:{
        alignItems: 'center',
        padding: 10,
        backgroundColor: "#034ef7",
        borderRadius: 10,
        marginTop: 20,
    },
    buttonText: {
        fontSize: 16,
        color: '#fff',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    savedInfoBox:{
        backgroundColor: '#f2f2f2',
        padding: 12,
        borderRadius: 10,
        marginBottom: 10,
    },
    savedInfoText: {
        fontSize: 16,
        marginBottom: 4,
    },
    toggleButton:{
        alignSelf: 'flex-start',
        marginBottom: 10,
    },
    toggleButtonText: {
        fontSize: 16,
        color: '#034ef7',
        fontWeight: 'bold',
    }
});
