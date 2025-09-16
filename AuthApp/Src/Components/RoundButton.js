import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";

const RoundButton = ({onPress, title, image}) => {
    return(
       <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
            <View >
                <Image source={image} style={{width: 50, height: 50}}/>
                <Text>{title}</Text>
            </View>
       </TouchableOpacity>      
    )
};

export default RoundButton