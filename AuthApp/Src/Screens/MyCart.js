import React, { useState, useEffect} from "react";
import { 
    View, 
    Text,
    SafeAreaView,
    StyleSheet,
    FlatList,
    Image,
    TouchableOpacity } from "react-native";

import Header from "../Reusable Components/header";
import { useNavigation } from "@react-navigation/native";
import { getCartItems, updateCartItemQuantity, removeFromCart } from "../Components/CartStorage";

const MyCart = () => {

    const [cartItem, setCartItem] = useState([]);
    console.log(cartItem, 'cartItem recived');
    
    const navigation = useNavigation();
    // const route = useRoute();
    // const { product } = route.params || {};
    // console.log(product, 'Multiple data recived');
    

    useEffect(() => {
        fetchCartItems();
    }, []);

    const fetchCartItems = async () => {
        const items = await getCartItems();
        setCartItem(items);
    }

    const changeQuantity = async (item, delta) => {
        const newqty = item.quantity + delta;
        if (newqty < 1) return;
        await updateCartItemQuantity(item.productid, newqty);
        fetchCartItems();
    }

    const removeItem = async (index) => {
        await removeFromCart(index);
        fetchCartItems();
    }

    const subTotal = cartItem.reduce((sum, i) => sum + (i.productprice * i. quantity), 0);

    const renderItem = ({item, index}) => (
        <View style={styles.itemRow}>
            <Image source={item.Image} style={styles.itemImage} />
            <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.productname}</Text>
                <Text style={styles.itemPrice}>₹ {(item.productprice * item.quantity).toFixed(2)}</Text>
                <View style={styles.quantityContainer}>
                    <TouchableOpacity onPress={() => changeQuantity(item, -1)} style={styles.quantityButton}>
                        <Text style={styles.quantitytxt}>-</Text>
                    </TouchableOpacity>
                        <Text style={styles.quantitytxt}>{item.quantity}</Text>
                    <TouchableOpacity onPress={() => changeQuantity(item, +1)} style={styles.quantityButton}>
                        <Text style={styles.quantitytxt}>+</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={() => removeItem(index)} style={styles.removeButton}>
                    <Text style={styles.removeButtonText}>Remove</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    if (cartItem.length === 0) {
        return (
          <SafeAreaView style={styles.emptyContainer}>
            <Header title="My Cart" showBack onbackPress={() => navigation.goBack()} />
            <Text style={styles.emptyText}>Your cart is empty.</Text>
          </SafeAreaView>
        );
      }
       
    return (
        <SafeAreaView  style={{flex: 1}}>
            <Header 
                title="My Cart"
                showBack={true}
                onbackPress={() => navigation.goBack()}
                showHome={true}
                onHomePress={() => navigation.navigate("MainDrawer")}
            />

            <FlatList 
                data={cartItem}
                renderItem={renderItem}
                keyExtractor={(i, index) => i.productid?.toString() || index.toString()}
                contentContainerStyle={{paddingBottom: 120}}
                />

            <View style={styles.footer}>
                <Text style={styles.subTotal}>Subtotal: ₹ {subTotal}</Text>

                <TouchableOpacity style={styles.checkoutButton}
                    onPress={() => navigation.navigate("BuyNow", {itemsToBuy: cartItem })
                }
                >
                    <Text style={styles.checkoutButtonText} disabled={cartItem.length === 0}>Place Order</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default MyCart;


const styles = StyleSheet.create({
    itemRow:{
        flexDirection: "row",
        padding: 10,
        borderBottomWidth: 1,
        borderColor: "#ccc",
    },
    itemImage:{
        width: 80,
        height: 80,
        marginRight: 10,
    },
    itemInfo:{
        flex: 1,
        justifyContent: "center",
    },
    itemName:{
        fontSize: 16,
        fontWeight: "bold"
    },
    itemPrice:{
        fontSize: 14,
        color: "green",
        marginVertical: 4,
    },
    quantityContainer:{
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 4,
    },
    quantityButton:{
        backgroundColor: "#ddd",
        padding: 6,
        marginHorizontal: 8,
        borderRadius: 4,
    },
    quantitytxt:{
        fontSize: 20,
    },
    removeButton:{
        marginTop: 8,
    },
    removeButtonText:{
        color: "red",
        fontSize: 16,
    },
    emptyContainer:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    emptyText:{
        fontSize: 18,
        color: "gray",
    },
    footer:{
        padding: 16,
        borderTopWidth: 1,
        borderColor: "#ccc",
        backgroundColor: "#fff",
    },
    subTotal:{
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 12,
    },
    checkoutButton:{
        backgroundColor: "#034ef7",
        padding: 12,
        borderRadius: 5,
    },
    checkoutButtonText:{  
        color: "#fff",
        fontSize: 16,
        textAlign: "center",
    },
})