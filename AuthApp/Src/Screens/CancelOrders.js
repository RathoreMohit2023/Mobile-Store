import React from "react";
import { ScrollView, View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";

const CancelOrders = () => {

    const navigation = useNavigation();
    const route = useRoute();
    const { product } = route.params || {};

    if(!product) {
        return (
            <View style={styles.container}>
                <Text style={styles.error}>No Product Data Recived</Text>
            </View>
        )
    }
    return (
        <ScrollView contentContainerStyle={styles.container}>
            
            <Text style={styles.title}>Cancel Order</Text>
            
            <View style={styles.card}>
                <Image source={product.Image} style={styles.image}/>
                <Text style={styles.name}>Product Name: {product.productname}</Text>
                <Text style={styles.price}>Price: ₹{product.productprice}</Text>
            </View>

            <TouchableOpacity
                onPress={() => navigation.navigate("MainDrawer")}
                style={styles.buttonContainer}
            >
                <Text style={styles.button}>Go To Home</Text>
            </TouchableOpacity>
                
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container:{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#fff",
        padding: 20
    },
    title:{
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },
    card:{
        backgroundColor: "#fff",
        padding: 16,
        borderRadius: 8,
        marginBottom: 20,
        elevation: 2,
        alignItems: "center"
    },
    image:{
        width: 200,
        height: 200,
        resizeMode: "contain",
        marginBottom: 10
    },
    name:{
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 5
    },
    price:{
        fontSize: 16,
        color: "green",
        marginBottom: 5
    },
    buttonContainer:{
        backgroundColor: "#034ef7",
        padding: 12,
        borderRadius: 8,
        marginTop: 20
    },
    button:{
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold"
    }
})

export default CancelOrders;