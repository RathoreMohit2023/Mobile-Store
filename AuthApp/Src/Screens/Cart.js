import React, { useState, useEffect} from "react";
import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity } from "react-native";
import { useRoute } from "@react-navigation/native";
import { getCartItems } from "../Components/CartStorage";
import { clearCart } from "../Components/CartStorage";
import { removeFromCart } from "../Components/CartStorage";
import Icon from 'react-native-vector-icons/Ionicons';
import Header from "../Reusable Components/header";

export default function Cart({navigation}) {

    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
       const fetchcartItem = async () => {
        const cartItems = await getCartItems();
        setCartItems(cartItems);
       }
       const unsubscribe = navigation.addListener("focus", fetchcartItem);
       return unsubscribe;
    }, [navigation]);

    const route = useRoute();
    // const { product } = route.params?.product;
    const { product } = route.params || {};

    const  cartItem = product ? [product] : [];

    return (
        <View style={styles.container}>
            <Header
                title="Wishlist"
                showBack={true}
                showcart={true}
                onbackPress={() => navigation.navigate("MainDrawer")}
                oncartPress={() => navigation.navigate("My Orders")}
            />
            {/* <Text style={styles.text}>Your Cart</Text> */}

            {cartItems.length > 0 ? (

                    <FlatList 
                        data={cartItems}
                        keyExtractor={ (item) => item.productid.toString() }
                        renderItem={({item}) => (
                        <View style={styles.card}>
                            <Image style={styles.image} source={item.Image}/>
                            <Text style={styles.title}>{item.productname}</Text>
                            <Text style={styles.price}>₹{item.productprice}</Text>

                            <TouchableOpacity
                                style={styles.Trashbutton}
                                onPress={async () => {
                                await removeFromCart(item.productid);
                                const updatedcart = await getCartItems();
                                setCartItems(updatedcart);
                                navigation.navigate("MainDrawer");
                             }}>
                                {/* <Text style={styles.buttonText}>Remove Cart</Text>*/}
                                <Icon name="trash-bin" size={24} color="red" />
    
                             </TouchableOpacity>
                        </View>
                        )}
                     /> 
            ) : (
                <Text style={styles.emptyText}>Your cart is empty</Text>
            )}
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: "red" }]}
                    onPress={async () => {
                        await clearCart();
                        setCartItems([]);
                        navigation.navigate("MainDrawer");
                    }}
                >
                    <Text style={styles.buttonText}>Clear Cart</Text>

                </TouchableOpacity>

            <TouchableOpacity 
                style={styles.button}
                onPress={() => navigation.navigate("MainDrawer")} >
                <Text style={styles.buttonText}>Continue Shoping</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        padding: 16,
    },
    text: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 16,
    },
    card: {
        // flexDirection: "row",
        // alignItems: "center",
        backgroundColor: "#f9f9f9",
        borderRadius: 8,
        // padding: 10,
        marginBottom: 10,
        elevation: 2,
    },
    image: {
        width: 100,
        height: 100,
        resizeMode: "contain",
        borderRadius: 4,
        marginRight: 10,
    },
    details: {
        flex: 1,
    },
    title: {
        fontSize: 18,
        fontWeight: "600",
        marginRight: 8,
    },
    price: {
        fontSize: 16,
        color: "green",
        marginTop: 4,
    },
    empty: {
        fontSize: 16,
        color: "gray",
        marginTop: 20,
    },
    button:{
        alignItems: 'center',
        padding: 10,
        backgroundColor: "#034ef7",
        borderRadius: 10,
        margin: 20
    },
    buttonText:{
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center",
    },
    Trashbutton: {
        padding: 8,
        marginLeft: 'auto',
    },
});