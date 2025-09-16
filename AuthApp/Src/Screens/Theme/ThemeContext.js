import React, { createContext, useState} from "react";
import { DarkTheme as NavigationDark, DefaultTheme as Navigationlight  } from "@react-navigation/native";

export const ThemeContext = createContext();

export const ThemeProvider = ({children}) => {
    const [isDarkmode, setIsDarkmode] = useState(false);

    const toggleTheme = () => 
        setIsDarkmode(!isDarkmode);
    // const theme = {
    //     isDarkmode,
    //     toggleTheme,
    //     colors: isDarkmode ? {
    //         background: '#000',
    //         text: '#fff'
    //     } : {
    //         background: '#fff',
    //         text: '#000'
    //     }
    // }

    const colors = isDarkmode ? NavigationDark.colors : Navigationlight.colors;

    return (
        <ThemeContext.Provider value={{toggleTheme, colors, isDarkmode }}>
            {children}
        </ThemeContext.Provider>
    )
}
