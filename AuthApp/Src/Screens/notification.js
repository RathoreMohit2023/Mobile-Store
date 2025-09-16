import React, { useEffect } from "react";
import { View , Text, FlatList, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { clearNotification, removeNotification } from "../redux/Slice/notificationSlice";
import Icon from 'react-native-vector-icons/Ionicons';

const NotificationScreen = () => {
    
    const dispatch = useDispatch();

    const notification = useSelector(state => state.notification.notification);
    console.log("notification", notification);

    // const notificationCount = useSelector(state => state.notification.count);

    useEffect(() => {
        // dispatch(clearNotification());
    }, [dispatch]);
    
    const renderItem = ({item, index}) => {
        console.log('Notification Item:', item); // Log item here
    
        return (
            <View style={styles.Notification}>
                <View style={styles.row}>
                    <View style={{flex: 1, paddingRight: 8}}>
                        {/* <Text>{index + 1}</Text> */}
                        <Text style={styles.title}>{item.title}</Text>
                        <Text>{item.body}</Text>
                        {item?.android?.imageUrl && (
                            <Image 
                                source={{uri: item.android.imageUrl}} // Fixed: should be 'uri' not 'url'
                                style={styles.Images}
                                resizeMode="cover"
                            />
                        )}
                    </View>
                    {/* <TouchableOpacity onPress={() => dispatch(removeNotification(item.id))}>
                        <Text style={styles.deleteButton}>Delete</Text>
                    </TouchableOpacity> */}
                    <Icon 
                        name='close' 
                        size={24} 
                        color="red" 
                        onPress={() => dispatch(removeNotification(index))}
                    />
                </View>
            </View>
        );
    };
     
    
    return (
        // <ScrollView style={styles.container}>

            // <FlatList
            //     data={notification}
            //     renderItem={renderItem}
            //     keyExtractor={(item) => item.id}
            // />
        //  {/* <Text style={styles.text}>Notification Screen</Text> */}
        // {/* </ScrollView> */}

        <View style={styles.container}>
            <Text style={styles.header}>Total Notifications ({notification.length})</Text>

            <TouchableOpacity onPress={() => dispatch(clearNotification())} style={styles.clearAllButton}>
                <Text style={styles.clearAlltext}>Clear All Notifications</Text>
            </TouchableOpacity>

            {notification.length === 0 ? (
                <Text style={styles.text}>No Notifications</Text>
            ) : (
                <FlatList
                    data={notification}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id} 
                />
            )}

        </View>
    );
};
export default NotificationScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // justifyContent: "center",
        // alignItems: "center",
        padding: 18,
        backgroundColor: "#fff"
    },
    header: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 16,
    },
    Notification: {
        padding: 16,
        borderRadius: 8,
        // borderWidth: 1,
        // borderColor: "#ccc",
        marginBottom: 10,
        backgroundColor: "#f0f0f0",
        marginHorizontal: 10,
        marginVertical: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    body: {
        fontSize: 14,
        color: '#555',
    },
    text: {
        textAlign: 'center',
        color: '#888',
        fontSize: 16,
        marginTop: 20,
    },
    row: {
        flexDirection: 'row',
        // alignItems: 'center',
        justifyContent: 'space-between',
        alignItems: 'flex-start'
    },
    deleteButton:{
        marginLeft: 10,
        paddingHorizontal: 8,
        paddingVertical: 2,
    },
    deleteButtonText:{
        fontSize: 20,
        color: '#888',
    },
    clearAllButton:{
        backgroundColor: '#ff4d4d',
        padding: 10,
        borderRadius: 8,
        marginBottom: 20, 
    },
    clearAlltext:{
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    Images:{
        width: 50,
        height: 50,
        borderRadius: 8,
        marginTop: 10,
    }

})