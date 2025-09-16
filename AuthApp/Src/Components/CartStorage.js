import AsyncStorage from "@react-native-async-storage/async-storage";

const CART_KEY = "USER_CART";

export const getCartItems = async () => {
    const cartItems = await AsyncStorage.getItem(CART_KEY);
    return cartItems ? JSON.parse(cartItems) : [];
};

// export const addToCartItem = async (newItem) => {
//     const currentcart = await getCartItems();
//     const updatedcart = [...currentcart, newItem];
//     await AsyncStorage.setItem(CART_KEY, JSON.stringify(updatedcart));
// };
export const addToCartItem = async (newItem) => {
    const currentcart = await getCartItems();
  
    const existingIndex = currentcart.findIndex(item => item.productid === newItem.productid);
  
    if (existingIndex !== -1) {
      // Update quantity if already in cart
      currentcart[existingIndex].quantity += newItem.quantity;
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(currentcart));
    } else {
      // Add new item
      const updatedcart = [...currentcart, newItem];
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(updatedcart));
    }
  };
  

export const clearCart = async () => {
    await AsyncStorage.removeItem(CART_KEY);
};

// export const removeFromCart = async (productId) => {
//    try{
//      const existingCart = await getCartItems();

//     const updateCart = existingCart.filter(item => item.productid !== productId);

//         await AsyncStorage.setItem(CART_KEY, JSON.stringify(updateCart));
//         // await AsyncStorage.setItem("cart", JSON.stringify(cart));
//    }
//    catch(error){
//         console.error("Error removing item from cart:", error);
//    }
// };

export const removeFromCart = async (index) => {
    try{
      const existingCart = await getCartItems();

      if(index >= 0 && index < existingCart.length){
        existingCart.splice(index, 1);
        await AsyncStorage.setItem(CART_KEY, JSON.stringify(existingCart));
      }
    }
    catch(error){
         console.error("Error removing item from cart:", error);
    }
 };


 export const updateCartItemQuantity = async (productid, newquantity) => {
    try{
        const cart = await getCartItems();
        const updatedCart = cart.map((item) => {
            if(item.productid === productid){
                return {...item, quantity: newquantity};
            }
            return item;
        })
        await AsyncStorage.setItem(CART_KEY, JSON.stringify(updatedCart));
    }
    catch(error){
         console.error("Error removing item from cart:", error);
    }
 }