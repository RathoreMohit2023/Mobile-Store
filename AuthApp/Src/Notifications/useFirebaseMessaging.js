import{ useEffect} from "react";
import { Alert } from "react-native";
import messaging from "@react-native-firebase/messaging";


const useFirebaseMessaging = (onMessageReceived) => {

    // const lastMessageId = useRef(null);
 
    // const handleMessageOnce = (remoteMessage) => {
    //     if(!remoteMessage?.messageId || remoteMessage.messageId === lastMessageId.current){
    //         lastMessageId.current = remoteMessage.messageId;
    //         onMessageReceived(remoteMessage);
    //     }
    // }
  

    useEffect( () => {
        const requestPermission = async () => {
            try{
                const authStatus = await messaging().requestPermission();
                // const authStatus = await PermissionsAndroid.request(
                //     PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
                // )

                const enabled = 
                     authStatus === messaging.AuthorizationStatus.AUTHORIZED ||  
                     authStatus === messaging.AuthorizationStatus.PROVISIONAL;

                    if (enabled){
                        console.log('Authorization status:', authStatus);
                        const fcmToken = await messaging().getToken();
                        console.log('FCM Token:', fcmToken);
                    }else {
                        console.log("FCM permission Not Granted"); 
                    }
            }catch(error){
                console.log('permission error', error);
                
            }
        }

        // const getToken = async () => {
        //     const fcmToken = await messaging().getToken();
        //     console.log('FCM Token:', fcmToken);
        // }

        // const messagelistener = messaging().onMessage(async remoteMessage => {
        //     Alert.alert('New FCM Message!', JSON.stringify(remoteMessage.notification));
        // })

        // requestPermission();
        // getToken();

        // return messagelistener;

        const notificationOpenAppListener = messaging().onMessage(async remoteMessage => {
            if (onMessageReceived) {
                onMessageReceived(remoteMessage);
            } else {
                Alert.alert(remoteMessage.notification.title, remoteMessage.notification.body);
            }

            console.log("image", remoteMessage.notification.image);
            console.log("title", remoteMessage.notification.title);
            console.log("body", remoteMessage.notification.body);
            
            // handleMessageOnce(remoteMessage);
        });

        messaging().setBackgroundMessageHandler(async remoteMessage => {
            console.log('Message Handle in Background:', remoteMessage);  
            onMessageReceived(remoteMessage);  
            // handleMessageOnce(remoteMessage);
        
        });

        const unsubscribeOpened = messaging().onNotificationOpenedApp(remoteMessage => {
            console.log('Notification caused app to open from background state:', remoteMessage);
            if (onMessageReceived) {
                onMessageReceived(remoteMessage);
            }
            // handleMessageOnce(remoteMessage);
        });
        

            messaging()
            .getInitialNotification()
            .then(remoteMessage => {
                console.log('Notification Opened App In Quite stage:', remoteMessage);
                if(onMessageReceived){
                    onMessageReceived(remoteMessage);
                } 
                // handleMessageOnce(remoteMessage);
            })

        requestPermission();

        return () => {
            notificationOpenAppListener();
            unsubscribeOpened();
        }
    }, [])
};

export default useFirebaseMessaging;