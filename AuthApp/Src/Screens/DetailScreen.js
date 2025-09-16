import React from "react";
import { SafeAreaView, View, Text, Linking, Image, ScrollView, Button, StyleSheet, TouchableOpacity } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import Icon from 'react-native-vector-icons/Ionicons';
import { addToCartItem } from "../Components/CartStorage";
import Header from "../Reusable Components/header";

const allProducts = [
  {
    productid: 1,
    company: "Apple",
    productname: "Iphone 14",
    Image: require("../../../AuthApp/Assets/Products/iphone14.png"),
    productprice: 51999 ,
    productdescription: "The iPhone 14, released in September 2022, is part of Apple's 16th generation of smartphones. It maintains a similar design to the iPhone 13 but introduces several internal improvements and safety-focused features.",
    productrating: 4.5,
    productreview: "Good",
    productcolor: "Black",
    Linking: "https://www.apple.com/in/iphone-14/" 
    },
    {
     productid: 1,
     company: "Apple",
     productname: "Iphone 14 Pro",
     Image: require("../../../AuthApp/Assets/Products/iphone14pro.png"),
     productprice: 65999,
     productdescription: "The iPhone 14 Pro, released in September 2022, is Apple's premium smartphone that introduced several major design and performance upgrades",
     productrating: 4.7,
     productreview: "Good",
     productcolor: "Black",
     Linking: "https://www.apple.com/in/iphone-14-pro/"
    },
    {
        productid: 1,
        company: "Apple",
        productname: "Iphone 14 Pro Max",
        Image: require("../../../AuthApp/Assets/Products/14promax.png"),
        productprice: 79999,
        productdescription: "The iPhone 14 Pro Max, released in September 2022, is the largest and most feature-rich iPhone of the 14 series, offering top-tier performance, camera capabilities, and battery life in a sleek, premium design",
        productrating: 4.8,
        productreview: "Good",
        productcolor: "Black",
        Linking: "https://www.apple.com/in/iphone-14-pro/" 
    },
    {
        productid: 1,
        company: "Apple",
        productname: "Iphone 15",
        Image: require("../../../AuthApp/Assets/Products/iphone15.png"),
        productprice: 63999,
        productdescription: "Experience innovation in your hands. The iPhone 15 brings powerful features, elegant design, and intelligent performance to your daily life. With a stunning 6.1-inch Super Retina XDR display, the new Dynamic Island feature, and the ultra-fast A16 Bionic chip, the iPhone 15 delivers fluid multitasking, vivid visuals, and all-day efficiency, all in a sleek and sleek design. Capture life in detail with a 48MP main camera, enabling high-resolution photos and true-to-life portraits — even in low light. Stay connected and future-ready with USB-C charging, 5G connectivity, and satellite emergency SOS support.",
        productrating: 4.5,
        productreview: "Good",
        productcolor: "Black",
        Linking: "https://www.apple.com/in/iphone-14-pro/" 
    },
    {
      productid: 1,
      company: "Apple",
      productname: "Iphone 15 Pro",
      Image: require("../../../AuthApp/Assets/Products/iphone-15-pro.png"),
      productprice: 85999,
      productdescription: "Experience next-level performance with the iPhone 15 Pro. Powered by the ultra-fast A17 Pro chip and featuring a stunning 6.1-inch Super Retina XDR display, it delivers exceptional speed and visuals. Capture pro-quality photos and videos with the advanced triple-camera system, including a 5x telephoto zoom. Built with aerospace-grade titanium for lightweight durability, the iPhone 15 Pro supports USB-C charging and 5G connectivity for a seamless, future-ready experience.",
      productrating: 4.7,
      productreview: "Good",
      productcolor: "Black",
      Linking: "https://www.apple.com/in/iphone-14-pro/" 
    },
    {
      productid: 1,
      company: "Apple",
      productname: "Iphone 15 Pro Max",
      Image: require("../../../AuthApp/Assets/Products/iPhone-15-Pro-max.png"),
      productprice: 150999,
      productdescription: "The iPhone 15 Pro Max combines ultimate power and size with the A17 Pro chip and a vibrant 6.7-inch Super Retina XDR display. Capture stunning details with the advanced triple-camera system, featuring a 5x telephoto zoom for incredible close-ups. Crafted with lightweight titanium and USB-C support, it’s designed for pro-level performance and all-day battery life.",
      productrating: 4.9,
      productreview: "Good",
      productcolor: "Black",
      Linking: "https://www.apple.com/in/iphone-14-pro/" 
    },
    {
      productid: 1,
      company: "Apple",
      productname: "Iphone 16 Pro",
      Image: require("../../../AuthApp/Assets/Products/iphone16.png"),
      productprice: 120999,
      productdescription: "The iPhone 16 Pro  combines ultimate power and size with the A17 Pro chip and a vibrant 6.7-inch Super Retina XDR display. Capture stunning details with the advanced triple-camera system, featuring a 5x telephoto zoom for incredible close-ups. Crafted with lightweight titanium and USB-C support, it’s designed for pro-level performance and all-day battery life.",
      productrating: 4.9,
      productreview: "Good",
      productcolor: "Black",
      Linking: "https://www.apple.com/in/iphone-14-pro/" 
    },
    {
      productid: 1,
      company: "Apple",
      productname: "Iphone 16 Pro Max",
      Image: require("../../../AuthApp/Assets/Products/16promax.png"),
      productprice: 150999,
      productdescription: "The iPhone 16 Pro Max  combines ultimate power and size with the A17 Pro chip and a vibrant 6.7-inch Super Retina XDR display. Capture stunning details with the advanced triple-camera system, featuring a 5x telephoto zoom for incredible close-ups. Crafted with lightweight titanium and USB-C support, it’s designed for pro-level performance and all-day battery life.",
      productrating: 5,
      productreview: "Good",
      productcolor: "Black",
      Linking: "https://www.apple.com/in/iphone-14-pro/" 
    },
    {
      productid: 2,
      company: "Samsung",
      productname: "Samsung Galaxy A16 5G",
      Image: require("../../../AuthApp/Assets/Products/GalaxyA7.png"),
      productprice: 20499,
      productdescription: "Ranked #5 globally in Q1 2025, this mid-range 5G model stands out for its affordability and strong sales momentum.",
      productrating: 4.1,
      productreview: "Good",
      productcolor: "All Colors",
      Linking: "https://www.samsung.com/in/smartphones/galaxy-a/" 
    },
    {
      productid: 2,
      company: "Samsung",
      productname: "Samsung Galaxy A06 5G ",
      Image: require("../../../AuthApp/Assets/Products/GalaxyA06.png"),
      productprice: 15499,
      productdescription: "Secured the #6 spot globally (and a leading 4G version also sold strongly), this mid-range 5G model stands out for its affordability and strong sales momentum.",
      productrating: 4.3,
      productreview: "Good",
      productcolor: "All Colors",
      Linking: "https://www.samsung.com/in/smartphones/galaxy-a/" 
    },
    {
      productid: 2,
      company: "Samsung",
      productname: "Samsung Galaxy S25 Ultra 5G",
      Image: require("../../../AuthApp/Assets/Products/Samsung-Galaxy-S25-Ultra-colors.png"),
      productprice: 129999,
      productdescription: "The only Samsung flagship in the top 10, ranking #7 worldwide; particularly popular in Europe and South Korea",
      productrating: 4.8,
      productreview: "Good",
      productcolor: "All Colors",
      Linking: "https://www.samsung.com/in/smartphones/galaxy-a/" 
    },
    {
      productid: 2,
      company: "Samsung",
      productname: "Samsung Galaxy A55 5G ",
      Image: require("../../../AuthApp/Assets/Products/GalaxyA55.png"),
      productprice: 27999,
      productdescription: " Achieved a solid #9 ranking globally, showcasing Samsung’s mid‑range success ",
      productrating: 4.4,
      productreview: "Good",
      productcolor: "All Colors",
      Linking: "https://www.samsung.com/in/smartphones/galaxy-a/" 
    },
    {
      productid: 3,
      company: "Oppo",
      productname: "Oppo Reno13 Pro 5G",
      Image: require("../../../AuthApp/Assets/Products/Reno13Pro.png"),
      productprice: 49999,
      productdescription: "A top mid-range favorite: MediaTek Dimensity 8350, 12 GB RAM, 256 GB storage, 6.83″ AMOLED 120 Hz display, 5800 mAh battery with 80 W charging. Highly rated for its sleek design and strong camera performance—making it one of Oppo’s best sellers in the Reno line.",
      productrating: 4.8,
      productreview: "Good",
      productcolor: "All Colors",
      Linking: "https://www.oppo.com/in/smartphones/?tab=reno-series" 
    },
    {
        productid: 3,
        company: "Oppo",
        productname: "Oppo F29 5G",
        Image: require("../../../AuthApp/Assets/Products/Oppo-F29-5G-A.png"),
        productprice: 28999,
        productdescription: "A budget‑friendly 5G champ: Snapdragon 6 Gen 1, 8 GB + 128 GB, 6.7″ AMOLED, 6500 mAh battery. Ranked high among popular Oppo models by Beebom.",
        productrating: 4.5,
        productreview: "Good",
        productcolor: "All Colors",
        Linking: "https://www.oppo.com/in/smartphones/?tab=reno-series" 
    },
    {
      productid: 3,
      company: "Oppo",
      productname: "Oppo A3 5G",
      Image: require("../../../AuthApp/Assets/Products/A35G.png"),
      productprice: 28999,
      productdescription: "Affordable entry-level 5G: MediaTek Dimensity 6300, 6 GB + 128 GB, 6.67″ IPS LCD display, 5100 mAh battery. Also featured in Beebom’s list of popular Oppo phones.",
      productrating: 4.9,
      productreview: "Good",
      productcolor: "All Colors",
      Linking: "https://www.oppo.com/in/smartphones/?tab=reno-series" 
    }
];

