import React, { useState } from 'react'
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, Alert, Image, FlatList, Modal, ImageBackground} from 'react-native'
import { useRoute, useNavigation } from '@react-navigation/native';
import { useStripe } from '@stripe/stripe-react-native';
import Header from '../Reusable Components/header';
import * as Animatable from "react-native-animatable";

const PaymentIntegration = ({}) => {

  const navigation = useNavigation();
  const route = useRoute();
  console.log(route.params, "showing params");
  
  const { itemsToBuy = [], userDetails = [] } = route.params || {};
  console.log(itemsToBuy, "items to buy");
  

  // if(!itemsToBuy || itemsToBuy.length === 0) {
  //   return (
  //     <View style={styles.container}>
  //       <Text style={styles.error}>No Product Data Recived</Text>
  //     </View>
  //   )
  // }

  const {initPaymentSheet, presentPaymentSheet} = useStripe();
  const [clientSecret, setClientSecret] = useState();
  const [paymentIntentId, setPaymentIntentId] = useState();
  const [isModelVisible, setIsModelVisible] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const totalAmount = itemsToBuy.reduce((sum, item) => sum + item.productprice * (item.quantity || 1), 0);


  const fetchPaymentIntentClientSecert = async () => {
    try{
      // const response = await fetch('https://localhost:3000/create-payment-intent', {

      const response = await fetch('http://10.0.2.2:3000/create-payment-intent', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          // amount: 10000,
          // amount: Math.round(product.productprice * 100),
          amount: Math.round(totalAmount * 100  ),
          currency: 'inr'
        })
      })
      const {clientSecret, paymentIntentId}  =  await response.json();    
      setClientSecret(clientSecret);
      setPaymentIntentId(paymentIntentId);
      
      return { clientSecret, paymentIntentId };
    }
    catch(error){
      console.error('Failed to fetch payment intent', error);
      Alert.alert('Error', 'Payment Coouldnot be initialized');
    }
  }

  const handleStripePayment = async () => {
    const { clientSecret, paymentIntentId }  = await fetchPaymentIntentClientSecert();
      if(!clientSecret) return;

        console.log('stripe payment ID', paymentIntentId);
        setPaymentIntentId(paymentIntentId);
        
      const { error: initError } = await initPaymentSheet({
        paymentIntentClientSecret: clientSecret,
        merchantDisplayName: 'Mobile Ecommerce App', 
      });

      if(initError){
        Alert.alert('Error', initError.message);
        return;
      }
      console.log('Payment done with stripe');
      

      const {error: paymenterror} = await presentPaymentSheet();
         if(paymenterror){
           Alert.alert('Payment Failed', paymenterror.message);
         }else {
          // Alert.alert('Payment Success', 'Your payment was successful');
          // navigation.navigate('OrderSuccess', {
          //   items: itemsToBuy, userDetails,
          //   paymentMethod: 'Stripe Card',
          //   totalAmount,  
          // });
          triggerSuccessFlow("Stripe Card", paymentIntentId);
         }
  }


  const handleCOD = () => {
    // Alert.alert("Order Placed", "Your order has been placed with Cash on Delivery.");
    // navigation.navigate('OrderSuccess', {
    //   items: itemsToBuy, userDetails,
    //   paymentMethod: 'Cash on Delivery',
    //   totalAmount
    // });
    triggerSuccessFlow("Cash on Delivery", null);
  };

  const triggerSuccessFlow = (paymentMethod, paymentIntentId = null) => {
    setIsModelVisible(false);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      navigation.navigate('My Orders', {
        itemsToBuy, 
        userDetails,
        paymentMethod,
        totalAmount,
        isNewOrder: true,
        paymentIntentId, 
      })
    }, 2000);
  }

  const handlePaymentConformation = () => {
      if(selectedPaymentMethod === 'stripe') {
        handleStripePayment();
      }else {
        handleCOD();
      }
  }

  const showConformationModal = (method) => {
    setSelectedPaymentMethod(method);
    setIsModelVisible(true);
  }

  return (

    <SafeAreaView style={styles.container}>

      <Header 
        title="Checkout"
        showHome={true}
        onHomePress={() => navigation.navigate("MainDrawer")}
        showBack={true}
        onbackPress={() => navigation.goBack()}
      /> 

      <FlatList 
        data={itemsToBuy}
        keyExtractor={(item, index) => item.productid?.toString() || index.toString()}
        contentContainerStyle={styles.listCOntainer}
        ListHeaderComponent={<Text style={styles.SectionTitle}>Order Summary</Text>}
        renderItem={({item}) => (
          <View style={styles.itemCard}>

            <Image source={typeof item.Image === 'string' ? 
              {uri: item.Image} : item.Image} 
              style={styles.image} />

              <View style={styles.itemDetails}>
                <Text style={styles.name}>{item.productname}</Text>
                <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
                <Text style={styles.price}>₹{item.productprice * item.quantity}</Text>
              </View>
          </View>
        )}

        ListFooterComponent={

          <View>

              <View style ={styles.summaryContainer}>
                  <Text style={styles.summaryTxt}>Subtotal: ₹{totalAmount.toFixed(2)}</Text>
                  <Text style={styles.summaryTxt}>Delivery Charges: ₹0.00</Text>
                  <Text style={styles.summaryTxt}>Tax: ₹0.00</Text>
                  <Text style={styles.totaltxt}>
                      Grand Total: ₹{totalAmount.toFixed(2)}
                  </Text>
              </View>

              <Text style={styles.SectionTitle}>Payment Method</Text>

              <TouchableOpacity style={styles.paymentButtonPrimary} onPress={handleStripePayment}>
                <Text style={styles.paymentTextPrimary}>Pay with Card (Stripe)</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.paymentButtonSecondary} 
                onPress={() => showConformationModal('cod')}>
                <Text style={styles.paymentTextSecondary}>Cash on Delivery</Text>
              </TouchableOpacity>
            </View>    
         }  
        /> 


        {/* Payment Conformation modal */}

        <Modal
          visible={isModelVisible}
          transparent={true}
          animationType='fade'
          onRequestClose={() => setIsModelVisible(false)}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalContainer}>
                <Text style={styles.modalTitle}>Confirm Payment</Text>
                <Text style={styles.modalMessage}>Are you sure you want to proceed {selectedPaymentMethod === 'stripe' ? 'Stripe Card' : 'Cash on Delivery'}</Text>
                <View style={styles.modalButtons}>
                  <TouchableOpacity
                    style={styles.confirmButton}
                    onPress={handlePaymentConformation}
                  >
                    <Text style={styles.modalButtontxt}>Yes,Proceed</Text>
                  </TouchableOpacity>


                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => setIsModelVisible(false)}
                  >
                      <Text style={styles.cancelButtontxt}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>

          {/* success animation modal */}
        <Modal
          visible={showSuccess}
          transparent={true}
          animationType='fade'
          onRequestClose={() => setShowSuccess(false)}
          >
          {showSuccess && (
            <View style={styles.successOverlay}>
              <Animatable.View animation={'zoomIn'} style={styles.card}/>
                  <ImageBackground 
                      animation={'bounceIn'}  
                      source={require('../../../AuthApp/Assets/success.png')}
                      style={styles.imageSuccess}>
                
              <Text style={styles.title}>Order Placed Successfully!</Text>
              <Text style={styles.subtitle}>Thankyou for your purchase 🎉</Text>
              </ImageBackground  >
            </View>
          )}
        </Modal>
          
    </SafeAreaView>
  )
}

  const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8'
  },
  listCOntainer:{
    padding: 16,
  },
  SectionTitle:{
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 10
  },
  itemCard:{
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    elevation: 2
  },
  image:{
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 12,
    resizeMode: 'cover'
},
  itemDetails:{
    flex: 1,
    justifyContent: 'center'
  },
  name:{
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  itemQuantity:{
    fontSize: 14,
    color: '#555',
    marginVertical: 4
  },  
  price:{
    fontSize: 16,
    color: 'green',
    marginBottom: 20,
  },
  summaryContainer:{
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    elevation: 2
  },
  summaryTxt:{
    fontSize: 16,
    marginVertical: 4
  },
  totaltxt:{
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#000'
  },
  paymentButtonPrimary: {
    backgroundColor: '#034ef7',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
    alignItems: 'center'
  },
  paymentButtonSecondary: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 16,
    borderRadius: 12,
    marginTop: 12,
    alignItems: 'center'
  },
  paymentTextPrimary: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  paymentTextSecondary: {
    color: '#333',
    fontSize: 16,
    fontWeight: 'bold'
  },
  modalOverlay:{
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'center', 
    alignItems: 'center'
  },
  modalContainer:{
       width: '80%', 
     backgroundColor: '#fff', 
     borderRadius: 12, 
     padding: 20, 
     alignItems: 'center'
  },
  modalTitle:{
    fontSize: 20, 
    fontWeight: 'bold', 
    marginBottom: 10
  },
  modalMessage:{
    fontSize: 16, 
    marginBottom: 20, 
    textAlign: 'center'
  },
  modalButtons:{
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    width: '100%'
  },
  confirmButton:{
    flex: 1, 
    backgroundColor: '#034ef7', 
    padding: 12, 
    borderRadius: 10, 
    marginRight: 8, 
    alignItems: 'center'
  },
  cancelButton:{
    flex: 1, 
    backgroundColor: '#ccc', 
    padding: 12, 
    borderRadius: 10, 
    marginLeft: 8, 
    alignItems: 'center'
  },
  modalButtontxt:{
    color: '#fff', 
  },
  cancelButtontxt:{
    color: '#333'
  },
  successOverlay:{
    // width: 100, 
    // height: 100, 
    // marginBottom: 20 
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  card: {
    // backgroundColor: "#fff",
    // borderRadius: 15,
    // padding: 24,
    // width: '100%',
    // alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
},
imageSuccess:{
  width: 350, 
  height: 350, 
  marginBottom: 20,
  marginTop: 80
},
  title:{
    flex: 1,
    position: 'absolute',
    top: -80,
    left: 0,
    right: 0,
    bottom: 0,
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 10,
    zIndex: 1,
    textAlign: 'center',
    color: '#fff'
  },
  subtitle:{
    fontSize: 16, 
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#fff',
    top: -40,
  },
  error:{
    color: 'red',
    fontSize: 25,
    textAlign: 'center'
  }
});

export default PaymentIntegration


