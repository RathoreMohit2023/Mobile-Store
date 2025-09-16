import React, { useState, useEffect} from "react";
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Alert } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from 'react-native-vector-icons/Ionicons';


const MyOrders = () => {

    const navigation = useNavigation();
    const route = useRoute();
    const { itemsToBuy, userDetails, paymentMethod, totalAmount, paymentIntentId } = route.params || {};
    console.log(paymentIntentId, "paymentIntentId arrives here");
    
    
    const [orders, setOrders] = useState([]);

    // useLayoutEffect(() => {
    //     navigation.setOptions({
    //         headerLeft: () => (
    //             <TouchableOpacity 
    //                 onPress={() => navigation.openDrawer()}
    //             >
    //                 <Icon name="menu-outline" size={24} color="black" />
    //             </TouchableOpacity>
    //         )
    //     })
    // }, [navigation]);

    useEffect(() => {
        const loadandSavedOrders = async () => {
            try{
                const storedOrders = await AsyncStorage.getItem("orders");
                const parsedorders = storedOrders ? JSON.parse(storedOrders) : [];
                let updatedOrders = parsedorders;

                if (itemsToBuy && itemsToBuy.length > 0 && route.params?.isNewOrder) {
                    const newOrder = itemsToBuy.map(item => ({
                        ...item,
                        status: "Confirmed",
                        paymentMethod: paymentMethod || "Unknown",
                        totalAmount: totalAmount || 0,
                        userDetails: userDetails || {},
                        orderTime: new Date().toISOString(),
                    }))
                    updatedOrders = [...parsedorders, ...newOrder];
                    await AsyncStorage.setItem("orders", JSON.stringify(updatedOrders));
                    setOrders(updatedOrders);
                }
            }
            catch(error){
                console.error("Failed to load orders", error);
            }
        }

        loadandSavedOrders();

        const unsubscribe = navigation.addListener("focus", loadandSavedOrders);

        return unsubscribe;
    }, [navigation, itemsToBuy, userDetails, paymentMethod]);

    // useEffect(() => {
    //     const clearOrders = async () => {
    //         try {
    //             await AsyncStorage.removeItem("orders");
    //             console.log("Orders cleared from AsyncStorage");
    //         } catch (error) {
    //             console.error("Failed to clear orders", error);
    //         }
    //     };
    
    //     clearOrders();
    // }, []);
    

    const saveOrders = async (updatedOrders) => {
        setOrders(updatedOrders);
        await AsyncStorage.setItem("orders", JSON.stringify(updatedOrders));
    }

    const handleCancelOrder = async (index) => {
        Alert.alert(
            "Cancel Order","Are you sure you want to cancel this order?",
            [
                {text: "No",
                    style: "cancel",
                },
                {
                    text: "Yes, Cancel",
                    onPress: async () => {
                        // navigation.navigate("CancelOrders", {product:{ ...product, status: "Cancelled"}});
                        const updatedOrders = [...orders];
                        updatedOrders[index].status = "Cancelled";
                        await saveOrders(updatedOrders);
                    },
                    style: "destructive",
                }
            ]
        )
    }

    const handleDeleteOrder = (deleteIndex) => {
        Alert.alert(
            "Delete Oredr","Are you sure you want to delete this order?",
            [
                {
                    text: "No",
                    style: "cancel",
                },
                {
                    text: "Yes, Delete",
                    onPress: async () => {
                        const updatedOrders = orders.filter((_, index) => index !== deleteIndex);
                        await saveOrders(updatedOrders);
                    },
                    style: "destructive",
                }
            ]
        )
    }


    const getStatusText = (status, paymentType) => {
        if (status === "Cancelled") {return "Cancelled"};
        if (paymentType === "Stripe Card") {return "Payment Success"};
        if (paymentType === "Cash on Delivery") {return "Payment Pending"};
        return  status;
    };

    if(!itemsToBuy || itemsToBuy.length === 0) {
        return (
            <View style={styles.container}>
                <Text style={styles.error}>No Order Found</Text>
            </View>
        )
    }

    return (

        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <Text style={styles.heading}>My Orders</Text>

                <TouchableOpacity 
                    onPress={() => navigation.navigate("MainDrawer")}
                    style={styles.buttonContainer}
                >
                    <Icon name="home" size={28} color="#333" style={styles.Icon}/>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.Contain}>

                { orders.length > 0 ? (
                    orders.map((product, index) => (
                        <View key={index} style={styles.card}>
                            <TouchableOpacity
                            style={styles.deleteButton}
                            onPress={() => handleDeleteOrder(index)}
                            >
                            <Icon name="trash-outline" size={28} color="#333" style={styles.Icon}/>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => navigation.navigate("Detail", {phones: product})}
                            >
                            <Image
                            source={typeof product.Image === 'string' ? { uri: product.Image } : product.Image}
                            style={styles.image}
                            />
                        </TouchableOpacity>
        
                        <Text style={styles.name}>Name: {product. productname}</Text>
                        <Text style={styles.price}>Price: ₹{product.productprice}</Text>
                        <Text style={styles.paymentMethod}>Status: {getStatusText(product.status, product.paymentMethod)}</Text>
                        <Text style={styles.paymentMethod}>Status: {paymentMethod} </Text>
                        <Text style={styles.paymentMethod}>TransictionID: {paymentIntentId}</Text>
                    

                        <Text style={styles.usertitle}>Delivery Details</Text>

                        {orders.length > 0 && userDetails && (
                            <View style={styles.userContainer}>
                           <Text style={styles.usertxt}>Name: {userDetails.name}</Text>
                           <Text style={styles.usertxt}>Email: {userDetails.email}</Text>
                           <Text style={styles.usertxt}>Phone: {userDetails.phone}</Text>
                           <Text style={styles.usertxt}>Address: {userDetails.address}</Text>
                           <Text style={styles.usertxt}>City: {userDetails.city}</Text>
                           <Text style={styles.usertxt}>State: {userDetails.state}</Text>
                           <Text style={styles.usertxt}>Pincode: {userDetails.pincode}</Text>
                           <Text style={styles.uesrtotal}>Grand Total: ₹{totalAmount}</Text>
                       </View>
                    )}
                            {product.status !== "Cancelled" && (
                            <TouchableOpacity 
                                onPress={() => handleCancelOrder(index)}
                                style={styles.button}
                            >  
                    
                                <Text style={styles.buttontxt}>Cancel Order</Text>
                            </TouchableOpacity>
                        )} 
                    </View> 
                ))
            ) : (
                    <Text style={styles.error}>No Order Found</Text>
                )}
            </ScrollView>
        </SafeAreaView>  
    )
};

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#f2f2f2",
    },
    headerContainer:{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#fff",
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
    },
    Contain: {
        padding: 16,
    },
    heading: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#333",
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    image: {
        width: "100%",

        height: 180,
        borderRadius: 10,
        resizeMode: "contain",
        marginBottom: 12
    },
    name: {
        fontSize: 18,
        fontWeight: "600",
        color: "#333",
        marginBottom: 5
    },
    price: {
        fontSize: 16,
        color: "#4CAF50", // shade of green
        marginBottom: 4
    },
    paymentMethod: {
        fontSize: 16,
        color: "#333",
        marginBottom: 8
    },
    userContainer: {
        marginTop: 12,
        backgroundColor: "#f2f2f2",
        // padding: 12,
        paddingRight: 12,
        paddingLeft: 12,
        paddingVertical: 12,
        borderRadius: 8

    },
    usertitle:{
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        fontSize: 18,
        fontWeight: '600',
        color: '#000'
    },
    usertxt: {
        fontSize: 14,
        fontWeight: '600',
        color: '#000'
    },
    uesrtotal: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000'
    },
    button:  {
        backgroundColor: "red",
        padding: 12,
        borderRadius: 8,
        marginTop: 20,
        alignItems: "center"
    },
    deleteButton: {
        position: "absolute",
        top: 1,
        right: 1,
        zIndex: 1,
    },
    Icon:{
        // marginBottom: 10,
        color: "Red",
        // marginRight: 10,
        margin: 10,
    },
    buttontxt:{
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
    error: {
        fontSize: 16,
        color: "red",
        marginTop: 20
    },
});

export default MyOrders;