const DetailScreen = () => {

    const route = useRoute();
    const navigation = useNavigation();
    // const productId = route.params.id;
    const company = route.params.phones.company;

    // const filteredProduct = allProducts.filter((product) => product.company === company);
    const filteredProduct = allProducts.filter(
      (product) => product.company.toLowerCase() === company.toLowerCase()
    );
    

    if (filteredProduct.length === 0) {
        return (
            <View style={styles.container}>
                <Text style={styles.text}>No Product Found for {company}.</Text>
            </View>
        )
    }


    return (

      <SafeAreaView style={{flex: 1}}>

          <Header 
              title={company}
              showBack={true}
              onbackPress={() => navigation.navigate("MainDrawer")}
              showHome={true}
              onHomePress={() => navigation.navigate("MainDrawer")}
          />

          <ScrollView style={styles.container}>
            {filteredProduct.map((product, index) =>(
                 <View key={index} style={styles.card}>

                    <TouchableOpacity 
                      style={styles.likes}
                      onPress= { async () => {
                         await addToCartItem(product);
                         navigation.navigate("Cart");
                      }}
                     >
                        <Icon name="heart-outline" size={30} color="#333" style={styles.Icon}/>
                    </TouchableOpacity>

                    <Image style={styles.image} source={product.Image}/>
                    <Text style={styles.title}>{product.productname}</Text>
                    <Text style={styles.price}>₹{product.productprice}</Text>
                    <Text style={styles.description}>{product.productdescription}</Text>
                    <Text>⭐ {product.productrating}</Text>
                    {/* <Text>Reviews: {product.productreview}</Text> */}
                    <Text style={styles.color}>Color: {product.productcolor}</Text>

                    <TouchableOpacity style={styles.button} onPress={() => Linking.openURL(product.Linking)}>
                     <Text style={styles.buttonText}>For More Details Click Here</Text>
                    </TouchableOpacity>
                    {/* <Button
                      title="Add to Cart"
                      onPress={() => navigation.navigate("AddCart", {product})}
                    />  */}

                    <TouchableOpacity style={styles.Addbutton} onPress={() => navigation.navigate("AddCart", {product})}>
                      <Text style={styles.AddbuttonText}>Add to Cart</Text>
                    </TouchableOpacity>

                    {/* <Button
                      title="Buy Now"
                      onPress={() => navigation.navigate("AddCart", {product})}
                    /> */}
             </View>
          ))}   
            {/* <Text>Detail Screen</Text> */}
        </ScrollView>

      </SafeAreaView>   
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: "#f8f8f8",
        // flex: 1,
      },
      card: {
        backgroundColor: "#FFFFFF",
        padding: 16,
        borderRadius: 10,
        marginBottom: 20,
        elevation: 2,
      },
      image: {
        width: "90%",
        height: 200,
        resizeMode: "contain",
        marginBottom: 10,
        zIndex: -1,
        borderRadius: 15,
      },
      title: {
        fontSize: 22,
        fontWeight: "bold",
      },
      price: {
        fontSize: 18,
        color: "green",
        marginVertical: 5,
      },
      description: {
        fontSize: 16,
        marginVertical: 5,
      },
      noProductText: {
        fontSize: 10,
        textAlign: "center",
        marginTop: 50,
      },
      color:{
        fontSize: 14,
        marginTop: 4,
        color: "#555",
      },
      button: {
        marginTop: 10,
        paddingVertical: 10,
        alignItems: "center",
      },
      buttonText: {
        fontSize: 15,
        color: "#007AFF",
        textDecorationLine: "underline",
      },
      Icon:{
        // left: 300,
        position: "absolute",
        top: 10,
        right: -5,
        zIndex: 1,
      },
      Addbutton:{
        marginTop: 10,
        backgroundColor: "#034ef7",
        padding: 12,
        borderRadius: 6,
        alignItems: "center",
      },
      AddbuttonText:{
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
      }
})

export default DetailScreen;