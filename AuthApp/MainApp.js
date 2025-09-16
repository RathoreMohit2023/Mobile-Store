import React from "react";
import RootNavigation from "./Src/Navigation/RootNavigation";
import { Provider } from "react-redux";
import { store } from "../AuthApp/Src/redux/Store/Store";
import { ThemeProvider } from "../AuthApp/Src/Screens/Theme/ThemeContext";
import { StripeProvider } from "@stripe/stripe-react-native";
// import { GastureHandlerRootView } from "react-native-gesture-handler";


const MainApp = () => {
    return(
        // <GastureHandlerRootView style={{flex:1}}>
            <StripeProvider
                publishableKey="pk_test_51RjDtSQdg7tdVfhu5VN2uB0MLcSvRmufo9gGSzVqTnK4yxRDHw8SAxMRtuhBzN3vPFA6fG9NKIGN16pkLymOHTBR00JS2XBMQd">
               <ThemeProvider>
                    <Provider store={store}>
                        <RootNavigation />
                    </Provider>
                </ThemeProvider>
            </StripeProvider>
        // </GastureHandlerRootView>
    )
}

export default MainApp;