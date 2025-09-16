import React from "react";
import { SafeAreaView, View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { addToCartItem } from "../Components/CartStorage";
// import Icon from 'react-native-vector-icons/Ionicons';
import Header from "../Reusable Components/header";

export default function AddCart() {

    const navigation = useNavigation();
    const route = useRoute();
    const { product } = route.params || {};

    if(!product) {
        return (
        <SafeAreaView style={[styles.container, 
            { justifyContent:"center", alignItems: "center", flex: 1 }]}>
            <Text style={styles.error}>No Product Data Received</Text>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.customButton}>
              <Text style={styles.buttonText}>Go Back</Text>
            </TouchableOpacity>
          </SafeAreaView>
        )
    }


    return (
        <SafeAreaView style={styles.headcontainer}>

            <Header 
                title={product.productname}
                showBack={true}
                onbackPress={() => navigation.goBack()}
                showHome={true}
                onHomePress={() => navigation.navigate("MainDrawer")}
            />

            <View style={styles.container}>
                <Image source={product.Image} style={styles.image}/>
                <Text style={styles.name}>{product.productname}</Text>
                <Text style={styles.price}>Price: ₹{product.productprice}</Text>
                <Text style={styles.color}>Color: {product.productcolor}</Text>
            
                <Text style={styles.rating}>Rating: {product.productrating} ⭐</Text>
                <Text style={styles.review}>Review: {product.productreview}</Text>
                <Text style={styles.desc}>{product.productdescription}</Text>

                <View style={{ height: 1, backgroundColor: '#ccc', marginVertical: 12 }} />

                {/* 
                    <TouchableOpacity
                    // style={styles.customButton}
                        onPress={ async () => {
                        await addToCartItem(product);
                        navigation.navigate("Cart");
                        }}
                        >
            
                            <Icon name="" size={24} color="#333" style={styles.Icon}/>
            
                    </TouchableOpacity>
                */}

                <TouchableOpacity
                    style={styles.customButton}
                    onPress={ async () => {
                        // await addToCartItem(product);
                        // // navigation.navigate("MyCart");
                        try{
                            await addToCartItem({...product,
                                productid: product.productname,
                                quantity: 1});
                            navigation.navigate("MyCart");
                        }
                        catch(error){
                            Alert.alert("error", "Failed to add to cart");
                        } 
                    }}
                    >
                    <Text style={styles.buttonText}>Add to Cart</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.customButton, { backgroundColor: "#008CBA" }]}
                    onPress={() => navigation.navigate("BuyNow", { itemsToBuy: [product] })}
                    >   
                    <Text style={styles.buttonText}>Buy Now</Text>
                </TouchableOpacity>

            </View>

        </SafeAreaView>
        
    );
}

const styles = StyleSheet.create({
    headcontainer:{
        flex: 1,
        backgroundColor: "#fff",
    },
    container: {
        // flex: 1,
        // backgroundColor: "#fff",
        padding: 16,
        justifyContent: "flex-start"
    },
    image: {
        width: "100%",
        height: 200,
        resizeMode: "contain",
        marginBottom: 10,
    },
    name: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 10,
    },
    price: {
        fontSize: 20,
        color: "green",
        marginBottom: 5,
    },
    color: {
        fontSize: 16,
        marginVertical: 5,
        fontFamily: "arial",
        fontWeight: "bold",
    },
    desc: {
        fontSize: 16,
        marginBottom: 5,
        fontFamily: "arial",
        fontWeight: "bold",
    },
    error: {
        fontSize: 18,
        color: "red",
        textAlign: "center",
    },
    customButton: {
        backgroundColor: "#034ef7",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
        marginTop: 10,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center",
    },
    rating: {
        fontSize: 16,
        color: "#333",
        marginBottom: 5,
      },
      review: {
        fontSize: 16,
        color: "#333",
        marginBottom: 10,
      },      
})