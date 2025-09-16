import React from "react";
import { View ,TouchableOpacity, Text, StyleSheet } from "react-native";

const CustomButton = ({
    onPress, 
    title, 
    border = false,
    backgroundColor= "#034ef7",
    textColor= "#ffffff",
    borderColor= "#034ef7",
    width = 200,
    height= 48,
    fontSize= 16,
    borderRadius = 25,
    style = {},
    textStyle = {}}) => {

    return (
        <TouchableOpacity onPress={() => onPress()} activeOpacity={0.8}>
        <View style={[Styles.Button, {
            backgroundColor: border ? "transparent" : backgroundColor,
            borderColor: borderColor,
            borderWidth: border ? 2 : 0,
            width: width,
            height: height,
            borderRadius: borderRadius,
        },
            style,
        ]}>
            <Text style={[Styles.ButtonText, {
                color: border ? borderColor : textColor,
                fontSize: fontSize,
            },
                textStyle,
            ]}>{title}</Text>
        </View>
        </TouchableOpacity>
    )
   
}

const Styles = StyleSheet.create({
    Button: {
        alignItems: "center",
        // backgroundColor: "#034ef7",
        // padding: 10,
        // paddingHorizontal: 10,
        // paddingVertical: 10,
        // borderRadius: 20,
        // width: 120,
        // marginTop: 16,
        // borderColor: "black",
        // borderWidth:  1
        justifyContent: "center",
        margin: 16,
    },
    ButtonText: {
        // color: "black", 
        fontWeight: "bold",
        textAlign: "center",
    }
})


export default CustomButton