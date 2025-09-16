import React, {useContext} from "react";
import { View, Text, StyleSheet, Switch} from "react-native";
import { ThemeContext } from "../../../AuthApp/Src/Screens/Theme/ThemeContext";

const SettingScreen = () => {

    const { isDarkmode, toggleTheme, colors} = useContext(ThemeContext);

    return (
        <View style={[styles.container, {backgroundColor: colors.background}]}>
            <Text style={[styles.text, {color: colors.text}]}>Setting Screen is here....</Text>

            <View style= {styles.togglecontainer}>
                <Text style={[styles.text, {color: colors.text}]}>Dark Mode</Text>

                <Switch 
                    value={isDarkmode}
                    onValueChange={toggleTheme}
                />
            </View>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    text: {
        fontSize: 22
    },
    togglecontainer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 20
    }
});

export default SettingScreen;