import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';

export default function Header({
    title,
    showBack = false,
    showcart = false,
    showHome = false,
    cartCount = 0,
    onbackPress,
    oncartPress,
    onHomePress,
    rightIcon,
    onRightPress
}){
    return(
        <View style={styles.container}>
            {showBack ? (
                 <TouchableOpacity onPress={onbackPress}>
                    <Icon name="arrow-back" size={30} color="black" />
                 </TouchableOpacity>
                ) : (
                <View style={{width: 30}} />
                )
            }
                <Text style={styles.title}>{title}</Text>

                <View style={styles.rightcontainer}>
                    {rightIcon && (
                        <TouchableOpacity onPress={onRightPress}>
                            <Icon name={rightIcon} size={30} color="black" />
                        </TouchableOpacity>
                    )}

                    {showcart && (
                        <TouchableOpacity onPress={oncartPress}>
                            <Icon name="cart" size={30} color="black" />
                            {cartCount > 0 && (
                                <View style={styles.badge}>
                                    <Text style={styles.badgetext}>{cartCount}</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    )}

                    {showHome && (
                        <TouchableOpacity onPress={onHomePress}>
                            <Icon name="home" size={30} color="black" />
                        </TouchableOpacity>
                    )}
                    </View>
        </View>
    )
};

const styles = StyleSheet.create({
    container: {
        height: 80,
        backgroundColor: '#fff',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
      },
      title: {
        fontSize: 24,
        fontWeight: 'bold',
        flex: 1,
        textAlign: 'center',
      },
      rightcontainer: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      badge: {
        position: 'absolute',
        top: -6,
        right: -6,
        backgroundColor: 'red',
        borderRadius: 8,
        paddingHorizontal: 4,
        paddingVertical: 1,
      },
      badgetext: {
        color: '#fff',
        fontSize: 10,
      },
})