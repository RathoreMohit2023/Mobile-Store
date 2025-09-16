import React, { useEffect } from "react";
import { SafeAreaView, View, StyleSheet, TouchableOpacity, Text, ScrollView} from "react-native";
import * as Animatable from "react-native-animatable";
import { useRoute, useNavigation } from "@react-navigation/native";
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from "@react-native-async-storage/async-storage";
import Header from "../Reusable Components/header";

const OrderSuccess = () => {

    const navigation = useNavigation();
    const Route = useRoute();
    const { itemsToBuy, userDetails, paymentMethod } = Route.params || {};
    console.log(itemsToBuy, "items to order buy");
    

    const SaveOrderToStorage = async () => {
        try{
            const existingOrders = await AsyncStorage.getItem("orders");
            const parseOrders = existingOrders ? JSON.parse(existingOrders) : [];

            const newOrder = {
                items: itemsToBuy,
                paymentMethod,
                userDetails,
                // status: "Success",
                orderDate: new Date().toISOString(),
            }

            parseOrders.push(newOrder);
            await AsyncStorage.setItem("orders", JSON.stringify(parseOrders));
        }
        catch(error){
            console.error("Failed To Save Order", error);
        }
    }

    useEffect(() => {
        if(itemsToBuy&&paymentMethod){
            SaveOrderToStorage();
        }
    }, []);


    return (

        <SafeAreaView style={styles.container}>

            <Header 
                title="Order Success"
                showBack={true}
                onbackPress={() => navigation.goBack()}
                showHome={true}
                onHomePress={() => navigation.navigate("MainDrawer")}
            />

            <ScrollView style={styles.hecontainer}>
                {/* <Animatable.Text animation="bounceIn" style={styles.text}> 🎉 Your Order has been Placed Successfully!  
                </Animatable.Text> */}
                <Animatable.View animation={'zoomIn'} style={styles.card}/>
                 <Animatable.Image 
                    animation={'bounceIn'}  
                    source={require('../../../AuthApp/Assets/success.png')}
                    style={styles.image} 
                />

                <Text style={styles.title}>Order Placed Successfully!</Text>
                <Text style={styles.subtitle}>Thankyou for your purchase 🎉</Text>

                <View style={styles.DetailBox}>
                  <Text style={styles.detaillable}>Product:</Text>
                  {itemsToBuy && itemsToBuy.length > 0 ? (
                      itemsToBuy.map((item, index) => (
                          <Text key={index} style={styles.detailValue}>
                              {item.productname} * {item.quantity}
                          </Text>
                      ))
                  ):(
                      <Text style={styles.detailValue}>No Product Found</Text>
                  )}

                  <Text style={styles.detaillable}>Payment Method:
                    </Text>
                  <Text style={styles.detailValue}>{paymentMethod || "N/A"}</Text>
                </View>

                <TouchableOpacity 
                    style={styles.PrimaryButton}
                    onPress={() => navigation.navigate("MainDrawer")}
                    >
                    <Text style={styles.btntext}>Continue Shopping</Text>  
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate("My Orders")} style={styles.SecondaryButton}>
                    <Icon name="cart-outline" size={26} color="#333" style={styles.Icon}/>
                    <Text style={styles.linetext} >View My Orders </Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>            
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F4F8FB",
        // justifyContent: "center",
        // alignItems: "center",
        paddingHorizontal: 20,
    },  
    card: {
        backgroundColor: "#fff",
        borderRadius: 15,
        padding: 24,
        width: '100%',
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    image:{
        width: 300,
        height: 100,
        margin: 20,
        resizeMode: "contain",
    },
    title:{
        fontSize: 26,
        fontWeight: "bold",
        color: "green",
        textAlign: "center",
    },
    subtitle:{
        fontSize: 20,
        fontWeight: "500",
        color: "#555",
        marginTop: 6,
        textAlign: "center",
    },
    DetailBox:{
        marginVertical: 20,
        width: "100%",
        backgroundColor: "#F1F5F9",
        padding: 12,
        borderRadius: 8,
    },
    detaillable:{
        fontSize: 18,
        color: "#888",
    },
    detailValue:{
        fontSize: 20,
        fontWeight: "600",
        color: "#333",
        marginBottom: 8,
    },
    PrimaryButton:{
        backgroundColor: "#034ef7",
        paddingVertical: 14,
        paddingHorizontal: 30,
        borderRadius: 8,
        marginTop: 10,
        width: "100%",
    },
    btntext:{
        color: "#fff",
        textAlign: "center",
        fontSize: 18,
        fontWeight: "bold",
    },
    SecondaryButton:{
        flexDirection: "row",
        alignItems: "center",
        marginTop: 25,
    },
    linetext:{  
        fontSize: 16,
        color: "#034ef7",
        fontWeight: "500",},
    Icon:{
        marginRight: 8,
    },
})


export default OrderSuccess;