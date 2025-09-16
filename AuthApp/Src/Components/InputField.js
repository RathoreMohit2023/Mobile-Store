import React from "react";
import { View,  TextInput, StyleSheet, TouchableOpacity } from "react-native";
import  Ionicons  from 'react-native-vector-icons/Ionicons';

 const InputField =({
     placeholder,
     keyboardType,
     secureTextEntry,
     value,
     onChangeText,
     rightIcon,
     onRightIconPress,
    }) => {
    return (
        <View style={styles.container}>
            <TextInput
             style={styles.Input}
             placeholder={placeholder}
             keyboardType={keyboardType}
             secureTextEntry={secureTextEntry} 
             value={value}
             onChangeText={onChangeText}
             placeholderTextColor= "#999"         
             />

             {rightIcon && (
                <TouchableOpacity onPress={onRightIconPress} style={styles.Icon}>
                    <Ionicons name={rightIcon} size={24} color="#333" />
                </TouchableOpacity>
             )}
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flexDirection: "row",
        alignItems: "center",
        borderBottomColor: "#000000",
        borderBottomWidth: 1,
        marginBottom: 15,
    },
    Input:{
        flex: 1,
        fontSize: 20,
        color: "#333",
        height: 50,
    },
    Icon: {
        paddingLeft: 10,
    }
})

export default InputField;