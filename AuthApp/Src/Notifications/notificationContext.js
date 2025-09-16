// import React, {createContext, useState} from "react";
// import {}

// export const NotificationContext = createContext();

// const NotificationProvider = ({children}) => {
//     const [notification, setNotification] = useState([]);

//     const addNotification = (notification) => {
//         setNotification(prev => [...prev, notification]);
//     }

//     return(
//         <NotificationContext.Provider value={{ notification, addNotification}}>
//             {children}
//         </NotificationContext.Provider>
//     )
// }

// export default NotificationProvider